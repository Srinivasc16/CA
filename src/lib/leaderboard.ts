import { PAPERS, normalizeDifficulty } from '../data/papers.ts';
import type { DifficultyId, HistorySession } from '../types.ts';
import {
  clearCloudLeaderboard,
  getAuthSnapshot,
  getCloudLeaderboard,
  isCloudSignedIn,
  subscribeAuth,
  subscribeCloudLeaderboard,
  updateCloudPlayerName,
  upsertCloudLeaderboardEntry,
} from './cloudSync.ts';

const BOARD_KEY = 'ipe-local-leaderboard-v1';
const PLAYER_KEY = 'ipe-player-name';
const BOARD_CLEARED_AT_KEY = 'ipe-local-leaderboard-cleared-at';

export interface LeaderboardEntry {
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

export interface RecordOutcome {
  entries: LeaderboardEntry[];
  entry: LeaderboardEntry;
  isModuleRecord: boolean;
  previousBest: number | null;
}

export function getPlayerName(): string {
  if (isCloudSignedIn()) {
    const profName = getAuthSnapshot().profile?.playerName?.trim();
    if (profName) return profName;
  }
  try {
    const saved = localStorage.getItem(PLAYER_KEY)?.trim();
    return saved || 'You';
  } catch {
    return 'You';
  }
}

export function setPlayerName(name: string): string {
  const cleaned = name.trim().slice(0, 24) || 'You';
  try {
    localStorage.setItem(PLAYER_KEY, cleaned);
  } catch {
    // ignore storage errors
  }
  if (isCloudSignedIn()) {
    updateCloudPlayerName(cleaned).catch(() => {});
  }
  return cleaned;
}

function sortEntries(entries: LeaderboardEntry[]): LeaderboardEntry[] {
  return [...entries].sort((a, b) => {
    if (b.avgScore !== a.avgScore) return b.avgScore - a.avgScore;
    if (b.answeredCount !== a.answeredCount) return b.answeredCount - a.answeredCount;
    return new Date(b.achievedAt).getTime() - new Date(a.achievedAt).getTime();
  });
}

function pruneEntries(entries: LeaderboardEntry[]): LeaderboardEntry[] {
  const sorted = sortEntries(entries);
  const kept = new Map<string, LeaderboardEntry>();

  for (const p of PAPERS) {
    const topForPaper = sorted.filter((e) => e.paper === p.id).slice(0, 5);
    for (const e of topForPaper) {
      kept.set(e.id, e);
    }
  }

  for (const e of sorted) {
    if (kept.size >= 120) break;
    if (!kept.has(e.id)) kept.set(e.id, e);
  }

  return sortEntries(Array.from(kept.values()));
}

function saveLocalEntries(entries: LeaderboardEntry[]): LeaderboardEntry[] {
  const pruned = pruneEntries(entries);
  try {
    localStorage.setItem(BOARD_KEY, JSON.stringify(pruned));
  } catch {
    // ignore storage quota errors
  }
  return pruned;
}

function getLocalLeaderboard(): LeaderboardEntry[] {
  try {
    const raw = localStorage.getItem(BOARD_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const valid = parsed.filter(
      (e): e is LeaderboardEntry =>
        Boolean(e) &&
        typeof e.id === 'string' &&
        typeof e.paper === 'string' &&
        typeof e.avgScore === 'number' &&
        !Number.isNaN(e.avgScore),
    );
    return sortEntries(valid);
  } catch {
    return [];
  }
}

export function getLeaderboard(): LeaderboardEntry[] {
  if (isCloudSignedIn()) {
    return getCloudLeaderboard() || [];
  }
  return getLocalLeaderboard();
}

export function subscribeLeaderboard(listener: (entries: LeaderboardEntry[]) => void): () => void {
  const unsubCloud = subscribeCloudLeaderboard(() => listener(getLeaderboard()));
  const unsubAuth = subscribeAuth(() => listener(getLeaderboard()));
  return () => {
    unsubCloud();
    unsubAuth();
  };
}

export function recordLeaderboardScore(input: {
  sessionKey?: string;
  player?: string;
  paper: string;
  difficulty: DifficultyId;
  avgScore: number;
  bestQuestionScore: number | null;
  answeredCount: number;
  totalQuestions: number;
  achievedAt?: string;
}): RecordOutcome {
  const existing = getLeaderboard();

  if (input.sessionKey) {
    const dup = existing.find((e) => e.sessionKey === input.sessionKey);
    if (dup) {
      const others = existing.filter((e) => e.paper === input.paper && e.id !== dup.id);
      const prevBest = others.length ? Math.max(...others.map((e) => e.avgScore)) : null;
      return {
        entries: existing,
        entry: dup,
        isModuleRecord: prevBest == null || dup.avgScore > prevBest,
        previousBest: prevBest,
      };
    }
  }

  const moduleEntries = existing.filter((e) => e.paper === input.paper);
  const previousBest = moduleEntries.length
    ? Math.max(...moduleEntries.map((e) => e.avgScore))
    : null;

  const roundedAvg = Math.round(input.avgScore * 10) / 10;
  const entry: LeaderboardEntry = {
    id:
      typeof crypto !== 'undefined' && crypto.randomUUID
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    sessionKey: input.sessionKey,
    player: (input.player || getPlayerName()).trim().slice(0, 24) || 'You',
    paper: input.paper,
    difficulty: normalizeDifficulty(input.difficulty),
    avgScore: roundedAvg,
    bestQuestionScore: input.bestQuestionScore,
    answeredCount: input.answeredCount,
    totalQuestions: input.totalQuestions,
    achievedAt: input.achievedAt || new Date().toISOString(),
  };

  let entries: LeaderboardEntry[];
  if (isCloudSignedIn()) {
    upsertCloudLeaderboardEntry(entry).catch(() => {});
    entries = getLeaderboard();
  } else {
    entries = saveLocalEntries([entry, ...existing]);
  }
  const isModuleRecord = previousBest == null || roundedAvg > previousBest;

  return {
    entries,
    entry,
    isModuleRecord,
    previousBest,
  };
}

export function syncHistorySessions(sessions: HistorySession[]): LeaderboardEntry[] {
  const existing = getLeaderboard();
  const seenKeys = new Set(existing.map((e) => e.sessionKey).filter(Boolean));
  let clearedAtMs = 0;
  if (!isCloudSignedIn()) {
    try {
      const rawCleared = localStorage.getItem(BOARD_CLEARED_AT_KEY);
      if (rawCleared) clearedAtMs = new Date(rawCleared).getTime() || 0;
    } catch {
      // ignore storage errors
    }
  }

  const player = getPlayerName();
  const additions: LeaderboardEntry[] = [];

  for (const s of sessions) {
    const key = `history:${s.id}`;
    if (seenKeys.has(key) || s.avgScore == null) continue;
    if (clearedAtMs && new Date(s.createdAt).getTime() <= clearedAtMs) continue;
    const scored = s.questions.filter((q) => q.latest?.score != null);
    if (!scored.length) continue;

    const bestQ = Math.max(...scored.map((q) => q.latest!.score!));
    additions.push({
      id: `hist-${s.id}`,
      sessionKey: key,
      player,
      paper: s.paper,
      difficulty: normalizeDifficulty(s.difficulty),
      avgScore: Math.round(s.avgScore * 10) / 10,
      bestQuestionScore: bestQ,
      answeredCount: scored.length,
      totalQuestions: s.questions.length,
      achievedAt: s.createdAt,
    });
    seenKeys.add(key);
  }

  if (!additions.length) return existing;
  if (isCloudSignedIn()) {
    for (const add of additions) {
      upsertCloudLeaderboardEntry(add).catch(() => {});
    }
    return getLeaderboard();
  }
  return saveLocalEntries([...existing, ...additions]);
}

export function getModuleBoard(
  entries: LeaderboardEntry[],
  paper: string,
  limit = 6,
): LeaderboardEntry[] {
  return sortEntries(entries.filter((e) => e.paper === paper)).slice(0, limit);
}

export interface ModuleHighScoreRow {
  paperId: string;
  short: string;
  name: string;
  best: LeaderboardEntry | null;
  runs: number;
}

export function getAllModuleHighScores(entries: LeaderboardEntry[]): ModuleHighScoreRow[] {
  const rows: ModuleHighScoreRow[] = PAPERS.map((p) => {
    const moduleRuns = sortEntries(entries.filter((e) => e.paper === p.id));
    return {
      paperId: p.id,
      short: p.short,
      name: p.name,
      best: moduleRuns[0] || null,
      runs: moduleRuns.length,
    };
  });

  return rows.sort((a, b) => {
    if (a.best && !b.best) return -1;
    if (!a.best && b.best) return 1;
    if (a.best && b.best && b.best.avgScore !== a.best.avgScore) {
      return b.best.avgScore - a.best.avgScore;
    }
    return 0;
  });
}

export function clearLeaderboard(): LeaderboardEntry[] {
  if (isCloudSignedIn()) {
    clearCloudLeaderboard().catch(() => {});
    return [];
  }
  try {
    localStorage.removeItem(BOARD_KEY);
    localStorage.setItem(BOARD_CLEARED_AT_KEY, new Date().toISOString());
  } catch {
    // ignore storage errors
  }
  return [];
}
