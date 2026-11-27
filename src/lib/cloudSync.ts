import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
  type Unsubscribe,
} from 'firebase/firestore';
import { PAPERS, normalizeDifficulty, paperById } from '../data/papers.ts';
import type {
  AttemptRecord,
  DifficultyId,
  DoubtMode,
  DoubtRecord,
  DoubtResolution,
  HistoryQuestionItem,
  HistorySession,
  NewsItem,
  QuizQuestion,
  SavedItem,
  StatsResponse,
} from '../types.ts';
import {
  OperationType,
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  testConnection,
} from './firebase.ts';

export type MasteryStatus = 'mastered' | 'review';

export interface CloudLeaderboardEntry {
  id: string;
  sessionKey?: string;
  player: string;
  paper: string;
  difficulty: DifficultyId;
  avgScore: number;
  bestQuestionScore: number | null;
  answeredCount: number;
  totalQuestions: number;
  achievedAt: string;
}

export interface UserStudyProfile {
  ownerId: string;
  displayName: string;
  playerName: string;
  city: string;
}

export interface AuthSnapshot {
  user: User | null;
  ready: boolean;
  syncing: boolean;
  hydrated: boolean;
  profile: UserStudyProfile | null;
  error: string | null;
}

interface CloudQuizSessionDoc {
  ownerId: string;
  id: string;
  paper: string;
  paperName: string;
  difficulty: DifficultyId;
  createdAtIso: string;
}

interface CloudQuizQuestionDoc extends QuizQuestion {
  ownerId: string;
  sessionId: string;
  createdAtIso: string;
}

interface CloudQuizAttemptDoc extends AttemptRecord {
  ownerId: string;
  questionId: string;
  createdAtIso: string;
}

const DEVICE_KEY = 'ipe-device-id';
const CITY_KEY = 'ipe-city';
const SAVED_ITEMS_KEY = 'ipe-saved-items-v1';
const MASTERY_KEY = 'ipe-flashcard-mastery-v1';
const BOARD_KEY = 'ipe-local-leaderboard-v1';
const PLAYER_KEY = 'ipe-player-name';
const BOARD_CLEARED_AT_KEY = 'ipe-local-leaderboard-cleared-at';

let initialized = false;
let currentUser: User | null = null;
let authReady = false;
let syncing = false;
let cloudHydrated = false;
let currentProfile: UserStudyProfile | null = null;
let authError: string | null = null;

let activeUnsubs: Unsubscribe[] = [];
let activeUid: string | null = null;

// In-memory snapshots of Firestore collections for active signed-in user
let cloudSavedMap = new Map<string, SavedItem>();
let cloudMasteryMap: Record<string, MasteryStatus> = {};
let cloudLeaderboardMap = new Map<string, CloudLeaderboardEntry>();
let cloudDoubtsMap = new Map<string, DoubtRecord>();
let cloudSessionsMap = new Map<string, CloudQuizSessionDoc>();
let cloudQuestionsMap = new Map<string, CloudQuizQuestionDoc>();
let cloudAttemptsMap = new Map<string, CloudQuizAttemptDoc>();

const authListeners = new Set<(snap: AuthSnapshot) => void>();
const savedListeners = new Set<() => void>();
const masteryListeners = new Set<() => void>();
const leaderboardListeners = new Set<() => void>();
const doubtsListeners = new Set<() => void>();
const historyListeners = new Set<() => void>();
const profileListeners = new Set<() => void>();

function clampStr(val: unknown, max: number, fallback = ''): string {
  const s = typeof val === 'string' ? val : fallback;
  return s.length > max ? s.slice(0, max) : s;
}

function clampNonEmpty(val: unknown, max: number, fallback: string): string {
  const trimmed = clampStr(val, max).trim();
  return trimmed || fallback.slice(0, max);
}

function clampNum(val: unknown, min: number, max: number, fallback: number): number {
  const n = typeof val === 'number' && Number.isFinite(val) ? val : fallback;
  return Math.max(min, Math.min(max, n));
}

export function toFirestoreDocId(raw: string): string {
  const trimmed = raw.trim();
  if (/^[a-zA-Z0-9_-]{1,120}$/.test(trimmed)) return trimmed;
  const slug =
    trimmed
      .replace(/[^a-zA-Z0-9_-]+/g, '_')
      .replace(/^_+|_+$/g, '')
      .slice(0, 88) || 'doc';
  let h1 = 0x811c9dc5;
  let h2 = 0x9e3779b9;
  for (let i = 0; i < trimmed.length; i++) {
    const ch = trimmed.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 0x01000193) >>> 0;
    h2 = Math.imul(h2 ^ (ch + i), 0x85ebca6b) >>> 0;
  }
  return `${slug}_${h1.toString(16)}${h2.toString(16)}`.slice(0, 128);
}

function makeUuidId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function emitAuth() {
  const snap = getAuthSnapshot();
  for (const fn of authListeners) fn(snap);
}

function emitAllData() {
  for (const fn of savedListeners) fn();
  for (const fn of masteryListeners) fn();
  for (const fn of leaderboardListeners) fn();
  for (const fn of doubtsListeners) fn();
  for (const fn of historyListeners) fn();
  for (const fn of profileListeners) fn();
}

function resetCloudMemory() {
  cloudSavedMap = new Map();
  cloudMasteryMap = {};
  cloudLeaderboardMap = new Map();
  cloudDoubtsMap = new Map();
  cloudSessionsMap = new Map();
  cloudQuestionsMap = new Map();
  cloudAttemptsMap = new Map();
  currentProfile = null;
  cloudHydrated = false;
}

function stopListeners() {
  for (const unsub of activeUnsubs) {
    try {
      unsub();
    } catch {
      // ignore cleanup
    }
  }
  activeUnsubs = [];
}

function clearLocalStudyCachesForSignOut() {
  const newDevId = makeUuidId();
  try {
    localStorage.removeItem(SAVED_ITEMS_KEY);
    localStorage.removeItem(MASTERY_KEY);
    localStorage.removeItem(BOARD_KEY);
    localStorage.removeItem(BOARD_CLEARED_AT_KEY);
    localStorage.removeItem(PLAYER_KEY);
    localStorage.removeItem(CITY_KEY);
    localStorage.setItem(DEVICE_KEY, newDevId);
  } catch {
    // ignore storage errors
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('ipe-saved-changed'));
  }
}

function syncProfileToLocalStorage(profile: UserStudyProfile) {
  try {
    if (profile.playerName && profile.playerName !== 'You') {
      localStorage.setItem(PLAYER_KEY, profile.playerName.slice(0, 24));
    }
    if (profile.city) {
      localStorage.setItem(CITY_KEY, profile.city);
    }
  } catch {
    // ignore
  }
}

function readGuestDeviceId(): string {
  try {
    const id = localStorage.getItem(DEVICE_KEY);
    if (id && /^[A-Za-z0-9-]{16,64}$/.test(id)) return id;
  } catch {
    // ignore
  }
  return 'default-device-session';
}

function guestFetch(path: string): Promise<Response> {
  const devId = readGuestDeviceId();
  return fetch(path, {
    headers: devId ? { 'X-Device-Id': devId } : {},
  });
}

function sanitizeNewsItem(item: NewsItem): Record<string, string> {
  const out: Record<string, string> = {
    title: clampStr(item.title, 400),
    link: clampStr(item.link, 800),
    summary: clampStr(item.summary, 2000),
    source: clampStr(item.source, 160),
    category: clampStr(item.category, 100),
    publishedAt: clampStr(item.publishedAt, 64),
  };
  if (typeof item.firstSeenAt === 'string' && item.firstSeenAt.trim()) {
    out.firstSeenAt = clampStr(item.firstSeenAt, 64);
  }
  return out;
}

function buildSavedItemPayload(uid: string, item: SavedItem, includeCreatedAt: boolean) {
  const base: Record<string, unknown> = {
    ownerId: uid,
    id: clampNonEmpty(item.id, 160, makeUuidId()),
    kind: item.kind === 'flashcard-set' ? 'flashcard-set' : 'backstory',
    title: clampNonEmpty(item.title, 300, 'Saved study item'),
    href: clampNonEmpty(item.href, 400, '#/saved'),
    savedAt: clampNonEmpty(item.savedAt, 40, new Date().toISOString()),
    subKind:
      item.kind === 'backstory' && (item.subKind === 'live' || item.subKind === 'saga')
        ? item.subKind
        : '',
    eyebrow: item.kind === 'backstory' ? clampStr(item.eyebrow, 160) : '',
    meta: item.kind === 'backstory' ? clampStr(item.meta, 200) : '',
    summary: item.kind === 'backstory' ? clampStr(item.summary, 1500) : '',
    externalLink: item.kind === 'backstory' ? clampStr(item.externalLink, 600) : '',
    paper: clampStr(item.paper, 32),
    group: item.kind === 'flashcard-set' ? clampStr(item.group, 16) : '',
    chapterNumber:
      item.kind === 'flashcard-set' && item.chapterNumber != null
        ? clampStr(String(item.chapterNumber), 24)
        : '',
    subtitle: item.kind === 'flashcard-set' ? clampStr(item.subtitle, 200) : '',
    updatedAt: serverTimestamp(),
  };
  if (item.kind === 'backstory' && item.newsItem) {
    base.newsItem = sanitizeNewsItem(item.newsItem);
  }
  if (includeCreatedAt) {
    base.createdAt = serverTimestamp();
  }
  return base;
}

function docToSavedItem(data: Record<string, unknown>): SavedItem | null {
  const id = typeof data.id === 'string' ? data.id : '';
  const title = typeof data.title === 'string' ? data.title : '';
  const href = typeof data.href === 'string' ? data.href : '';
  const savedAt = typeof data.savedAt === 'string' ? data.savedAt : new Date().toISOString();
  if (!id || !title || !href) return null;

  if (data.kind === 'flashcard-set') {
    const chRaw = typeof data.chapterNumber === 'string' ? data.chapterNumber : '';
    const chNum: number | 'all' =
      chRaw === 'all' ? 'all' : chRaw && !Number.isNaN(Number(chRaw)) ? Number(chRaw) : 'all';
    const grp = data.group === 'all' || data.group === 'ca' || data.group === 'pro' ? data.group : undefined;
    return {
      id,
      kind: 'flashcard-set',
      paper: typeof data.paper === 'string' && data.paper ? data.paper : 'fr',
      group: grp,
      chapterNumber: chNum,
      title,
      subtitle: typeof data.subtitle === 'string' ? data.subtitle : '',
      href,
      savedAt,
    };
  }

  return {
    id,
    kind: 'backstory',
    subKind: data.subKind === 'saga' ? 'saga' : 'live',
    eyebrow: typeof data.eyebrow === 'string' ? data.eyebrow : 'Backstory',
    title,
    meta: typeof data.meta === 'string' ? data.meta : '',
    summary: typeof data.summary === 'string' ? data.summary : '',
    href,
    externalLink: typeof data.externalLink === 'string' && data.externalLink ? data.externalLink : undefined,
    paper: typeof data.paper === 'string' && data.paper ? data.paper : undefined,
    newsItem:
      data.newsItem && typeof data.newsItem === 'object' ? (data.newsItem as NewsItem) : undefined,
    savedAt,
  };
}

function sanitizeResolution(res: DoubtResolution): Record<string, unknown> {
  const rules = Array.isArray(res.applicableRules)
    ? res.applicableRules.slice(0, 20).map((r) => ({
        reference: clampStr(r?.reference, 200),
        rule: clampStr(r?.rule, 1000),
      }))
    : [];
  const steps = Array.isArray(res.howToAddress)
    ? res.howToAddress.slice(0, 20).map((s) => ({
        step: clampStr(s?.step, 200),
        action: clampStr(s?.action, 1500),
        rationale: clampStr(s?.rationale, 1000),
      }))
    : [];
  const pitfalls = Array.isArray(res.pitfallsToAvoid)
    ? res.pitfallsToAvoid.slice(0, 20).map((p) => clampStr(p, 600))
    : [];

  const out: Record<string, unknown> = {
    title: clampNonEmpty(res.title, 400, 'Doubt resolution'),
    directAnswer: clampStr(res.directAnswer, 3000),
    coreIssue: clampStr(res.coreIssue, 3000),
    applicableRules: rules,
    howToAddress: steps,
    structuredAnswerFramework: clampStr(res.structuredAnswerFramework, 4000),
    pitfallsToAvoid: pitfalls,
    followUpAngle: {
      paper: clampStr(res.followUpAngle?.paper, 32, 'ibs'),
      question: clampStr(res.followUpAngle?.question, 1000),
    },
  };

  if (Array.isArray(res.sections) && res.sections.length > 0) {
    out.sections = res.sections.slice(0, 15).map((sec) => ({
      heading: clampStr(sec?.heading, 200),
      points: Array.isArray(sec?.points)
        ? sec.points.slice(0, 15).map((pt) => clampStr(pt, 600))
        : [],
    }));
  }

  if (res.conceptExplainer && typeof res.conceptExplainer === 'object') {
    out.conceptExplainer = {
      conceptName: clampStr(res.conceptExplainer.conceptName, 200),
      plainExplanation: clampStr(res.conceptExplainer.plainExplanation, 2000),
      simpleExample: clampStr(res.conceptExplainer.simpleExample, 2000),
    };
  }

  return out;
}

function buildDoubtPayload(uid: string, d: DoubtRecord, docId: string) {
  return {
    ownerId: uid,
    id: docId,
    mode: (d.mode === 'news' ? 'news' : 'concept') as DoubtMode,
    paper: clampNonEmpty(d.paper, 32, 'fr'),
    chapterName: clampStr(d.chapterName, 200),
    newsTitle: clampStr(d.newsTitle, 300),
    newsSource: clampStr(d.newsSource, 120),
    prompt: clampNonEmpty(d.prompt, 5000, 'Question'),
    resolution: sanitizeResolution(d.resolution),
    createdAtIso: clampNonEmpty(d.createdAt, 40, new Date().toISOString()),
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
}

function buildLeaderboardPayload(
  uid: string,
  entry: CloudLeaderboardEntry,
  docId: string,
) {
  return {
    ownerId: uid,
    id: docId,
    sessionKey: clampStr(entry.sessionKey, 160),
    player: clampNonEmpty(entry.player, 40, 'You'),
    paper: clampNonEmpty(entry.paper, 32, 'fr'),
    difficulty: normalizeDifficulty(entry.difficulty),
    avgScore: clampNum(entry.avgScore, 0, 10, 0),
    bestQuestionScore:
      entry.bestQuestionScore == null ? null : clampNum(entry.bestQuestionScore, 0, 10, 0),
    answeredCount: clampNum(entry.answeredCount, 0, 100, 1),
    totalQuestions: clampNum(entry.totalQuestions, 1, 100, 1),
    achievedAt: clampNonEmpty(entry.achievedAt, 40, new Date().toISOString()),
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
}

function buildSessionPayload(
  uid: string,
  sess: { id: string; paper: string; paperName: string; difficulty: DifficultyId; createdAt: string },
  sessionId: string,
) {
  return {
    ownerId: uid,
    id: sessionId,
    paper: clampNonEmpty(sess.paper, 32, 'fr'),
    paperName: clampNonEmpty(sess.paperName || paperById(sess.paper)?.name, 120, 'CA Final'),
    difficulty: normalizeDifficulty(sess.difficulty),
    createdAtIso: clampNonEmpty(sess.createdAt, 40, new Date().toISOString()),
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
}

function buildQuestionPayload(
  uid: string,
  q: QuizQuestion,
  questionId: string,
  sessionId: string,
  createdAtIso: string,
) {
  return {
    ownerId: uid,
    id: questionId,
    sessionId,
    paper: clampNonEmpty(q.paper, 32, 'fr'),
    paperName: clampNonEmpty(q.paperName || paperById(q.paper)?.name, 120, 'CA Final'),
    difficulty: normalizeDifficulty(q.difficulty),
    caseType: q.caseType === 'live' ? 'live' : 'past',
    topic: clampNonEmpty(q.topic, 240, 'Case study'),
    chapterRef: clampStr(q.chapterRef, 160),
    questionStyle: clampStr(q.questionStyle, 160),
    caseTitle: clampNonEmpty(q.caseTitle, 300, 'Case scenario'),
    source: clampStr(q.caseSource, 120),
    sourceUrl: '',
    publishedAt: '',
    scenario: clampNonEmpty(q.scenario, 8000, 'Scenario'),
    questionA: clampNonEmpty(q.conceptual, 3000, 'Part (a)'),
    questionB: clampNonEmpty(q.practical, 3000, 'Part (b)'),
    createdAtIso: clampNonEmpty(createdAtIso, 40, new Date().toISOString()),
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
}

function buildAttemptPayload(
  uid: string,
  attemptId: string,
  questionId: string,
  payload: {
    status: 'answered' | 'skipped';
    answer: string;
    feedback: string;
    score: number | null;
    createdAt?: string;
  },
) {
  return {
    ownerId: uid,
    id: attemptId,
    questionId,
    status: payload.status === 'skipped' ? 'skipped' : 'answered',
    answer: clampStr(payload.answer, 15000),
    feedback: clampStr(payload.feedback, 20000),
    score: payload.score == null ? null : clampNum(payload.score, 0, 10, 0),
    createdAtIso: clampNonEmpty(payload.createdAt, 40, new Date().toISOString()),
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
}

async function ensureUserDocs(user: User): Promise<UserStudyProfile> {
  const uid = user.uid;
  const userPath = `users/${uid}`;
  const privPath = `users/${uid}/private/account`;
  const userRef = doc(db, 'users', uid);
  const privRef = doc(db, 'users', uid, 'private', 'account');

  let guestPlayer = '';
  let guestCity = '';
  try {
    guestPlayer = (localStorage.getItem(PLAYER_KEY) || '').trim();
    guestCity = (localStorage.getItem(CITY_KEY) || '').trim();
  } catch {
    // ignore
  }

  const defaultDisplay = clampStr(user.displayName, 100);
  const fallbackPlayer = guestPlayer && guestPlayer !== 'You' ? guestPlayer : 'You';

  let profile: UserStudyProfile;
  let userSnap;
  try {
    userSnap = await getDoc(userRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, userPath);
  }

  if (!userSnap.exists()) {
    profile = {
      ownerId: uid,
      displayName: defaultDisplay,
      playerName: clampNonEmpty(fallbackPlayer, 32, 'You'),
      city: clampStr(guestCity, 60),
    };
    try {
      await setDoc(userRef, {
        ...profile,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, userPath);
    }
  } else {
    const data = userSnap.data();
    profile = {
      ownerId: uid,
      displayName: clampStr(data.displayName || defaultDisplay, 100),
      playerName: clampNonEmpty(data.playerName || fallbackPlayer, 32, 'You'),
      city: clampStr(data.city || guestCity, 60),
    };
    const needsUpdate =
      profile.displayName !== data.displayName ||
      (!data.city && guestCity);
    if (needsUpdate) {
      try {
        await updateDoc(userRef, {
          displayName: profile.displayName,
          playerName: profile.playerName,
          city: profile.city,
          updatedAt: serverTimestamp(),
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, userPath);
      }
    }
  }

  let privSnap;
  try {
    privSnap = await getDoc(privRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, privPath);
  }

  const email = clampStr(user.email, 200);
  const photoURL = clampStr(user.photoURL, 500);
  if (!privSnap.exists()) {
    try {
      await setDoc(privRef, {
        ownerId: uid,
        email,
        photoURL,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, privPath);
    }
  } else {
    const pdata = privSnap.data();
    if (pdata.email !== email || pdata.photoURL !== photoURL) {
      try {
        await updateDoc(privRef, {
          email,
          photoURL,
          updatedAt: serverTimestamp(),
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, privPath);
      }
    }
  }

  currentProfile = profile;
  syncProfileToLocalStorage(profile);
  return profile;
}

function startCollectionListeners(uid: string) {
  stopListeners();

  // Profile listener
  const userPath = `users/${uid}`;
  activeUnsubs.push(
    onSnapshot(
      doc(db, 'users', uid),
      (snap) => {
        if (snap.exists()) {
          const d = snap.data();
          currentProfile = {
            ownerId: uid,
            displayName: clampStr(d.displayName, 100),
            playerName: clampNonEmpty(d.playerName, 32, 'You'),
            city: clampStr(d.city, 60),
          };
          syncProfileToLocalStorage(currentProfile);
          emitAuth();
          for (const fn of profileListeners) fn();
        }
      },
      (err) => handleFirestoreError(err, OperationType.GET, userPath),
    ),
  );

  let readyCount = 0;
  const markReady = () => {
    readyCount++;
    if (readyCount >= 7 && !cloudHydrated) {
      cloudHydrated = true;
      emitAuth();
    }
  };

  // Saved items
  const savedPath = `users/${uid}/savedItems`;
  activeUnsubs.push(
    onSnapshot(
      query(collection(db, 'users', uid, 'savedItems'), where('ownerId', '==', uid)),
      (snap) => {
        const next = new Map<string, SavedItem>();
        for (const d of snap.docs) {
          const item = docToSavedItem(d.data());
          if (item) next.set(item.id, item);
        }
        cloudSavedMap = next;
        markReady();
        for (const fn of savedListeners) fn();
      },
      (err) => handleFirestoreError(err, OperationType.LIST, savedPath),
    ),
  );

  // Flashcards
  const flashPath = `users/${uid}/flashcards`;
  activeUnsubs.push(
    onSnapshot(
      query(collection(db, 'users', uid, 'flashcards'), where('ownerId', '==', uid)),
      (snap) => {
        const next: Record<string, MasteryStatus> = {};
        for (const d of snap.docs) {
          const data = d.data();
          if (
            typeof data.cardId === 'string' &&
            (data.status === 'mastered' || data.status === 'review')
          ) {
            next[data.cardId] = data.status;
          }
        }
        cloudMasteryMap = next;
        markReady();
        for (const fn of masteryListeners) fn();
      },
      (err) => handleFirestoreError(err, OperationType.LIST, flashPath),
    ),
  );

  // Leaderboard
  const boardPath = `users/${uid}/leaderboard`;
  activeUnsubs.push(
    onSnapshot(
      query(collection(db, 'users', uid, 'leaderboard'), where('ownerId', '==', uid)),
      (snap) => {
        const next = new Map<string, CloudLeaderboardEntry>();
        for (const d of snap.docs) {
          const data = d.data();
          if (typeof data.id === 'string' && typeof data.avgScore === 'number') {
            next.set(data.id, {
              id: data.id,
              sessionKey: typeof data.sessionKey === 'string' && data.sessionKey ? data.sessionKey : undefined,
              player: typeof data.player === 'string' ? data.player : 'You',
              paper: typeof data.paper === 'string' ? data.paper : 'fr',
              difficulty: normalizeDifficulty(
                typeof data.difficulty === 'string' ? data.difficulty : undefined,
              ),
              avgScore: data.avgScore,
              bestQuestionScore:
                typeof data.bestQuestionScore === 'number' ? data.bestQuestionScore : null,
              answeredCount: typeof data.answeredCount === 'number' ? data.answeredCount : 0,
              totalQuestions: typeof data.totalQuestions === 'number' ? data.totalQuestions : 1,
              achievedAt:
                typeof data.achievedAt === 'string' ? data.achievedAt : new Date().toISOString(),
            });
          }
        }
        cloudLeaderboardMap = next;
        markReady();
        for (const fn of leaderboardListeners) fn();
      },
      (err) => handleFirestoreError(err, OperationType.LIST, boardPath),
    ),
  );

  // Doubts
  const doubtsPath = `users/${uid}/doubts`;
  activeUnsubs.push(
    onSnapshot(
      query(collection(db, 'users', uid, 'doubts'), where('ownerId', '==', uid)),
      (snap) => {
        const next = new Map<string, DoubtRecord>();
        for (const d of snap.docs) {
          const data = d.data();
          if (typeof data.id === 'string' && data.resolution) {
            next.set(data.id, {
              id: data.id,
              mode: data.mode === 'news' ? 'news' : 'concept',
              paper: typeof data.paper === 'string' ? data.paper : 'fr',
              chapterName:
                typeof data.chapterName === 'string' && data.chapterName
                  ? data.chapterName
                  : undefined,
              newsTitle:
                typeof data.newsTitle === 'string' && data.newsTitle ? data.newsTitle : undefined,
              newsSource:
                typeof data.newsSource === 'string' && data.newsSource
                  ? data.newsSource
                  : undefined,
              prompt: typeof data.prompt === 'string' ? data.prompt : '',
              resolution: data.resolution as DoubtResolution,
              createdAt:
                typeof data.createdAtIso === 'string'
                  ? data.createdAtIso
                  : new Date().toISOString(),
            });
          }
        }
        cloudDoubtsMap = next;
        markReady();
        for (const fn of doubtsListeners) fn();
      },
      (err) => handleFirestoreError(err, OperationType.LIST, doubtsPath),
    ),
  );

  // Quiz sessions
  const sessPath = `users/${uid}/quizSessions`;
  activeUnsubs.push(
    onSnapshot(
      query(collection(db, 'users', uid, 'quizSessions'), where('ownerId', '==', uid)),
      (snap) => {
        const next = new Map<string, CloudQuizSessionDoc>();
        for (const d of snap.docs) {
          const data = d.data();
          if (typeof data.id === 'string') {
            next.set(data.id, {
              ownerId: uid,
              id: data.id,
              paper: typeof data.paper === 'string' ? data.paper : 'fr',
              paperName: typeof data.paperName === 'string' ? data.paperName : 'CA Final',
              difficulty: normalizeDifficulty(
                typeof data.difficulty === 'string' ? data.difficulty : undefined,
              ),
              createdAtIso:
                typeof data.createdAtIso === 'string'
                  ? data.createdAtIso
                  : new Date().toISOString(),
            });
          }
        }
        cloudSessionsMap = next;
        markReady();
        for (const fn of historyListeners) fn();
      },
      (err) => handleFirestoreError(err, OperationType.LIST, sessPath),
    ),
  );

  // Quiz questions
  const qPath = `users/${uid}/quizQuestions`;
  activeUnsubs.push(
    onSnapshot(
      query(collection(db, 'users', uid, 'quizQuestions'), where('ownerId', '==', uid)),
      (snap) => {
        const next = new Map<string, CloudQuizQuestionDoc>();
        for (const d of snap.docs) {
          const data = d.data();
          if (typeof data.id === 'string' && typeof data.sessionId === 'string') {
            next.set(data.id, {
              ownerId: uid,
              id: data.id,
              sessionId: data.sessionId,
              paper: typeof data.paper === 'string' ? data.paper : 'fr',
              paperName: typeof data.paperName === 'string' ? data.paperName : 'CA Final',
              difficulty: normalizeDifficulty(
                typeof data.difficulty === 'string' ? data.difficulty : undefined,
              ),
              caseType: data.caseType === 'live' ? 'live' : 'past',
              topic: typeof data.topic === 'string' ? data.topic : '',
              chapterRef:
                typeof data.chapterRef === 'string' && data.chapterRef
                  ? data.chapterRef
                  : undefined,
              questionStyle:
                typeof data.questionStyle === 'string' && data.questionStyle
                  ? data.questionStyle
                  : undefined,
              caseTitle: typeof data.caseTitle === 'string' ? data.caseTitle : '',
              caseSource:
                typeof data.source === 'string' && data.source ? data.source : undefined,
              scenario: typeof data.scenario === 'string' ? data.scenario : '',
              conceptual: typeof data.questionA === 'string' ? data.questionA : '',
              practical: typeof data.questionB === 'string' ? data.questionB : '',
              createdAtIso:
                typeof data.createdAtIso === 'string'
                  ? data.createdAtIso
                  : new Date().toISOString(),
            });
          }
        }
        cloudQuestionsMap = next;
        markReady();
        for (const fn of historyListeners) fn();
      },
      (err) => handleFirestoreError(err, OperationType.LIST, qPath),
    ),
  );

  // Quiz attempts
  const attPath = `users/${uid}/quizAttempts`;
  activeUnsubs.push(
    onSnapshot(
      query(collection(db, 'users', uid, 'quizAttempts'), where('ownerId', '==', uid)),
      (snap) => {
        const next = new Map<string, CloudQuizAttemptDoc>();
        for (const d of snap.docs) {
          const data = d.data();
          if (typeof data.id === 'string' && typeof data.questionId === 'string') {
            const createdAtIso =
              typeof data.createdAtIso === 'string' ? data.createdAtIso : new Date().toISOString();
            next.set(data.id, {
              ownerId: uid,
              id: data.id,
              questionId: data.questionId,
              status: data.status === 'skipped' ? 'skipped' : 'answered',
              answer: typeof data.answer === 'string' ? data.answer : '',
              feedback: typeof data.feedback === 'string' ? data.feedback : '',
              score: typeof data.score === 'number' ? data.score : null,
              createdAt: createdAtIso,
              createdAtIso,
            });
          }
        }
        cloudAttemptsMap = next;
        markReady();
        for (const fn of historyListeners) fn();
      },
      (err) => handleFirestoreError(err, OperationType.LIST, attPath),
    ),
  );
}

async function commitBatchedWrites(
  ops: Array<{ ref: ReturnType<typeof doc>; data: Record<string, unknown> }>,
  pathLabel: string,
): Promise<void> {
  const CHUNK = 350;
  for (let i = 0; i < ops.length; i += CHUNK) {
    const slice = ops.slice(i, i + CHUNK);
    const batch = writeBatch(db);
    for (const op of slice) {
      batch.set(op.ref, op.data);
    }
    try {
      await batch.commit();
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, pathLabel);
    }
  }
}

async function migrateGuestDataIfNeeded(uid: string): Promise<void> {
  const deviceId = readGuestDeviceId();
  const migKey = `ipe-migrated:${uid}:${deviceId}`;
  try {
    if (localStorage.getItem(migKey) === '1') return;
  } catch {
    // proceed carefully
  }

  // Fetch existing doc IDs in cloud to avoid unnecessary duplicates/overwrites
  const getExistingIds = async (subcol: string): Promise<Set<string>> => {
    try {
      const snap = await getDocs(
        query(collection(db, 'users', uid, subcol), where('ownerId', '==', uid)),
      );
      return new Set(snap.docs.map((d) => d.id));
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, `users/${uid}/${subcol}`);
    }
  };

  const [existingSaved, existingFlash, existingBoard, existingDoubts, existingSess, existingQ, existingAtt] =
    await Promise.all([
      getExistingIds('savedItems'),
      getExistingIds('flashcards'),
      getExistingIds('leaderboard'),
      getExistingIds('doubts'),
      getExistingIds('quizSessions'),
      getExistingIds('quizQuestions'),
      getExistingIds('quizAttempts'),
    ]);

  const opsSaved: Array<{ ref: ReturnType<typeof doc>; data: Record<string, unknown> }> = [];
  const opsFlash: Array<{ ref: ReturnType<typeof doc>; data: Record<string, unknown> }> = [];
  const opsBoard: Array<{ ref: ReturnType<typeof doc>; data: Record<string, unknown> }> = [];
  const opsDoubts: Array<{ ref: ReturnType<typeof doc>; data: Record<string, unknown> }> = [];
  const opsSess: Array<{ ref: ReturnType<typeof doc>; data: Record<string, unknown> }> = [];
  const opsQ: Array<{ ref: ReturnType<typeof doc>; data: Record<string, unknown> }> = [];
  const opsAtt: Array<{ ref: ReturnType<typeof doc>; data: Record<string, unknown> }> = [];

  // 1. Saved items (localStorage + guest backend)
  const localSaved: SavedItem[] = [];
  try {
    const raw = localStorage.getItem(SAVED_ITEMS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) localSaved.push(...(parsed as SavedItem[]));
    }
  } catch {
    // ignore
  }
  try {
    const r = await guestFetch('/api/saved');
    if (r.ok) {
      const body = (await r.json()) as { items?: SavedItem[] };
      if (Array.isArray(body.items)) localSaved.push(...body.items);
    }
  } catch {
    // ignore
  }
  const seenSavedDoc = new Set<string>();
  for (const item of localSaved) {
    if (!item || typeof item.id !== 'string' || !item.title || !item.href) continue;
    const docId = toFirestoreDocId(item.id);
    if (existingSaved.has(docId) || seenSavedDoc.has(docId)) continue;
    seenSavedDoc.add(docId);
    opsSaved.push({
      ref: doc(db, 'users', uid, 'savedItems', docId),
      data: buildSavedItemPayload(uid, item, true),
    });
  }

  // 2. Flashcard mastery (localStorage)
  try {
    const raw = localStorage.getItem(MASTERY_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Record<string, unknown>;
      if (parsed && typeof parsed === 'object') {
        for (const [cardId, status] of Object.entries(parsed)) {
          if (status !== 'mastered' && status !== 'review') continue;
          const docId = toFirestoreDocId(cardId);
          if (existingFlash.has(docId)) continue;
          opsFlash.push({
            ref: doc(db, 'users', uid, 'flashcards', docId),
            data: {
              ownerId: uid,
              cardId: clampNonEmpty(cardId, 120, docId),
              status,
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            },
          });
        }
      }
    }
  } catch {
    // ignore
  }

  // 3. Local leaderboard (localStorage)
  try {
    const raw = localStorage.getItem(BOARD_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        for (const e of parsed as CloudLeaderboardEntry[]) {
          if (!e || typeof e.id !== 'string' || typeof e.avgScore !== 'number') continue;
          const docId = toFirestoreDocId(e.id);
          if (existingBoard.has(docId)) continue;
          existingBoard.add(docId);
          opsBoard.push({
            ref: doc(db, 'users', uid, 'leaderboard', docId),
            data: buildLeaderboardPayload(uid, e, docId),
          });
        }
      }
    }
  } catch {
    // ignore
  }

  // 4. Doubts (/api/doubts)
  try {
    const r = await guestFetch('/api/doubts');
    if (r.ok) {
      const body = (await r.json()) as { items?: DoubtRecord[] };
      if (Array.isArray(body.items)) {
        for (const d of body.items) {
          if (!d || typeof d.id !== 'string' || !d.resolution) continue;
          const docId = toFirestoreDocId(d.id);
          if (existingDoubts.has(docId)) continue;
          existingDoubts.add(docId);
          opsDoubts.push({
            ref: doc(db, 'users', uid, 'doubts', docId),
            data: buildDoubtPayload(uid, d, docId),
          });
        }
      }
    }
  } catch {
    // ignore
  }

  // 5. Quiz history (/api/history + per-question attempts)
  try {
    const r = await guestFetch('/api/history');
    if (r.ok) {
      const body = (await r.json()) as { sessions?: HistorySession[] };
      if (Array.isArray(body.sessions)) {
        for (const s of body.sessions) {
          const sessId = toFirestoreDocId(s.id);
          if (!existingSess.has(sessId)) {
            existingSess.add(sessId);
            opsSess.push({
              ref: doc(db, 'users', uid, 'quizSessions', sessId),
              data: buildSessionPayload(uid, s, sessId),
            });
          }
          for (const q of s.questions || []) {
            const qId = toFirestoreDocId(q.id);
            if (!existingQ.has(qId)) {
              existingQ.add(qId);
              const qObj = q as unknown as { createdAt?: unknown };
              const qCreated = typeof qObj.createdAt === 'string' ? qObj.createdAt : s.createdAt;
              opsQ.push({
                ref: doc(db, 'users', uid, 'quizQuestions', qId),
                data: buildQuestionPayload(uid, q, qId, sessId, qCreated),
              });
            }
            // Also fetch full attempts list for this question if it has attempts
            let questionAttempts: AttemptRecord[] = [];
            if (q.attempts > 0) {
              try {
                const qr = await guestFetch(`/api/history/question/${encodeURIComponent(q.id)}`);
                if (qr.ok) {
                  const qBody = (await qr.json()) as { attempts?: AttemptRecord[] };
                  if (Array.isArray(qBody.attempts)) questionAttempts = qBody.attempts;
                }
              } catch {
                // fallback to q.latest
              }
            }
            if (questionAttempts.length === 0 && q.latest) {
              questionAttempts = [q.latest];
            }
            for (const att of questionAttempts) {
              const attId = toFirestoreDocId(att.id);
              if (existingAtt.has(attId)) continue;
              existingAtt.add(attId);
              opsAtt.push({
                ref: doc(db, 'users', uid, 'quizAttempts', attId),
                data: buildAttemptPayload(uid, attId, qId, att),
              });
            }
          }
        }
      }
    }
  } catch {
    // ignore
  }

  // Commit in topological parent-first order
  if (opsSaved.length) await commitBatchedWrites(opsSaved, `users/${uid}/savedItems`);
  if (opsFlash.length) await commitBatchedWrites(opsFlash, `users/${uid}/flashcards`);
  if (opsBoard.length) await commitBatchedWrites(opsBoard, `users/${uid}/leaderboard`);
  if (opsDoubts.length) await commitBatchedWrites(opsDoubts, `users/${uid}/doubts`);
  if (opsSess.length) await commitBatchedWrites(opsSess, `users/${uid}/quizSessions`);
  if (opsQ.length) await commitBatchedWrites(opsQ, `users/${uid}/quizQuestions`);
  if (opsAtt.length) await commitBatchedWrites(opsAtt, `users/${uid}/quizAttempts`);

  try {
    localStorage.setItem(migKey, '1');
  } catch {
    // ignore
  }
}

export function initCloudSync(): void {
  if (initialized) return;
  initialized = true;
  testConnection().catch(() => {});

  onAuthStateChanged(auth, async (user) => {
    if (!user) {
      activeUid = null;
      currentUser = null;
      authReady = true;
      syncing = false;
      stopListeners();
      resetCloudMemory();
      emitAuth();
      emitAllData();
      return;
    }

    const uid = user.uid;
    activeUid = uid;
    currentUser = user;
    authReady = true;
    authError = null;
    syncing = true;
    emitAuth();

    try {
      await ensureUserDocs(user);
      if (activeUid !== uid) return;
      startCollectionListeners(uid);
      await migrateGuestDataIfNeeded(uid);
    } catch (err) {
      if (activeUid !== uid) return;
      const rawMsg = err instanceof Error ? err.message : '';
      if (rawMsg.includes('Quota exceeded')) {
        authError = 'Daily storage quota reached. Please try again tomorrow.';
      } else if (rawMsg.trim().startsWith('{')) {
        authError = 'Unable to complete login right now. Please try again.';
      } else {
        authError = rawMsg || 'Unable to complete login right now. Please try again.';
      }
    } finally {
      if (activeUid === uid) {
        syncing = false;
        emitAuth();
        emitAllData();
      }
    }
  });
}

export function getAuthSnapshot(): AuthSnapshot {
  return {
    user: currentUser,
    ready: authReady,
    syncing,
    hydrated: cloudHydrated,
    profile: currentProfile,
    error: authError,
  };
}

export function subscribeAuth(listener: (snap: AuthSnapshot) => void): () => void {
  initCloudSync();
  authListeners.add(listener);
  return () => {
    authListeners.delete(listener);
  };
}

export function clearAuthError(): void {
  authError = null;
  emitAuth();
}

export async function signInWithGoogle(): Promise<void> {
  initCloudSync();
  authError = null;
  emitAuth();
  try {
    await signInWithPopup(auth, googleProvider);
  } catch (err: unknown) {
    const code = (err as { code?: string })?.code || '';
    const host = typeof window !== 'undefined' ? window.location.hostname : '';
    if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
      authError = null;
    } else if (code === 'auth/popup-blocked') {
      authError =
        'Sign-in popup was blocked by your browser. Allow popups for this site and try again.';
    } else if (code === 'auth/unauthorized-domain') {
      authError = host
        ? `Add "${host}" under Firebase Console → Authentication → Settings → Authorized domains to enable login on this URL.`
        : 'Add this domain under Firebase Console → Authentication → Settings → Authorized domains.';
    } else if (code === 'auth/network-request-failed') {
      authError = 'Network error while connecting to Google sign-in. Please check your connection.';
    } else {
      authError = 'Sign-in could not be completed right now. Please try again.';
    }
    emitAuth();
  }
}

export async function signOutAccount(): Promise<void> {
  authError = null;
  stopListeners();
  resetCloudMemory();
  clearLocalStudyCachesForSignOut();
  try {
    await signOut(auth);
  } catch (err) {
    authError = err instanceof Error ? err.message : 'Could not sign out cleanly.';
    emitAuth();
  }
}

export function isCloudSignedIn(): boolean {
  return Boolean(currentUser && currentUser.emailVerified);
}

// Profile mutations
export async function updateCloudCity(city: string): Promise<void> {
  const uid = currentUser?.uid;
  if (!uid || !currentProfile) return;
  const cleaned = clampStr(city.trim(), 60);
  if (currentProfile.city === cleaned) return;
  const path = `users/${uid}`;
  try {
    await updateDoc(doc(db, 'users', uid), {
      displayName: currentProfile.displayName,
      playerName: currentProfile.playerName,
      city: cleaned,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

export async function updateCloudPlayerName(name: string): Promise<void> {
  const uid = currentUser?.uid;
  if (!uid || !currentProfile) return;
  const cleaned = clampNonEmpty(name, 32, 'You');
  const path = `users/${uid}`;
  try {
    await updateDoc(doc(db, 'users', uid), {
      displayName: currentProfile.displayName,
      playerName: cleaned,
      city: currentProfile.city,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

// Saved items
export function getCloudSavedItems(): SavedItem[] | null {
  if (!isCloudSignedIn()) return null;
  return Array.from(cloudSavedMap.values()).sort(
    (a, b) => new Date(b.savedAt || 0).getTime() - new Date(a.savedAt || 0).getTime(),
  );
}

export function subscribeCloudSavedItems(listener: () => void): () => void {
  savedListeners.add(listener);
  return () => {
    savedListeners.delete(listener);
  };
}

export async function upsertCloudSavedItem(item: SavedItem): Promise<void> {
  const uid = currentUser?.uid;
  if (!uid) return;
  const docId = toFirestoreDocId(item.id);
  const ref = doc(db, 'users', uid, 'savedItems', docId);
  const path = `users/${uid}/savedItems/${docId}`;
  const existed = cloudSavedMap.has(item.id);
  cloudSavedMap.set(item.id, item);
  for (const fn of savedListeners) fn();
  try {
    if (existed) {
      const payload = buildSavedItemPayload(uid, item, false);
      delete payload.ownerId;
      delete payload.id;
      delete payload.kind;
      await updateDoc(ref, payload);
    } else {
      await setDoc(ref, buildSavedItemPayload(uid, item, true));
    }
  } catch (err) {
    handleFirestoreError(err, existed ? OperationType.UPDATE : OperationType.CREATE, path);
  }
}

export async function deleteCloudSavedItem(id: string): Promise<void> {
  const uid = currentUser?.uid;
  if (!uid) return;
  const docId = toFirestoreDocId(id);
  const path = `users/${uid}/savedItems/${docId}`;
  cloudSavedMap.delete(id);
  for (const fn of savedListeners) fn();
  try {
    await deleteDoc(doc(db, 'users', uid, 'savedItems', docId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}

export async function clearCloudSavedItems(): Promise<void> {
  const uid = currentUser?.uid;
  if (!uid) return;
  const ids = Array.from(cloudSavedMap.keys());
  cloudSavedMap.clear();
  for (const fn of savedListeners) fn();
  for (let i = 0; i < ids.length; i += 350) {
    const batch = writeBatch(db);
    for (const id of ids.slice(i, i + 350)) {
      batch.delete(doc(db, 'users', uid, 'savedItems', toFirestoreDocId(id)));
    }
    try {
      await batch.commit();
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `users/${uid}/savedItems`);
    }
  }
}

// Flashcards mastery
export function getCloudFlashcardMastery(): Record<string, MasteryStatus> | null {
  if (!isCloudSignedIn()) return null;
  return { ...cloudMasteryMap };
}

export function subscribeCloudFlashcardMastery(listener: () => void): () => void {
  masteryListeners.add(listener);
  return () => {
    masteryListeners.delete(listener);
  };
}

export async function setCloudFlashcardStatus(
  cardId: string,
  status: MasteryStatus | null,
): Promise<void> {
  const uid = currentUser?.uid;
  if (!uid) return;
  const docId = toFirestoreDocId(cardId);
  const ref = doc(db, 'users', uid, 'flashcards', docId);
  const path = `users/${uid}/flashcards/${docId}`;
  const existed = Object.prototype.hasOwnProperty.call(cloudMasteryMap, cardId);

  if (status === null) {
    delete cloudMasteryMap[cardId];
    for (const fn of masteryListeners) fn();
    try {
      await deleteDoc(ref);
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, path);
    }
    return;
  }

  cloudMasteryMap = { ...cloudMasteryMap, [cardId]: status };
  for (const fn of masteryListeners) fn();
  try {
    if (existed) {
      await updateDoc(ref, {
        status,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, {
        ownerId: uid,
        cardId: clampNonEmpty(cardId, 120, docId),
        status,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (err) {
    handleFirestoreError(err, existed ? OperationType.UPDATE : OperationType.CREATE, path);
  }
}

export async function clearCloudFlashcardMastery(): Promise<void> {
  const uid = currentUser?.uid;
  if (!uid) return;
  const keys = Object.keys(cloudMasteryMap);
  cloudMasteryMap = {};
  for (const fn of masteryListeners) fn();
  for (let i = 0; i < keys.length; i += 350) {
    const batch = writeBatch(db);
    for (const k of keys.slice(i, i + 350)) {
      batch.delete(doc(db, 'users', uid, 'flashcards', toFirestoreDocId(k)));
    }
    try {
      await batch.commit();
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `users/${uid}/flashcards`);
    }
  }
}

// Leaderboard
export function getCloudLeaderboard(): CloudLeaderboardEntry[] | null {
  if (!isCloudSignedIn()) return null;
  return Array.from(cloudLeaderboardMap.values()).sort((a, b) => {
    if (b.avgScore !== a.avgScore) return b.avgScore - a.avgScore;
    if (b.answeredCount !== a.answeredCount) return b.answeredCount - a.answeredCount;
    return new Date(b.achievedAt).getTime() - new Date(a.achievedAt).getTime();
  });
}

export function subscribeCloudLeaderboard(listener: () => void): () => void {
  leaderboardListeners.add(listener);
  return () => {
    leaderboardListeners.delete(listener);
  };
}

export async function upsertCloudLeaderboardEntry(entry: CloudLeaderboardEntry): Promise<void> {
  const uid = currentUser?.uid;
  if (!uid) return;
  const docId = toFirestoreDocId(entry.id);
  const ref = doc(db, 'users', uid, 'leaderboard', docId);
  const path = `users/${uid}/leaderboard/${docId}`;
  const normalized: CloudLeaderboardEntry = { ...entry, id: docId };
  const existed = cloudLeaderboardMap.has(docId);
  cloudLeaderboardMap.set(docId, normalized);
  for (const fn of leaderboardListeners) fn();
  try {
    if (existed) {
      await updateDoc(ref, {
        player: clampNonEmpty(entry.player, 40, 'You'),
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, buildLeaderboardPayload(uid, normalized, docId));
    }
  } catch (err) {
    handleFirestoreError(err, existed ? OperationType.UPDATE : OperationType.CREATE, path);
  }
}

export async function clearCloudLeaderboard(): Promise<void> {
  const uid = currentUser?.uid;
  if (!uid) return;
  const ids = Array.from(cloudLeaderboardMap.keys());
  cloudLeaderboardMap.clear();
  for (const fn of leaderboardListeners) fn();
  for (let i = 0; i < ids.length; i += 350) {
    const batch = writeBatch(db);
    for (const id of ids.slice(i, i + 350)) {
      batch.delete(doc(db, 'users', uid, 'leaderboard', id));
    }
    try {
      await batch.commit();
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `users/${uid}/leaderboard`);
    }
  }
}

// Doubts
export function getCloudDoubts(): DoubtRecord[] | null {
  if (!isCloudSignedIn()) return null;
  return Array.from(cloudDoubtsMap.values())
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 30);
}

export function subscribeCloudDoubts(listener: () => void): () => void {
  doubtsListeners.add(listener);
  return () => {
    doubtsListeners.delete(listener);
  };
}

export async function saveCloudDoubt(doubt: DoubtRecord): Promise<void> {
  const uid = currentUser?.uid;
  if (!uid) return;
  const docId = toFirestoreDocId(doubt.id);
  const ref = doc(db, 'users', uid, 'doubts', docId);
  const path = `users/${uid}/doubts/${docId}`;
  const existed = cloudDoubtsMap.has(docId);
  cloudDoubtsMap.set(docId, { ...doubt, id: docId });
  for (const fn of doubtsListeners) fn();
  try {
    if (existed) {
      await updateDoc(ref, {
        resolution: sanitizeResolution(doubt.resolution),
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, buildDoubtPayload(uid, doubt, docId));
    }
  } catch (err) {
    handleFirestoreError(err, existed ? OperationType.UPDATE : OperationType.CREATE, path);
  }
}

export async function deleteCloudDoubt(id: string): Promise<void> {
  const uid = currentUser?.uid;
  if (!uid) return;
  const docId = toFirestoreDocId(id);
  const path = `users/${uid}/doubts/${docId}`;
  cloudDoubtsMap.delete(docId);
  for (const fn of doubtsListeners) fn();
  try {
    await deleteDoc(doc(db, 'users', uid, 'doubts', docId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}

export async function clearCloudDoubts(): Promise<void> {
  const uid = currentUser?.uid;
  if (!uid) return;
  const ids = Array.from(cloudDoubtsMap.keys());
  cloudDoubtsMap.clear();
  for (const fn of doubtsListeners) fn();
  for (let i = 0; i < ids.length; i += 350) {
    const batch = writeBatch(db);
    for (const id of ids.slice(i, i + 350)) {
      batch.delete(doc(db, 'users', uid, 'doubts', id));
    }
    try {
      await batch.commit();
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `users/${uid}/doubts`);
    }
  }
}

// Quiz Sessions, Questions & Attempts
export async function saveCloudQuizSessionAndQuestion(
  sessionMeta: {
    id: string;
    paper: string;
    paperName: string;
    difficulty: DifficultyId;
    createdAt: string;
  },
  question: QuizQuestion,
): Promise<void> {
  const uid = currentUser?.uid;
  if (!uid) return;
  const sessId = toFirestoreDocId(sessionMeta.id);
  const qId = toFirestoreDocId(question.id);
  const qCreatedAt = new Date().toISOString();

  if (!cloudSessionsMap.has(sessId)) {
    const sessDoc: CloudQuizSessionDoc = {
      ownerId: uid,
      id: sessId,
      paper: sessionMeta.paper,
      paperName: sessionMeta.paperName,
      difficulty: sessionMeta.difficulty,
      createdAtIso: sessionMeta.createdAt,
    };
    cloudSessionsMap.set(sessId, sessDoc);
    try {
      await setDoc(
        doc(db, 'users', uid, 'quizSessions', sessId),
        buildSessionPayload(uid, sessionMeta, sessId),
      );
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `users/${uid}/quizSessions/${sessId}`);
    }
  }

  if (!cloudQuestionsMap.has(qId)) {
    cloudQuestionsMap.set(qId, {
      ...question,
      id: qId,
      ownerId: uid,
      sessionId: sessId,
      createdAtIso: qCreatedAt,
    });
    for (const fn of historyListeners) fn();
    try {
      await setDoc(
        doc(db, 'users', uid, 'quizQuestions', qId),
        buildQuestionPayload(uid, question, qId, sessId, qCreatedAt),
      );
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `users/${uid}/quizQuestions/${qId}`);
    }
  }
}

export async function saveCloudQuizAttempt(
  question: QuizQuestion,
  payload: {
    status: 'answered' | 'skipped';
    answer: string;
    feedback: string;
    score: number | null;
  },
  fallbackSessionId?: string,
): Promise<void> {
  const uid = currentUser?.uid;
  if (!uid) return;
  const qId = toFirestoreDocId(question.id);
  const sessId = toFirestoreDocId(fallbackSessionId || `sess-${qId}`);
  const nowIso = new Date().toISOString();

  // Ensure parent session & question exist in Firestore (e.g. if user signed in mid-quiz)
  if (!cloudQuestionsMap.has(qId)) {
    await saveCloudQuizSessionAndQuestion(
      {
        id: sessId,
        paper: question.paper || 'fr',
        paperName: question.paperName || paperById(question.paper)?.name || 'CA Final',
        difficulty: normalizeDifficulty(question.difficulty),
        createdAt: nowIso,
      },
      question,
    );
  }

  const attemptId = makeUuidId();
  const attDoc: CloudQuizAttemptDoc = {
    ownerId: uid,
    id: attemptId,
    questionId: qId,
    status: payload.status,
    answer: payload.answer,
    feedback: payload.feedback,
    score: payload.score,
    createdAt: nowIso,
    createdAtIso: nowIso,
  };
  cloudAttemptsMap.set(attemptId, attDoc);
  for (const fn of historyListeners) fn();

  try {
    await setDoc(
      doc(db, 'users', uid, 'quizAttempts', attemptId),
      buildAttemptPayload(uid, attemptId, qId, { ...payload, createdAt: nowIso }),
    );
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `users/${uid}/quizAttempts/${attemptId}`);
  }
}

export function subscribeCloudQuizHistory(listener: () => void): () => void {
  historyListeners.add(listener);
  return () => {
    historyListeners.delete(listener);
  };
}

export function getCloudHistory(paperFilter?: string): HistorySession[] | null {
  if (!isCloudSignedIn()) return null;
  const sessions = Array.from(cloudSessionsMap.values())
    .filter((s) => !paperFilter || s.paper === paperFilter)
    .sort((a, b) => b.createdAtIso.localeCompare(a.createdAtIso));

  const questions = Array.from(cloudQuestionsMap.values());
  const attempts = Array.from(cloudAttemptsMap.values());

  const result: HistorySession[] = [];
  for (const s of sessions) {
    const qs = questions
      .filter((q) => q.sessionId === s.id)
      .sort((a, b) => a.createdAtIso.localeCompare(b.createdAtIso));
    if (!qs.length) continue;

    const historyQs: HistoryQuestionItem[] = qs.map((q) => {
      const qAttempts = attempts
        .filter((a) => a.questionId === q.id)
        .sort((a, b) => b.createdAtIso.localeCompare(a.createdAtIso));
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
      createdAt: s.createdAtIso,
      avgScore,
      questions: historyQs,
    });
  }

  return result;
}

export function getCloudQuestionHistory(
  questionId: string,
): { question: QuizQuestion; attempts: AttemptRecord[] } | null {
  if (!isCloudSignedIn()) return null;
  const qId = toFirestoreDocId(questionId);
  const q = cloudQuestionsMap.get(qId) || cloudQuestionsMap.get(questionId);
  if (!q) return null;
  const attempts = Array.from(cloudAttemptsMap.values())
    .filter((a) => a.questionId === q.id)
    .sort((a, b) => b.createdAtIso.localeCompare(a.createdAtIso));
  return { question: q, attempts };
}

export function getCloudStats(): StatsResponse | null {
  if (!isCloudSignedIn()) return null;
  const questions = Array.from(cloudQuestionsMap.values());
  const nonEmptySessionIds = new Set(questions.map((q) => q.sessionId));
  const sessions = Array.from(cloudSessionsMap.values()).filter((s) =>
    nonEmptySessionIds.has(s.id),
  );
  const attempts = Array.from(cloudAttemptsMap.values()).sort((a, b) =>
    a.createdAtIso.localeCompare(b.createdAtIso),
  );

  const qMap = new Map(questions.map((q) => [q.id, q]));
  const sMap = new Map(sessions.map((s) => [s.id, s]));

  const scoredAttempts = attempts.filter(
    (a): a is CloudQuizAttemptDoc & { score: number } =>
      a.status === 'answered' && a.score != null,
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
    .filter((a) => now - new Date(a.createdAtIso).getTime() <= weekMs)
    .map((a) => a.score);
  const priorScores = scoredAttempts
    .filter((a) => {
      const age = now - new Date(a.createdAtIso).getTime();
      return age > weekMs && age <= 2 * weekMs;
    })
    .map((a) => a.score);

  const recentAvg = recentScores.length
    ? recentScores.reduce((acc, n) => acc + n, 0) / recentScores.length
    : null;
  const priorAvg = priorScores.length
    ? priorScores.reduce((acc, n) => acc + n, 0) / priorScores.length
    : null;

  const activeDays = new Set(attempts.map((a) => a.createdAtIso.slice(0, 10)));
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
      at: a.createdAtIso,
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

  const activityCounts = new Map<string, number>();
  for (const a of attempts) {
    const dk = a.createdAtIso.slice(0, 10);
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

export async function clearCloudQuizHistory(): Promise<void> {
  const uid = currentUser?.uid;
  if (!uid) return;
  const attIds = Array.from(cloudAttemptsMap.keys());
  const qIds = Array.from(cloudQuestionsMap.keys());
  const sIds = Array.from(cloudSessionsMap.keys());

  cloudAttemptsMap.clear();
  cloudQuestionsMap.clear();
  cloudSessionsMap.clear();
  for (const fn of historyListeners) fn();

  const deleteIds = async (subcol: string, ids: string[]) => {
    for (let i = 0; i < ids.length; i += 350) {
      const batch = writeBatch(db);
      for (const id of ids.slice(i, i + 350)) {
        batch.delete(doc(db, 'users', uid, subcol, id));
      }
      try {
        await batch.commit();
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `users/${uid}/${subcol}`);
      }
    }
  };

  await deleteIds('quizAttempts', attIds);
  await deleteIds('quizQuestions', qIds);
  await deleteIds('quizSessions', sIds);
}
