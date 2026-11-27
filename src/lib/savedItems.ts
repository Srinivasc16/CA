import type { NewsItem, SavedBackstoryItem, SavedFlashcardSetItem, SavedItem } from '../types.ts';
import { apiJson } from './api.ts';
import {
  clearCloudSavedItems,
  deleteCloudSavedItem,
  getCloudSavedItems,
  isCloudSignedIn,
  subscribeCloudSavedItems,
  upsertCloudSavedItem,
} from './cloudSync.ts';

export type { SavedBackstoryItem, SavedFlashcardSetItem, SavedItem };

const SAVED_ITEMS_KEY = 'ipe-saved-items-v1';
const SAVED_CHANGED_EVENT = 'ipe-saved-changed';

let memoryCache: SavedItem[] | null = null;
let hydratePromise: Promise<SavedItem[]> | null = null;

function isValidItem(item: unknown): item is SavedItem {
  if (!item || typeof item !== 'object') return false;
  const x = item as Partial<SavedItem>;
  return (
    typeof x.id === 'string' &&
    x.id.length > 0 &&
    (x.kind === 'backstory' || x.kind === 'flashcard-set') &&
    typeof x.title === 'string' &&
    typeof x.href === 'string'
  );
}

function readLocalStorage(): SavedItem[] {
  try {
    const raw = localStorage.getItem(SAVED_ITEMS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isValidItem);
  } catch {
    return [];
  }
}

function notifyChanged() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(SAVED_CHANGED_EVENT));
  }
}

function persistLocal(items: SavedItem[]): SavedItem[] {
  memoryCache = items;
  try {
    localStorage.setItem(SAVED_ITEMS_KEY, JSON.stringify(items));
  } catch {
    // ignore storage quota / iframe restrictions
  }
  notifyChanged();
  return items;
}

export function getSavedItems(): SavedItem[] {
  if (isCloudSignedIn()) {
    const cloud = getCloudSavedItems();
    if (cloud) return cloud;
  }
  if (memoryCache !== null) return memoryCache;
  const local = readLocalStorage();
  memoryCache = local;
  return local;
}

export function subscribeSavedItems(listener: (items: SavedItem[]) => void): () => void {
  const onChange = () => {
    if (!isCloudSignedIn()) {
      memoryCache = readLocalStorage();
    }
    listener(getSavedItems());
  };
  const onStorage = (e: StorageEvent) => {
    if (e.key === null || e.key === SAVED_ITEMS_KEY) {
      memoryCache = readLocalStorage();
      listener(getSavedItems());
    }
  };
  window.addEventListener(SAVED_CHANGED_EVENT, onChange);
  window.addEventListener('storage', onStorage);
  const unsubCloud = subscribeCloudSavedItems(() => {
    listener(getSavedItems());
  });
  return () => {
    window.removeEventListener(SAVED_CHANGED_EVENT, onChange);
    window.removeEventListener('storage', onStorage);
    unsubCloud();
  };
}

export function hydrateSavedItems(force = false): Promise<SavedItem[]> {
  if (isCloudSignedIn()) {
    return Promise.resolve(getSavedItems());
  }
  if (hydratePromise && !force) return hydratePromise;
  const local = getSavedItems();
  const p = apiJson<{ items: SavedItem[] }>('/api/saved/sync', {
    method: 'POST',
    body: JSON.stringify({ items: local }),
  })
    .then((res) => {
      if (isCloudSignedIn()) return getSavedItems();
      if (Array.isArray(res.items)) {
        return persistLocal(res.items.filter(isValidItem));
      }
      return getSavedItems();
    })
    .catch(() => getSavedItems())
    .finally(() => {
      if (hydratePromise === p) hydratePromise = null;
    });
  hydratePromise = p;
  return p;
}

export function isItemSaved(id: string): boolean {
  return getSavedItems().some((item) => item.id === id);
}

export function makeNewsSaveId(item: Pick<NewsItem, 'title' | 'link'>): string {
  const raw = (item.link || item.title || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 64);
  return `backstory:news:${raw || 'story'}`;
}

export function toggleSavedItem(
  item: Omit<SavedBackstoryItem, 'savedAt'> | Omit<SavedFlashcardSetItem, 'savedAt'>,
): { saved: boolean; items: SavedItem[] } {
  const existing = getSavedItems();
  const exists = existing.some((x) => x.id === item.id);
  const fullItem: SavedItem = {
    ...item,
    savedAt: new Date().toISOString(),
  } as SavedItem;

  if (isCloudSignedIn()) {
    if (exists) {
      deleteCloudSavedItem(item.id).catch(() => {});
    } else {
      upsertCloudSavedItem(fullItem).catch(() => {});
    }
    return { saved: !exists, items: getSavedItems() };
  }

  const next = exists
    ? existing.filter((x) => x.id !== item.id)
    : [fullItem, ...existing].slice(0, 100);

  persistLocal(next);

  apiJson<{ saved: boolean; items: SavedItem[] }>('/api/saved/toggle', {
    method: 'POST',
    body: JSON.stringify(fullItem),
  })
    .then((res) => {
      if (!isCloudSignedIn() && Array.isArray(res.items)) {
        persistLocal(res.items.filter(isValidItem));
      }
    })
    .catch(() => {});

  return { saved: !exists, items: next };
}

export function removeSavedItem(id: string): SavedItem[] {
  if (isCloudSignedIn()) {
    deleteCloudSavedItem(id).catch(() => {});
    return getSavedItems();
  }

  const next = getSavedItems().filter((x) => x.id !== id);
  persistLocal(next);

  apiJson<{ items: SavedItem[] }>(`/api/saved/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  })
    .then((res) => {
      if (!isCloudSignedIn() && Array.isArray(res.items)) {
        persistLocal(res.items.filter(isValidItem));
      }
    })
    .catch(() => {});

  return next;
}

export function clearSavedItems(): SavedItem[] {
  if (isCloudSignedIn()) {
    clearCloudSavedItems().catch(() => {});
    return [];
  }

  memoryCache = [];
  try {
    localStorage.removeItem(SAVED_ITEMS_KEY);
  } catch {
    // ignore storage errors
  }
  notifyChanged();

  apiJson<{ items: SavedItem[] }>('/api/saved', { method: 'DELETE' }).catch(() => {});
  return [];
}
