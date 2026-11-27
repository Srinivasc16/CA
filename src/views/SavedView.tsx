import { Bookmark, ExternalLink, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { FLASHCARDS } from '../data/flashcards.ts';
import { PAPERS, paperById } from '../data/papers.ts';
import { BS_ITEM_KEY, timeAgo } from '../lib/api.ts';
import { getFlashcardMastery, subscribeFlashcardMastery, type MasteryMap } from '../lib/mastery.ts';
import {
  clearSavedItems,
  getSavedItems,
  hydrateSavedItems,
  removeSavedItem,
  subscribeSavedItems,
  type SavedFlashcardSetItem,
  type SavedItem,
} from '../lib/savedItems.ts';

function getFlashcardSetProgress(
  item: SavedFlashcardSetItem,
  masteredMap: MasteryMap,
): { total: number; mastered: number } {
  const allowedPapers =
    item.paper === 'all'
      ? new Set(
          PAPERS.filter((p) => !item.group || item.group === 'all' || p.group === item.group).map(
            (p) => p.id,
          ),
        )
      : null;

  const cards = FLASHCARDS.filter((c) => {
    if (allowedPapers) {
      return allowedPapers.has(c.paper);
    }
    return (
      c.paper === item.paper &&
      (item.chapterNumber === 'all' ||
        item.chapterNumber == null ||
        c.chapterNumber === item.chapterNumber)
    );
  });
  const mastered = cards.filter((c) => masteredMap[c.id] === 'mastered').length;
  return { total: cards.length, mastered };
}

export function SavedView() {
  const [items, setItems] = useState<SavedItem[]>(() => getSavedItems());
  const [mastery, setMastery] = useState<MasteryMap>(() => getFlashcardMastery());
  const [filter, setFilter] = useState<'all' | 'backstory' | 'flashcard-set'>('all');
  const [confirmClear, setConfirmClear] = useState(false);

  useEffect(() => {
    const unsubSaved = subscribeSavedItems(setItems);
    const unsubMastery = subscribeFlashcardMastery(setMastery);
    hydrateSavedItems().then(setItems).catch(() => {});
    return () => {
      unsubSaved();
      unsubMastery();
    };
  }, []);

  const backstoryCount = items.filter((i) => i.kind === 'backstory').length;
  const flashcardCount = items.filter((i) => i.kind === 'flashcard-set').length;
  const filtered = items.filter((i) => filter === 'all' || i.kind === filter);

  return (
    <section className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] text-accent-text mb-2">
            <span className="h-px w-5 bg-accent" aria-hidden="true" />
            <span>Reading &amp; study queue</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-ink [text-wrap:balance]">
            Saved items
          </h1>
          <p className="mt-2.5 text-[15px] leading-relaxed text-ink-2">
            Bookmarked Backstory dossiers and chapterwise Flashcard sets ready for quick revision
            before exams and interviews.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <a
            href="#/backstory"
            className="px-4 py-2 rounded-xl border border-line-strong bg-surface text-xs font-medium text-ink hover:bg-subtle transition-colors whitespace-nowrap"
          >
            Browse Backstory
          </a>
          <a
            href="#/flashcards"
            className="px-4 py-2 rounded-xl bg-accent text-white text-xs font-semibold hover:bg-accent-hover transition-colors whitespace-nowrap"
          >
            Study Flashcards →
          </a>
        </div>
      </div>

      {/* Filter & Clear Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-xl border border-line bg-subtle/70 p-0.5 w-full sm:w-auto">
          {(
            [
              ['all', `All (${items.length})`],
              ['backstory', `Backstories (${backstoryCount})`],
              ['flashcard-set', `Sets (${flashcardCount})`],
            ] as const
          ).map(([val, label]) => (
            <button
              key={val}
              type="button"
              aria-pressed={filter === val}
              onClick={() => setFilter(val)}
              className={`flex-1 sm:flex-none px-3.5 py-2 rounded-lg text-xs font-medium transition-colors text-center truncate cursor-pointer ${
                filter === val ? 'bg-surface text-ink shadow-xs' : 'text-ink-2 hover:text-ink'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {items.length > 0 &&
          (confirmClear ? (
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-negative">Remove all saved items?</span>
              <button
                type="button"
                onClick={() => {
                  setItems(clearSavedItems());
                  setConfirmClear(false);
                }}
                className="px-2.5 py-1 rounded-lg bg-negative text-white text-xs font-semibold hover:opacity-90 cursor-pointer"
              >
                Confirm
              </button>
              <button
                type="button"
                onClick={() => setConfirmClear(false)}
                className="px-2.5 py-1 rounded-lg border border-line text-xs font-medium text-ink-2 hover:text-ink cursor-pointer"
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmClear(true)}
              className="text-xs font-medium text-muted hover:text-negative transition-colors cursor-pointer"
            >
              Clear saved items
            </button>
          ))}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-line bg-surface surface-card p-8 sm:p-12 text-center space-y-3">
          <div className="w-10 h-10 rounded-xl border border-line bg-subtle flex items-center justify-center mx-auto text-accent-text">
            <Bookmark size={18} />
          </div>
          <h2 className="font-serif text-2xl font-bold text-ink">
            {items.length === 0 ? 'Nothing bookmarked yet' : 'No saved items in this filter'}
          </h2>
          <p className="text-sm text-ink-2 max-w-md mx-auto">
            {items.length === 0
              ? 'Tap Save on any Backstory explainer or Landmark storyline, or bookmark a deck in Flashcards to build your quick-review list.'
              : 'Switch tabs above to view your other saved backstories or flashcard sets.'}
          </p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((item) => {
            if (item.kind === 'backstory') {
              const paperInfo = item.paper ? paperById(item.paper) : undefined;
              return (
                <article
                  key={item.id}
                  className="rounded-2xl border border-line bg-surface surface-card p-5 sm:p-6 flex flex-col gap-3 hover:border-line-strong transition-colors"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1 min-w-0">
                      <p className="font-mono text-[11px] text-accent-text">{item.eyebrow}</p>
                      <h2 className="font-serif text-xl font-bold text-ink leading-snug">
                        {item.title}
                      </h2>
                    </div>

                    <button
                      type="button"
                      aria-label={`Remove saved item: ${item.title}`}
                      onClick={() => setItems(removeSavedItem(item.id))}
                      className="p-2 rounded-lg text-muted hover:text-negative hover:bg-negative-soft transition-colors shrink-0 cursor-pointer"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>

                  {item.meta && (
                    <p className="font-mono text-xs text-muted">
                      {item.meta}
                      {paperInfo ? ` · ${paperInfo.short}` : ''}
                    </p>
                  )}

                  {item.summary && (
                    <p className="text-sm leading-relaxed text-ink-2 line-clamp-3">
                      {item.summary}
                    </p>
                  )}

                  <div className="mt-auto pt-3 flex flex-wrap items-center justify-between gap-2 border-t border-line">
                    <span className="font-mono text-[11px] text-muted">
                      Saved {timeAgo(item.savedAt)}
                    </span>

                    <div className="flex flex-wrap items-center gap-2">
                      {item.externalLink && (
                        <a
                          href={item.externalLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-line text-xs font-medium text-ink-2 hover:border-line-strong hover:text-ink transition-colors"
                        >
                          <span>Original</span>
                          <ExternalLink size={12} />
                        </a>
                      )}
                      <a
                        href={item.href}
                        onClick={() => {
                          if (item.newsItem) {
                            try {
                              sessionStorage.setItem(BS_ITEM_KEY, JSON.stringify(item.newsItem));
                            } catch {
                              // ignore storage errors
                            }
                          }
                        }}
                        className="px-3.5 py-1.5 rounded-lg bg-accent text-white text-xs font-semibold hover:bg-accent-hover transition-colors"
                      >
                        Open backstory →
                      </a>
                    </div>
                  </div>
                </article>
              );
            }

            const progress = getFlashcardSetProgress(item, mastery);
            const paperInfo = item.paper === 'all' ? undefined : paperById(item.paper);
            const setBadge =
              item.paper === 'all'
                ? item.group === 'ca'
                  ? 'CA Final'
                  : item.group === 'pro'
                    ? 'Professional'
                    : 'All subjects'
                : paperInfo?.short || item.paper.toUpperCase();
            return (
              <article
                key={item.id}
                className="rounded-2xl border border-line bg-surface surface-card p-5 sm:p-6 flex flex-col gap-3 hover:border-line-strong transition-colors"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1 min-w-0">
                    <p className="font-mono text-[11px] text-accent-text">
                      Flashcard set · {setBadge}
                    </p>
                    <h2 className="font-serif text-xl font-bold text-ink leading-snug">
                      {item.title}
                    </h2>
                  </div>

                  <button
                    type="button"
                    aria-label={`Remove saved set: ${item.title}`}
                    onClick={() => setItems(removeSavedItem(item.id))}
                    className="p-2 rounded-lg text-muted hover:text-negative hover:bg-negative-soft transition-colors shrink-0 cursor-pointer"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>

                <p className="text-sm text-ink-2">
                  {item.subtitle} ·{' '}
                  <span className="font-mono text-xs text-positive tabular-nums">
                    {progress.mastered}/{progress.total} mastered
                  </span>
                </p>

                <div className="mt-auto pt-3 flex flex-wrap items-center justify-between gap-2 border-t border-line">
                  <span className="font-mono text-[11px] text-muted">
                    Saved {timeAgo(item.savedAt)}
                  </span>

                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={item.paper === 'all' ? '#/quiz' : `#/quiz?paper=${item.paper}`}
                      className="px-3 py-1.5 rounded-lg border border-line text-xs font-medium text-ink-2 hover:border-line-strong hover:text-ink transition-colors"
                    >
                      {paperInfo ? `Quiz ${paperInfo.short}` : 'Open Quiz'}
                    </a>
                    <a
                      href={item.href}
                      className="px-3.5 py-1.5 rounded-lg bg-accent text-white text-xs font-semibold hover:bg-accent-hover transition-colors"
                    >
                      Study set →
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
