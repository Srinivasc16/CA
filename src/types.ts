export type PaperGroup = 'ca' | 'pro';

export interface PaperInfo {
  id: string;
  short: string;
  name: string;
  group: PaperGroup;
  description: string;
}

export type DifficultyId = 'beginner' | 'intermediate' | 'advanced';
export type LegacyDifficultyId = DifficultyId | 'foundation' | 'exam';
export type QuizCaseMix = 'mixed' | 'live' | 'past';

export interface DifficultyOption {
  id: DifficultyId;
  label: string;
  focusTag: string;
  summary: string;
}

export interface QuizTopicSpec {
  id: string;
  paper: string;
  difficulty: DifficultyId;
  chapterRef: string;
  topic: string;
  questionStyle: string;
  complexityScope: string;
}

export interface DeskInfo {
  id: string;
  label: string;
  cats: string[] | null;
}

export type MarketSentiment = 'bullish' | 'bearish' | 'neutral';

export interface NewsItem {
  title: string;
  link: string;
  summary: string;
  source: string;
  category: string;
  publishedAt: string | null;
  firstSeenAt?: string;
  archivedAt?: string;
  cityTag?: string;
  sentiment?: MarketSentiment;
}

export interface NewsResponse {
  fetchedAt: string;
  city: string;
  todayDate?: string;
  timeZone?: string;
  sources: string[];
  categories: string[];
  items: NewsItem[];
  priorityItems?: NewsItem[];
  archiveItems?: NewsItem[];
  liveCount?: number;
  archiveCount?: number;
}

export interface DailyInsight {
  id: string;
  paper: string;
  paperShort: string;
  source: string;
  publishedAt: string | null;
  headline: string;
  implication: string;
  sourceTitle: string;
  sourceLink: string;
  category: string;
  focus: string[];
  generatedAt: string;
  newsItem: NewsItem;
}

export interface TimelineEntry {
  when: string;
  title?: string;
  text?: string;
  event?: string;
}

export interface PlayerEntry {
  name: string;
  role: string;
}

export interface GlossaryEntry {
  term: string;
  meaning?: string;
  definition?: string;
}

export interface Storyline {
  id: string;
  kind: string;
  title: string;
  span: string;
  tagline: string;
  oneLine: string;
  match: string[];
  chapters: TimelineEntry[];
  players: PlayerEntry[];
  glossary: GlossaryEntry[];
  whyItMatters: string;
  concepts: string[];
  paper: string;
  question: string;
  solution?: string;
}

export interface BackstoryContent {
  headline: string;
  storyInOneLine: string;
  background: string;
  timeline: Array<{ when: string; event: string }>;
  keyPlayers: PlayerEntry[];
  glossary: Array<{ term: string; meaning: string }>;
  latestTwist: string;
  whyItMatters: string;
  whatToWatch: string[];
  quizAngle: {
    paper: string;
    concepts: string[];
    question: string;
    solution?: string;
  };
}

export interface BackstoryRecord {
  key: string;
  item: NewsItem;
  story: BackstoryContent;
  at: string;
}

export interface RecentBackstoryItem {
  key: string;
  title: string;
  source: string;
  category: string;
  at: string;
}

export interface QuizQuestion {
  id: string;
  paper: string;
  paperName?: string;
  difficulty?: DifficultyId;
  questionStyle?: string;
  chapterRef?: string;
  topic: string;
  caseType: 'live' | 'past';
  caseTitle: string;
  caseSource?: string;
  scenario: string;
  conceptual: string;
  practical: string;
}

export interface AttemptRecord {
  id: string;
  status: 'answered' | 'skipped';
  answer: string;
  feedback: string;
  score: number | null;
  createdAt: string;
}

export interface HistoryQuestionItem extends QuizQuestion {
  latest: AttemptRecord | null;
  attempts: number;
  bestScore: number | null;
}

export interface HistorySession {
  id: string;
  paper: string;
  paperName: string;
  difficulty: DifficultyId;
  createdAt: string;
  avgScore: number | null;
  questions: HistoryQuestionItem[];
}

export interface StatsResponse {
  totals: {
    sessions: number;
    questions: number;
    answered: number;
    skipped: number;
    avg: number | null;
    best: number | null;
    recentAvg: number | null;
    priorAvg: number | null;
    streak: number;
  };
  trend: Array<{
    questionId: string;
    paper: string;
    topic: string;
    score: number;
    at: string;
  }>;
  byPaper: Array<{
    paper: string;
    name: string;
    group: PaperGroup;
    attempts: number;
    avg: number | null;
  }>;
  weakTopics: Array<{ key: string; attempts: number; avg: number }>;
  strongTopics: Array<{ key: string; attempts: number; avg: number }>;
  byCaseType: Array<{ key: 'live' | 'past'; attempts: number; avg: number }>;
  byDifficulty: Array<{ key: DifficultyId; attempts: number; avg: number }>;
  activity: Array<{ day: string; count: number }>;
}

export type DoubtMode = 'concept' | 'news';

export interface DoubtResolution {
  title: string;
  directAnswer?: string;
  conceptExplainer?: {
    conceptName: string;
    plainExplanation: string;
    simpleExample: string;
  };
  coreIssue: string;
  sections?: Array<{
    heading: string;
    points: string[];
  }>;
  applicableRules: Array<{
    reference: string;
    rule: string;
  }>;
  howToAddress: Array<{
    step: string;
    action: string;
    rationale: string;
  }>;
  structuredAnswerFramework: string;
  pitfallsToAvoid: string[];
  followUpAngle: {
    paper: string;
    question: string;
  };
}

export interface DoubtRecord {
  id: string;
  mode: DoubtMode;
  paper: string;
  chapterName?: string;
  newsTitle?: string;
  newsSource?: string;
  prompt: string;
  resolution: DoubtResolution;
  createdAt: string;
}

export interface SavedBackstoryItem {
  id: string;
  kind: 'backstory';
  subKind: 'live' | 'saga';
  title: string;
  eyebrow: string;
  meta: string;
  summary: string;
  href: string;
  externalLink?: string;
  paper?: string;
  newsItem?: NewsItem;
  savedAt: string;
}

export interface SavedFlashcardSetItem {
  id: string;
  kind: 'flashcard-set';
  paper: string;
  group?: 'all' | 'ca' | 'pro';
  chapterNumber: number | 'all';
  title: string;
  subtitle: string;
  href: string;
  savedAt: string;
}

export type SavedItem = SavedBackstoryItem | SavedFlashcardSetItem;

