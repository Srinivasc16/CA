import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { PAPERS, normalizeDifficulty, paperById } from '../src/data/papers.ts';
import type {
  AttemptRecord,
  BackstoryContent,
  BackstoryRecord,
  DifficultyId,
  DoubtMode,
  DoubtRecord,
  DoubtResolution,
  HistoryQuestionItem,
  HistorySession,
  NewsItem,
  QuizQuestion,
  RecentBackstoryItem,
  SavedItem,
  StatsResponse,
} from '../src/types.ts';

interface StoredSession {
  id: string;
  deviceId: string;
  paper: string;
  paperName: string;
  difficulty: DifficultyId;
  createdAt: string;
  questionIds: string[];
}

interface StoredQuestion extends QuizQuestion {
  sessionId: string;
  deviceId: string;
  createdAt: string;
}

interface StoredAttempt extends AttemptRecord {
  questionId: string;
  deviceId: string;
}

interface StoredBackstory extends BackstoryRecord {
  deviceId: string;
}

interface StoredDoubt extends DoubtRecord {
  deviceId: string;
  cacheKey: string;
}

interface StoredSavedItem {
  deviceId: string;
  item: SavedItem;
}

interface StoreData {
  sessions: StoredSession[];
  questions: StoredQuestion[];
  attempts: StoredAttempt[];
  backstories: StoredBackstory[];
  doubts: StoredDoubt[];
  savedItems: StoredSavedItem[];
}

const IS_SERVERLESS = Boolean(process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME);
const DATA_DIR = IS_SERVERLESS
  ? path.join(os.tmpdir(), 'cxa-data')
  : path.resolve(process.cwd(), '.data');
const STORE_PATH = path.join(DATA_DIR, 'store.json');

let memoryStore: StoreData = loadFromDisk();

function loadFromDisk(): StoreData {
  try {
    if (fs.existsSync(STORE_PATH)) {
      const raw = fs.readFileSync(STORE_PATH, 'utf8');
      const parsed = JSON.parse(raw) as Partial<StoreData>;
      return {
        sessions: Array.isArray(parsed.sessions) ? parsed.sessions : [],
        questions: Array.isArray(parsed.questions) ? parsed.questions : [],
        attempts: Array.isArray(parsed.attempts) ? parsed.attempts : [],
        backstories: Array.isArray(parsed.backstories) ? parsed.backstories : [],
        doubts: Array.isArray(parsed.doubts) ? parsed.doubts : [],
        savedItems: Array.isArray(parsed.savedItems) ? parsed.savedItems : [],
      };
    }
  } catch {
    // Fall back to fresh empty store if file is unreadable
  }
  return { sessions: [], questions: [], attempts: [], backstories: [], doubts: [], savedItems: [] };
}

function persistToDisk(): void {
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    const tmp = `${STORE_PATH}.${process.pid}.tmp`;
    fs.writeFileSync(tmp, JSON.stringify(memoryStore), 'utf8');
    fs.renameSync(tmp, STORE_PATH);
  } catch {
    // Non-fatal in read-only environments; in-memory store stays authoritative
  }
}

export function resolveDeviceId(raw: string | string[] | undefined): string {
  const val = Array.isArray(raw) ? raw[0] : raw;
  if (val && /^[A-Za-z0-9-]{16,64}$/.test(val)) return val;
  return 'default-device-session';
}

export function createSession(
  deviceId: string,
  paper: string,
  difficulty: DifficultyId,
): StoredSession {
  const session: StoredSession = {
    id: crypto.randomUUID(),
    deviceId,
    paper,
    paperName: paperById(paper)?.name || paper.toUpperCase(),
    difficulty,
    createdAt: new Date().toISOString(),
    questionIds: [],
  };
  memoryStore.sessions.unshift(session);
  persistToDisk();
  return session;
}

export function addQuestionToSession(
  deviceId: string,
  sessionId: string,
  question: QuizQuestion,
): StoredQuestion {
  const stored: StoredQuestion = {
    ...question,
    paperName: paperById(question.paper)?.name || question.paper.toUpperCase(),
    sessionId,
    deviceId,
    createdAt: new Date().toISOString(),
  };
  memoryStore.questions.push(stored);
  const sess = memoryStore.sessions.find((s) => s.id === sessionId && s.deviceId === deviceId);
  if (sess && !sess.questionIds.includes(stored.id)) {
    sess.questionIds.push(stored.id);
  }
  persistToDisk();
  return stored;
}

export function getRecentTopicsForDevice(deviceId: string, paper: string): string[] {
  return memoryStore.questions
    .filter((q) => q.deviceId === deviceId && q.paper === paper)
    .slice(-25)
    .map((q) => `${q.topic} (${q.caseTitle})`);
}

export function recordAttempt(
  deviceId: string,
  questionId: string,
  payload: {
    status: 'answered' | 'skipped';
    answer: string;
    feedback: string;
    score: number | null;
    questionSnapshot?: QuizQuestion;
  },
): StoredAttempt {
  let existingQ = memoryStore.questions.find(
    (q) => q.id === questionId && q.deviceId === deviceId,
  );
  if (!existingQ && payload.questionSnapshot) {
    const sess = createSession(
      deviceId,
      payload.questionSnapshot.paper || 'fr',
      normalizeDifficulty(payload.questionSnapshot.difficulty),
    );
    existingQ = addQuestionToSession(deviceId, sess.id, {
      ...payload.questionSnapshot,
      id: questionId,
    });
  }

  const attempt: StoredAttempt = {
    id: crypto.randomUUID(),
    questionId,
    deviceId,
    status: payload.status,
    answer: payload.answer,
    feedback: payload.feedback,
    score: payload.score,
    createdAt: new Date().toISOString(),
  };
  memoryStore.attempts.push(attempt);
  persistToDisk();
  return attempt;
}

export function getHistory(deviceId: string, paperFilter?: string): HistorySession[] {
  const sessions = memoryStore.sessions.filter(
    (s) => s.deviceId === deviceId && (!paperFilter || s.paper === paperFilter),
  );

  const result: HistorySession[] = [];
  for (const s of sessions) {
    const qs = memoryStore.questions.filter(
      (q) => q.sessionId === s.id && q.deviceId === deviceId,
    );
    if (!qs.length) continue;

    const historyQs: HistoryQuestionItem[] = qs.map((q) => {
      const qAttempts = memoryStore.attempts
        .filter((a) => a.questionId === q.id && a.deviceId === deviceId)
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
      const answered = qAttempts.filter((a) => a.status === 'answered' && a.score != null);
      const bestScore = answered.length
        ? Math.max(...answered.map((a) => a.score as number))
        : null;
      return {
        ...q,
        latest: qAttempts[0] || null,
        attempts: qAttempts.length,
        bestScore,
      };
    });

    const latestScores = historyQs
      .map((q) => q.latest?.score)
      .filter((n): n is number => n != null);
    const avgScore = latestScores.length
      ? latestScores.reduce((acc, n) => acc + n, 0) / latestScores.length
      : null;

    result.push({
      id: s.id,
      paper: s.paper,
      paperName: s.paperName,
      difficulty: s.difficulty,
      createdAt: s.createdAt,
      avgScore,
      questions: historyQs,
    });
  }

  return result;
}

export function getQuestionHistory(
  deviceId: string,
  questionId: string,
): { question: QuizQuestion; attempts: AttemptRecord[] } | null {
  const q = memoryStore.questions.find(
    (item) => item.id === questionId && item.deviceId === deviceId,
  );
  if (!q) return null;
  const attempts = memoryStore.attempts
    .filter((a) => a.questionId === q.id && a.deviceId === deviceId)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  return { question: q, attempts };
}

export function clearHistory(deviceId: string): void {
  memoryStore.sessions = memoryStore.sessions.filter((s) => s.deviceId !== deviceId);
  memoryStore.questions = memoryStore.questions.filter((q) => q.deviceId !== deviceId);
  memoryStore.attempts = memoryStore.attempts.filter((a) => a.deviceId !== deviceId);
  persistToDisk();
}

export function findCachedBackstory(title: string): BackstoryRecord | null {
  const norm = title.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  if (!norm) return null;
  const found = memoryStore.backstories.find(
    (b) => b.item.title.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim() === norm,
  );
  if (!found) return null;
  return { key: found.key, item: found.item, story: found.story, at: found.at };
}

export function saveBackstory(
  deviceId: string,
  item: NewsItem,
  story: BackstoryContent,
): StoredBackstory {
  const hash = crypto
    .createHash('sha256')
    .update(`${item.title}|${item.source}|${Date.now()}`)
    .digest('hex')
    .slice(0, 24);
  const rec: StoredBackstory = {
    key: hash,
    deviceId,
    item,
    story,
    at: new Date().toISOString(),
  };
  memoryStore.backstories.unshift(rec);
  if (memoryStore.backstories.length > 200) {
    memoryStore.backstories = memoryStore.backstories.slice(0, 200);
  }
  persistToDisk();
  return rec;
}

export function getBackstoryByKey(key: string): BackstoryRecord | null {
  const found = memoryStore.backstories.find((b) => b.key === key);
  if (!found) return null;
  return { key: found.key, item: found.item, story: found.story, at: found.at };
}

export function saveBackstorySolution(key: string, solution: string): void {
  if (!key || !solution.trim()) return;
  const found = memoryStore.backstories.find((b) => b.key === key);
  if (!found || !found.story?.quizAngle) return;
  found.story.quizAngle.solution = solution.trim();
  persistToDisk();
}

export function getRecentBackstories(deviceId: string): RecentBackstoryItem[] {
  const mine = memoryStore.backstories.filter((b) => b.deviceId === deviceId);
  const pool = mine.length ? mine : memoryStore.backstories;
  return pool.slice(0, 30).map((b) => ({
    key: b.key,
    title: b.story.headline || b.item.title,
    source: b.item.source || 'News desk',
    category: b.item.category || 'News',
    at: b.at,
  }));
}

function makeDoubtCacheKey(params: {
  mode: DoubtMode;
  paper: string;
  chapterName?: string;
  newsTitle?: string;
  prompt: string;
}): string {
  const norm = (s: string | undefined) =>
    (s || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  return [
    'v2',
    params.mode,
    norm(params.paper),
    norm(params.chapterName),
    norm(params.newsTitle),
    norm(params.prompt),
  ].join('|');
}

export function findCachedDoubt(params: {
  mode: DoubtMode;
  paper: string;
  chapterName?: string;
  newsTitle?: string;
  prompt: string;
}): DoubtRecord | null {
  const key = makeDoubtCacheKey(params);
  const found = memoryStore.doubts.find((d) => d.cacheKey === key);
  if (!found) return null;
  return {
    id: found.id,
    mode: found.mode,
    paper: found.paper,
    chapterName: found.chapterName,
    newsTitle: found.newsTitle,
    newsSource: found.newsSource,
    prompt: found.prompt,
    resolution: found.resolution,
    createdAt: found.createdAt,
  };
}

export function ensureCachedDoubtForDevice(
  deviceId: string,
  params: {
    mode: DoubtMode;
    paper: string;
    chapterName?: string;
    newsTitle?: string;
    newsSource?: string;
    prompt: string;
    resolution: DoubtResolution;
  },
): DoubtRecord {
  const cacheKey = makeDoubtCacheKey(params);
  const existingMine = memoryStore.doubts.find(
    (d) => d.deviceId === deviceId && d.cacheKey === cacheKey,
  );
  if (existingMine) {
    return {
      id: existingMine.id,
      mode: existingMine.mode,
      paper: existingMine.paper,
      chapterName: existingMine.chapterName,
      newsTitle: existingMine.newsTitle,
      newsSource: existingMine.newsSource,
      prompt: existingMine.prompt,
      resolution: existingMine.resolution,
      createdAt: existingMine.createdAt,
    };
  }
  return saveDoubt(deviceId, params);
}

export function saveDoubt(
  deviceId: string,
  params: {
    mode: DoubtMode;
    paper: string;
    chapterName?: string;
    newsTitle?: string;
    newsSource?: string;
    prompt: string;
    resolution: DoubtResolution;
  },
): DoubtRecord {
  const rec: StoredDoubt = {
    id: crypto.randomUUID(),
    deviceId,
    cacheKey: makeDoubtCacheKey(params),
    mode: params.mode,
    paper: params.paper,
    chapterName: params.chapterName,
    newsTitle: params.newsTitle,
    newsSource: params.newsSource,
    prompt: params.prompt,
    resolution: params.resolution,
    createdAt: new Date().toISOString(),
  };
  memoryStore.doubts.unshift(rec);
  if (memoryStore.doubts.length > 200) {
    memoryStore.doubts = memoryStore.doubts.slice(0, 200);
  }
  persistToDisk();
  return {
    id: rec.id,
    mode: rec.mode,
    paper: rec.paper,
    chapterName: rec.chapterName,
    newsTitle: rec.newsTitle,
    newsSource: rec.newsSource,
    prompt: rec.prompt,
    resolution: rec.resolution,
    createdAt: rec.createdAt,
  };
}

export function getRecentDoubts(deviceId: string): DoubtRecord[] {
  return memoryStore.doubts
    .filter((d) => d.deviceId === deviceId)
    .slice(0, 30)
    .map((d) => ({
      id: d.id,
      mode: d.mode,
      paper: d.paper,
      chapterName: d.chapterName,
      newsTitle: d.newsTitle,
      newsSource: d.newsSource,
      prompt: d.prompt,
      resolution: d.resolution,
      createdAt: d.createdAt,
    }));
}

export function deleteDoubt(deviceId: string, id: string): void {
  memoryStore.doubts = memoryStore.doubts.filter(
    (d) => !(d.deviceId === deviceId && d.id === id),
  );
  persistToDisk();
}

export function clearDoubts(deviceId: string): void {
  memoryStore.doubts = memoryStore.doubts.filter((d) => d.deviceId !== deviceId);
  persistToDisk();
}

function isValidSavedItem(x: unknown): x is SavedItem {
  if (!x || typeof x !== 'object') return false;
  const obj = x as Partial<SavedItem>;
  return (
    typeof obj.id === 'string' &&
    obj.id.length > 0 &&
    (obj.kind === 'backstory' || obj.kind === 'flashcard-set') &&
    typeof obj.title === 'string' &&
    typeof obj.href === 'string'
  );
}

export function getSavedItemsForDevice(deviceId: string): SavedItem[] {
  return memoryStore.savedItems
    .filter((s) => s.deviceId === deviceId && isValidSavedItem(s.item))
    .map((s) => s.item);
}

export function syncSavedItemsForDevice(deviceId: string, clientItems: SavedItem[]): SavedItem[] {
  const validClient = clientItems.filter(isValidSavedItem);
  const existingMine = getSavedItemsForDevice(deviceId);
  const byId = new Map<string, SavedItem>();
  for (const item of existingMine) {
    byId.set(item.id, item);
  }
  for (const item of validClient) {
    if (!byId.has(item.id)) {
      byId.set(item.id, {
        ...item,
        savedAt: item.savedAt || new Date().toISOString(),
      });
    }
  }
  const merged = Array.from(byId.values())
    .sort((a, b) => new Date(b.savedAt || 0).getTime() - new Date(a.savedAt || 0).getTime())
    .slice(0, 100);

  if (validClient.length > 0 || merged.length !== existingMine.length) {
    const others = memoryStore.savedItems.filter((s) => s.deviceId !== deviceId);
    memoryStore.savedItems = [
      ...merged.map((item) => ({ deviceId, item })),
      ...others,
    ];
    persistToDisk();
  }
  return merged;
}

export function toggleSavedItemForDevice(
  deviceId: string,
  rawItem: SavedItem,
): { saved: boolean; items: SavedItem[] } {
  if (!isValidSavedItem(rawItem)) {
    return { saved: false, items: getSavedItemsForDevice(deviceId) };
  }
  const existingMine = getSavedItemsForDevice(deviceId);
  const exists = existingMine.some((x) => x.id === rawItem.id);
  const nextMine = exists
    ? existingMine.filter((x) => x.id !== rawItem.id)
    : [{ ...rawItem, savedAt: rawItem.savedAt || new Date().toISOString() }, ...existingMine].slice(
        0,
        100,
      );
  const others = memoryStore.savedItems.filter((s) => s.deviceId !== deviceId);
  memoryStore.savedItems = [
    ...nextMine.map((item) => ({ deviceId, item })),
    ...others,
  ];
  persistToDisk();
  return { saved: !exists, items: nextMine };
}

export function removeSavedItemForDevice(deviceId: string, id: string): SavedItem[] {
  const nextMine = getSavedItemsForDevice(deviceId).filter((x) => x.id !== id);
  const others = memoryStore.savedItems.filter((s) => s.deviceId !== deviceId);
  memoryStore.savedItems = [
    ...nextMine.map((item) => ({ deviceId, item })),
    ...others,
  ];
  persistToDisk();
  return nextMine;
}

export function clearSavedItemsForDevice(deviceId: string): SavedItem[] {
  memoryStore.savedItems = memoryStore.savedItems.filter((s) => s.deviceId !== deviceId);
  persistToDisk();
  return [];
}

function dayKey(iso: string): string {
  return iso.slice(0, 10);
}

export function getStats(deviceId: string): StatsResponse {
  const questions = memoryStore.questions.filter((q) => q.deviceId === deviceId);
  const nonEmptySessionIds = new Set(questions.map((q) => q.sessionId));
  const sessions = memoryStore.sessions.filter(
    (s) => s.deviceId === deviceId && (s.questionIds.length > 0 || nonEmptySessionIds.has(s.id)),
  );
  const attempts = memoryStore.attempts
    .filter((a) => a.deviceId === deviceId)
    .sort((a, b) => a.createdAt.localeCompare(b.createdAt));

  const qMap = new Map(questions.map((q) => [q.id, q]));
  const sMap = new Map(sessions.map((s) => [s.id, s]));

  const scoredAttempts = attempts.filter(
    (a): a is StoredAttempt & { score: number } => a.status === 'answered' && a.score != null,
  );
  const skippedIds = new Set(
    attempts.filter((a) => a.status === 'skipped').map((a) => a.questionId),
  );
  const answeredIds = new Set(scoredAttempts.map((a) => a.questionId));
  let skippedOnly = 0;
  for (const qId of skippedIds) {
    if (!answeredIds.has(qId)) skippedOnly++;
  }

  const avg = scoredAttempts.length
    ? scoredAttempts.reduce((acc, a) => acc + a.score, 0) / scoredAttempts.length
    : null;
  const best = scoredAttempts.length
    ? Math.max(...scoredAttempts.map((a) => a.score))
    : null;

  const now = Date.now();
  const weekMs = 7 * 86400 * 1000;
  const recentScores = scoredAttempts
    .filter((a) => now - new Date(a.createdAt).getTime() <= weekMs)
    .map((a) => a.score);
  const priorScores = scoredAttempts
    .filter((a) => {
      const age = now - new Date(a.createdAt).getTime();
      return age > weekMs && age <= 2 * weekMs;
    })
    .map((a) => a.score);

  const recentAvg = recentScores.length
    ? recentScores.reduce((acc, n) => acc + n, 0) / recentScores.length
    : null;
  const priorAvg = priorScores.length
    ? priorScores.reduce((acc, n) => acc + n, 0) / priorScores.length
    : null;

  // Practice streak in consecutive UTC days ending today or yesterday
  const activeDays = new Set(attempts.map((a) => dayKey(a.createdAt)));
  let streak = 0;
  const cursor = new Date();
  const todayStr = cursor.toISOString().slice(0, 10);
  if (!activeDays.has(todayStr)) {
    cursor.setUTCDate(cursor.getUTCDate() - 1);
  }
  while (activeDays.has(cursor.toISOString().slice(0, 10))) {
    streak++;
    cursor.setUTCDate(cursor.getUTCDate() - 1);
  }

  const trend = scoredAttempts.slice(-30).map((a) => {
    const q = qMap.get(a.questionId);
    return {
      questionId: a.questionId,
      paper: q?.paper || 'fr',
      topic: q?.topic || 'Case practice',
      score: a.score,
      at: a.createdAt,
    };
  });

  const byPaper = PAPERS.map((p) => {
    const pScores = scoredAttempts
      .filter((a) => qMap.get(a.questionId)?.paper === p.id)
      .map((a) => a.score);
    return {
      paper: p.id,
      name: p.name,
      group: p.group,
      attempts: pScores.length,
      avg: pScores.length ? pScores.reduce((acc, n) => acc + n, 0) / pScores.length : null,
    };
  });

  // Topics
  const topicBuckets = new Map<string, number[]>();
  for (const a of scoredAttempts) {
    const topic = qMap.get(a.questionId)?.topic;
    if (!topic) continue;
    const arr = topicBuckets.get(topic) || [];
    arr.push(a.score);
    topicBuckets.set(topic, arr);
  }
  const topicRows = Array.from(topicBuckets.entries()).map(([key, arr]) => ({
    key,
    attempts: arr.length,
    avg: arr.reduce((acc, n) => acc + n, 0) / arr.length,
  }));
  const weakTopics = [...topicRows].sort((a, b) => a.avg - b.avg).slice(0, 5);
  const strongTopics = [...topicRows].sort((a, b) => b.avg - a.avg).slice(0, 5);

  const byCaseType: Array<{ key: 'live' | 'past'; attempts: number; avg: number }> = [];
  for (const ct of ['live', 'past'] as const) {
    const arr = scoredAttempts
      .filter((a) => qMap.get(a.questionId)?.caseType === ct)
      .map((a) => a.score);
    if (arr.length) {
      byCaseType.push({
        key: ct,
        attempts: arr.length,
        avg: arr.reduce((acc, n) => acc + n, 0) / arr.length,
      });
    }
  }

  const byDifficulty: Array<{ key: DifficultyId; attempts: number; avg: number }> = [];
  for (const diff of ['beginner', 'intermediate', 'advanced'] as const) {
    const arr = scoredAttempts
      .filter((a) => {
        const q = qMap.get(a.questionId);
        const sess = q ? sMap.get(q.sessionId) : undefined;
        return sess ? normalizeDifficulty(sess.difficulty) === diff : false;
      })
      .map((a) => a.score);
    if (arr.length) {
      byDifficulty.push({
        key: diff,
        attempts: arr.length,
        avg: arr.reduce((acc, n) => acc + n, 0) / arr.length,
      });
    }
  }

  // Last 28 days activity
  const activityCounts = new Map<string, number>();
  for (const a of attempts) {
    const dk = dayKey(a.createdAt);
    activityCounts.set(dk, (activityCounts.get(dk) || 0) + 1);
  }
  const activity: Array<{ day: string; count: number }> = [];
  const start = new Date();
  start.setUTCDate(start.getUTCDate() - 27);
  for (let i = 0; i < 28; i++) {
    const d = new Date(start);
    d.setUTCDate(start.getUTCDate() + i);
    const dk = d.toISOString().slice(0, 10);
    activity.push({ day: dk, count: activityCounts.get(dk) || 0 });
  }

  return {
    totals: {
      sessions: sessions.length,
      questions: questions.length,
      answered: scoredAttempts.length,
      skipped: skippedOnly,
      avg,
      best,
      recentAvg,
      priorAvg,
      streak,
    },
    trend,
    byPaper,
    weakTopics,
    strongTopics,
    byCaseType,
    byDifficulty,
    activity,
  };
}
