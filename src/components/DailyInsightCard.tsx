import { Check, ExternalLink, RefreshCw, SlidersHorizontal, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { PAPERS, paperById } from '../data/papers.ts';
import { BS_ITEM_KEY, DOUBT_ITEM_KEY, apiJson, timeAgo } from '../lib/api.ts';
import type { DailyInsight } from '../types.ts';

const FOCUS_STORAGE_KEY = 'cxa-daily-insight-focus-v1';
const DEFAULT_FOCUS = ['ib', 'hf', 'fr', 'afm'];

function loadSavedFocus(): string[] {
  try {
    const raw = localStorage.getItem(FOCUS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        const valid = parsed.filter((id): id is string => typeof id === 'string' && Boolean(paperById(id)));
        if (valid.length > 0) return valid;
      }
    }
  } catch {
    // ignore storage errors
  }
  return DEFAULT_FOCUS;
}

function saveFocus(focus: string[]): void {
  try {
    localStorage.setItem(FOCUS_STORAGE_KEY, JSON.stringify(focus));
  } catch {
    // ignore storage errors
  }
}

export function DailyInsightCard() {
  const [focus, setFocus] = useState<string[]>(() => loadSavedFocus());
  const [draftFocus, setDraftFocus] = useState<string[]>(() => loadSavedFocus());
  const [pickerOpen, setPickerOpen] = useState(false);

  const [insight, setInsight] = useState<DailyInsight | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const seenTitlesRef = useRef<string[]>([]);
  const abortRef = useRef<AbortController | null>(null);

  async function fetchInsight(targetFocus: string[], isRefresh = false) {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }
    setError(null);

    try {
      const tz = (() => {
        try {
          return Intl.DateTimeFormat().resolvedOptions().timeZone;
        } catch {
          return undefined;
        }
      })();

      const exclude = isRefresh ? seenTitlesRef.current.slice(-8) : [];
      const data = await apiJson<DailyInsight>('/api/daily-insight', {
        method: 'POST',
        body: JSON.stringify({
          focus: targetFocus,
          refresh: isRefresh,
          exclude,
          tz,
        }),
        signal: controller.signal,
      });

      if (controller.signal.aborted) return;
      setInsight(data);
      if (data.sourceTitle) {
        seenTitlesRef.current = [
          ...seenTitlesRef.current.filter((t) => t !== data.sourceTitle),
          data.sourceTitle,
        ].slice(-10);
      }
    } catch {
      if (controller.signal.aborted) return;
      setError('Could not load today’s market takeaway right now. Tap Refresh to try again.');
    } finally {
      if (!controller.signal.aborted) {
        setLoading(false);
        setRefreshing(false);
      }
    }
  }

  useEffect(() => {
    fetchInsight(focus, false);
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  function toggleDraftPaper(id: string) {
    setDraftFocus((prev) => {
      if (prev.includes(id)) {
        return prev.length > 1 ? prev.filter((x) => x !== id) : prev;
      }
      return [...prev, id];
    });
  }

  function applyFocusSelection() {
    const next = draftFocus.length > 0 ? draftFocus : DEFAULT_FOCUS;
    setFocus(next);
    saveFocus(next);
    setPickerOpen(false);
    seenTitlesRef.current = [];
    fetchInsight(next, true);
  }

  function openBackstory() {
    if (!insight?.newsItem) return;
    try {
      sessionStorage.setItem(BS_ITEM_KEY, JSON.stringify(insight.newsItem));
    } catch {
      // ignore storage errors
    }
    window.location.hash = '#/backstory?explain=1';
  }

  function openDoubt() {
    if (!insight?.newsItem) return;
    try {
      sessionStorage.setItem(
        DOUBT_ITEM_KEY,
        JSON.stringify({
          mode: 'news',
          paper: insight.paper || 'ibs',
          newsItem: insight.newsItem,
          prompt: `How should a Chartered Accountant / finance practitioner properly address the situation in: "${insight.sourceTitle}"?`,
        }),
      );
    } catch {
      // ignore storage errors
    }
    window.location.hash = '#/doubts?prefill=1';
  }

  const focusSummary = focus
    .map((id) => paperById(id)?.short || id.toUpperCase())
    .slice(0, 4)
    .join(', ');
  const extraCount = Math.max(0, focus.length - 4);

  const relativeTime = insight?.publishedAt ? timeAgo(insight.publishedAt).toUpperCase() : '';

  return (
    <section
      aria-label="Daily Professional Insight"
      className="rounded-2xl border border-line bg-surface surface-card overflow-hidden"
    >
      {/* Dark Architectural Header Band */}
      <div className="bg-[#0f172a] bg-grid-dark text-[#f8fafc] px-5 py-5 sm:px-7 sm:py-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-orange-400 font-medium">
              Daily professional insight
            </p>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-white leading-snug">
              Today’s high-impact market takeaway
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              aria-expanded={pickerOpen}
              onClick={() => {
                setDraftFocus(focus);
                setPickerOpen((v) => !v);
              }}
              className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                pickerOpen
                  ? 'border-orange-400/60 bg-white/15 text-white'
                  : 'border-white/15 bg-white/[0.06] text-slate-200 hover:bg-white/12 hover:text-white'
              }`}
            >
              <SlidersHorizontal size={13} className="shrink-0" />
              <span>
                Focus: {focusSummary}
                {extraCount > 0 ? ` +${extraCount}` : ''}
              </span>
            </button>

            <button
              type="button"
              disabled={loading || refreshing}
              onClick={() => fetchInsight(focus, true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/15 bg-white/[0.06] text-xs font-medium text-slate-200 hover:bg-white/12 hover:text-white transition-colors disabled:opacity-50 cursor-pointer"
            >
              <RefreshCw size={13} className={refreshing || loading ? 'animate-spin' : ''} />
              <span>Refresh</span>
            </button>
          </div>
        </div>

        {/* Inline Focus Area Customizer */}
        {pickerOpen && (
          <div className="pt-4 border-t border-white/10 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs text-slate-300">
                Select subjects &amp; tracks to tailor your daily market takeaway:
              </p>
              <button
                type="button"
                onClick={() => setPickerOpen(false)}
                aria-label="Close focus picker"
                className="p-1 rounded-md text-slate-400 hover:text-white cursor-pointer"
              >
                <X size={14} />
              </button>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {PAPERS.map((p) => {
                const selected = draftFocus.includes(p.id);
                return (
                  <button
                    key={p.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => toggleDraftPaper(p.id)}
                    className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                      selected
                        ? 'border-orange-400/70 bg-accent text-white'
                        : 'border-white/15 bg-white/[0.04] text-slate-300 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {selected && <Check size={11} className="shrink-0" />}
                    <span>{p.short}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setDraftFocus(DEFAULT_FOCUS)}
                className="px-3 py-1.5 rounded-lg text-xs font-medium text-slate-300 hover:text-white cursor-pointer"
              >
                Reset default
              </button>
              <button
                type="button"
                onClick={applyFocusSelection}
                className="px-3.5 py-1.5 rounded-lg bg-accent text-white text-xs font-semibold hover:bg-accent-hover transition-colors cursor-pointer"
              >
                Apply focus
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Insight Content Surface */}
      <div className="p-5 sm:p-7">
        {loading && !insight ? (
          <div className="space-y-3.5 animate-pulse">
            <div className="h-3 w-44 rounded bg-subtle" />
            <div className="h-7 w-11/12 rounded bg-subtle" />
            <div className="h-7 w-4/5 rounded bg-subtle" />
            <div className="h-4 w-full rounded bg-subtle mt-2" />
            <div className="h-4 w-5/6 rounded bg-subtle" />
            <div className="h-9 w-40 rounded-xl bg-subtle mt-4" />
          </div>
        ) : error && !insight ? (
          <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-sm text-ink-2">{error}</p>
            <button
              type="button"
              onClick={() => fetchInsight(focus, true)}
              className="self-start sm:self-auto px-4 py-2 rounded-xl bg-accent text-white text-xs font-semibold hover:bg-accent-hover transition-colors cursor-pointer"
            >
              Try again
            </button>
          </div>
        ) : insight ? (
          <div className={`space-y-4 transition-opacity ${refreshing ? 'opacity-60' : 'opacity-100'}`}>
            {/* Zero-pill inline metadata */}
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs tracking-wide">
              <span className="font-semibold text-accent-text">{insight.paperShort}</span>
              <span aria-hidden="true" className="text-muted">
                ·
              </span>
              <span className="uppercase text-muted">{insight.source}</span>
              {relativeTime && (
                <>
                  <span aria-hidden="true" className="text-muted">
                    ·
                  </span>
                  <span className="text-muted tabular-nums">{relativeTime}</span>
                </>
              )}
            </div>

            {/* Bold Editorial Serif Takeaway */}
            <h3 className="font-serif text-xl sm:text-[26px] font-bold leading-[1.28] tracking-tight text-ink [text-wrap:balance]">
              {insight.headline}
            </h3>

            {/* Practitioner Guidance */}
            <p className="text-[15px] sm:text-base leading-relaxed text-ink-2 max-w-3xl">
              {insight.implication}
            </p>

            {/* Source Attribution */}
            <div className="pt-3 border-t border-line flex flex-col gap-4">
              <p className="text-xs sm:text-[13px] leading-relaxed text-ink-2">
                <strong className="font-semibold text-ink">Source:</strong> {insight.sourceTitle}
              </p>

              <div className="flex flex-wrap items-center gap-2.5">
                {insight.sourceLink ? (
                  <a
                    href={insight.sourceLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-ink-solid text-on-ink text-xs sm:text-sm font-semibold hover:opacity-90 transition-opacity"
                  >
                    <span>Read Full Story</span>
                    <ExternalLink size={14} />
                  </a>
                ) : (
                  <a
                    href="#/news"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-ink-solid text-on-ink text-xs sm:text-sm font-semibold hover:opacity-90 transition-opacity"
                  >
                    <span>Open Newsroom</span>
                  </a>
                )}

                <button
                  type="button"
                  onClick={openBackstory}
                  className="px-3.5 py-2.5 rounded-xl border border-line-strong bg-surface text-xs sm:text-sm font-semibold text-ink hover:bg-subtle transition-colors cursor-pointer"
                >
                  Backstory →
                </button>

                <button
                  type="button"
                  onClick={openDoubt}
                  className="px-3 py-2 text-xs sm:text-sm font-medium text-ink-2 hover:text-ink transition-colors cursor-pointer"
                >
                  Ask doubt
                </button>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
