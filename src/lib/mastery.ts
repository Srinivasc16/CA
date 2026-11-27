import {
  clearCloudFlashcardMastery,
  getCloudFlashcardMastery,
  isCloudSignedIn,
  setCloudFlashcardStatus,
  subscribeCloudFlashcardMastery,
  type MasteryStatus,
} from './cloudSync.ts';

export type { MasteryStatus };
export type MasteryMap = Record<string, MasteryStatus>;

const MASTERY_STORAGE_KEY = 'ipe-flashcard-mastery-v1';
const MASTERY_CHANGED_EVENT = 'ipe-mastery-changed';

function readLocalMastery(): MasteryMap {
  try {
    const raw = localStorage.getItem(MASTERY_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as MasteryMap) : {};
  } catch {
    return {};
  }
}

function saveLocalMastery(map: MasteryMap): void {
  try {
    localStorage.setItem(MASTERY_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // ignore storage quota errors
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(MASTERY_CHANGED_EVENT));
  }
}

export function getFlashcardMastery(): MasteryMap {
  if (isCloudSignedIn()) {
    return getCloudFlashcardMastery() || {};
  }
  return readLocalMastery();
}

export function toggleFlashcardMastery(cardId: string, status: MasteryStatus): MasteryMap {
  const current = getFlashcardMastery();
  const nextStatus: MasteryStatus | null = current[cardId] === status ? null : status;
  const next: MasteryMap = { ...current };
  if (nextStatus === null) {
    delete next[cardId];
  } else {
    next[cardId] = nextStatus;
  }

  if (isCloudSignedIn()) {
    setCloudFlashcardStatus(cardId, nextStatus).catch(() => {});
  } else {
    saveLocalMastery(next);
  }
  return next;
}

export function resetAllFlashcardMastery(): MasteryMap {
  if (isCloudSignedIn()) {
    clearCloudFlashcardMastery().catch(() => {});
  } else {
    saveLocalMastery({});
  }
  return {};
}

export function subscribeFlashcardMastery(listener: (map: MasteryMap) => void): () => void {
  const onLocal = () => listener(getFlashcardMastery());
  const onStorage = (e: StorageEvent) => {
    if (e.key === null || e.key === MASTERY_STORAGE_KEY) {
      listener(getFlashcardMastery());
    }
  };
  window.addEventListener(MASTERY_CHANGED_EVENT, onLocal);
  window.addEventListener('storage', onStorage);
  const unsubCloud = subscribeCloudFlashcardMastery(() => listener(getFlashcardMastery()));
  return () => {
    window.removeEventListener(MASTERY_CHANGED_EVENT, onLocal);
    window.removeEventListener('storage', onStorage);
    unsubCloud();
  };
}
