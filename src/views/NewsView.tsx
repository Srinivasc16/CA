import {
  Archive,
  Bookmark,
  ChevronDown,
  ChevronUp,
  Minus,
  RefreshCw,
  Search,
  Sparkles,
  TrendingDown,
  TrendingUp,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { DESKS, dealType } from '../data/papers.ts';
import {
  BS_ITEM_KEY,
  DOUBT_ITEM_KEY,
  fmtDate,
  getCity,
  loadNews,
  setCity,
  timeAgo,
} from '../lib/api.ts';
import { subscribeAuth } from '../lib/cloudSync.ts';
import {
  getSavedItems,
  makeNewsSaveId,
  subscribeSavedItems,
  toggleSavedItem,
} from '../lib/savedItems.ts';
import { getItemSentiment } from '../lib/sentiment.ts';
import type { MarketSentiment, NewsItem, NewsResponse } from '../types.ts';

type NewsRoomMode = 'live' | 'archive';
type SentimentFilter = 'all' | MarketSentiment;

const SENTIMENT_META: Record<MarketSentiment, { label: string; textClass: string }> = {
  bullish: { label: 'Bullish', textClass: 'text-positive' },
  bearish: { label: 'Bearish', textClass: 'text-negative' },
  neutral: { label: 'Neutral', textClass: 'text-muted' },
};

function SentimentIcon({ sentiment, size = 12 }: { sentiment: MarketSentiment; size?: number }) {
  if (sentiment === 'bullish') return <TrendingUp size={size} className="shrink-0" aria-hidden="true" />;
  if (sentiment === 'bearish') return <TrendingDown size={size} className="shrink-0" aria-hidden="true" />;
  return <Minus size={size} className="shrink-0" aria-hidden="true" />;
}

const PAGE_SIZE = 30;

function getBrowserTimeZone(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Kolkata';
  } catch {
    return 'Asia/Kolkata';
  }
}

function toCalendarKey(iso: string | null | undefined, timeZone: string): string {
  const ms = iso ? new Date(iso).getTime() : NaN;
  const safeMs = Number.isNaN(ms) ? Date.now() : ms;
  try {
    return new Intl.DateTimeFormat('en-CA', {
      timeZone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(new Date(safeMs));
  } catch {
    return new Date(safeMs).toISOString().slice(0, 10);
  }
}

function shiftCalendarKey(dateKey: string, deltaDays: number): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  if (!y || !m || !d) return dateKey;
  const utc = new Date(Date.UTC(y, m - 1, d + deltaDays));
  return utc.toISOString().slice(0, 10);
}

function formatCalendarHeading(dateKey: string, todayKey: string): string {
  if (dateKey === 'undated') return 'Earlier undated coverage';
  const yesterdayKey = shiftCalendarKey(todayKey, -1);
  const [y, m, d] = dateKey.split('-').map(Number);
  if (!y || !m || !d) return dateKey;
  const formatted = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'UTC',
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(Date.UTC(y, m - 1, d)));

  if (dateKey === todayKey) return `Today · ${formatted}`;
  if (dateKey === yesterdayKey) return `Yesterday · ${formatted}`;
  return formatted;
}

function formatShortChipDate(dateKey: string, todayKey: string): string {
  const yesterdayKey = shiftCalendarKey(todayKey, -1);
  if (dateKey === yesterdayKey) return 'Yesterday';
  const [y, m, d] = dateKey.split('-').map(Number);
  if (!y || !m || !d) return dateKey;
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'UTC',
    day: 'numeric',
    month: 'short',
  }).format(new Date(Date.UTC(y, m - 1, d)));
}

function openBackstory(item: NewsItem) {
  try {
    sessionStorage.setItem(BS_ITEM_KEY, JSON.stringify(item));
  } catch {
    // ignore storage errors
  }
  window.location.hash = '#/backstory?explain=1';
}

function openDoubtFromNews(item: NewsItem) {
  try {
    sessionStorage.setItem(
      DOUBT_ITEM_KEY,
      JSON.stringify({
        mode: 'news',
        paper: 'ibs',
        newsItem: item,
        prompt: `How should a Chartered Accountant / corporate board properly address the situation in: "${item.title}"?`,
      }),
    );
  } catch {
    // ignore storage errors
  }
  window.location.hash = '#/doubts?prefill=1';
}

function NewsCard({
  item,
  isArchive,
  isSaved,
  onToggleSave,
  compact = false,
}: {
  item: NewsItem;
  isArchive: boolean;
  isSaved: boolean;
  onToggleSave: (item: NewsItem) => void;
  compact?: boolean;
}) {
  const deal = dealType(item.category, item.title);
  const sentiment = getItemSentiment(item);
  const sentimentMeta = SENTIMENT_META[sentiment];

  return (
    <article className="flex flex-col gap-3 rounded-2xl border border-line bg-surface surface-card p-5 hover:border-line-strong transition-colors min-w-0 overflow-hidden break-words [overflow-wrap:anywhere]">
      {/* Zero-pill inline metadata */}
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted min-w-0">
        <span className="font-semibold text-ink">{item.source}</span>
        <span aria-hidden="true">·</span>
        <span className="text-accent-text font-medium">{item.category}</span>
        {deal && (
          <>
            <span aria-hidden="true">·</span>
            <span className="text-positive font-medium">{deal}</span>
          </>
        )}
        <span aria-hidden="true">·</span>
        <span
          className={`inline-flex items-center gap-1 font-medium ${sentimentMeta.textClass}`}
          title={`Market sentiment: ${sentimentMeta.label}`}
        >
          <SentimentIcon sentiment={sentiment} size={11} />
          {sentimentMeta.label}
        </span>
        {(item.publishedAt || item.firstSeenAt) && (
          <time
            dateTime={item.publishedAt || item.firstSeenAt}
            className="ml-auto font-mono text-[11px] tabular-nums shrink-0"
          >
            {isArchive
              ? fmtDate((item.publishedAt || item.firstSeenAt)!, false)
              : timeAgo(item.publishedAt || item.firstSeenAt)}
          </time>
        )}
      </div>

      <h3 className="font-serif text-lg font-bold leading-snug text-ink">
        {item.link ? (
          <a
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline decoration-accent underline-offset-4"
          >
            {item.title}
          </a>
        ) : (
          item.title
        )}
      </h3>

      {item.summary && (
        <p className={`text-sm leading-relaxed text-ink-2 ${compact ? 'line-clamp-2' : 'line-clamp-3'}`}>
          {item.summary}
        </p>
      )}

      <div className="mt-auto pt-3 border-t border-line flex items-center justify-between gap-2">
        <div className="flex items-center gap-3 text-xs font-semibold">
          <button
            type="button"
            onClick={() => openBackstory(item)}
            aria-label={`Backstory: ${item.title}`}
            className="text-accent-text hover:underline underline-offset-4 cursor-pointer"
          >
            Backstory →
          </button>
          <button
            type="button"
            onClick={() => openDoubtFromNews(item)}
            aria-label={`Ask doubt: ${item.title}`}
            className="text-ink-2 hover:text-ink hover:underline underline-offset-4 cursor-pointer"
          >
            Ask doubt
          </button>
        </div>

        <button
          type="button"
          aria-pressed={isSaved}
          aria-label={isSaved ? `Remove saved headline: ${item.title}` : `Save headline: ${item.title}`}
          onClick={() => onToggleSave(item)}
          className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium transition-colors cursor-pointer ${
            isSaved
              ? 'text-accent-text bg-accent-soft'
              : 'text-muted hover:text-ink hover:bg-subtle'
          }`}
        >
          <Bookmark size={13} className={isSaved ? 'fill-current' : ''} />
          <span>{isSaved ? 'Saved' : 'Save'}</span>
        </button>
      </div>
    </article>
  );
}

export function NewsView({ hashSearch }: { hashSearch: string }) {
  const params = new URLSearchParams(hashSearch);
  const initialCat = params.get('category') || 'All';
  const initialDeskParam = params.get('desk') || 'all';
  const initialViewParam = params.get('view') === 'archive' ? 'archive' : 'live';
  const resolvedDesk =
    initialCat !== 'All'
      ? DESKS.find((d) => d.cats?.includes(initialCat))?.id || 'all'
      : DESKS.some((d) => d.id === initialDeskParam)
        ? initialDeskParam
        : 'all';

  const [viewMode, setViewMode] = useState<NewsRoomMode>(initialViewParam);
  const [selectedDate, setSelectedDate] = useState<string>('all');
  const [sentimentFilter, setSentimentFilter] = useState<SentimentFilter>('all');
  const [showPriorityBriefing, setShowPriorityBriefing] = useState<boolean>(true);
  const [deskId, setDeskId] = useState(resolvedDesk);
  const [category, setCategory] = useState(initialCat);
  const [query, setQuery] = useState('');
  const [shownCount, setShownCount] = useState(PAGE_SIZE);
  const [cityInput, setCityInput] = useState(getCity());
  const [data, setData] = useState<NewsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [savedIds, setSavedIds] = useState<Set<string>>(
    () => new Set(getSavedItems().map((x) => x.id)),
  );

  function handleToggleSaveNews(item: NewsItem) {
    const id = makeNewsSaveId(item);
    const meta = [item.source, item.publishedAt ? fmtDate(item.publishedAt, false) : null]
      .filter(Boolean)
      .join(' · ');
    const res = toggleSavedItem({
      id,
      kind: 'backstory',
      subKind: 'live',
      title: item.title,
      eyebrow: `Backstory · ${item.category || 'News'}`,
      meta,
      summary: item.summary || '',
      href: '#/backstory?explain=1',
      externalLink: item.link || undefined,
      newsItem: item,
    });
    setSavedIds(new Set(res.items.map((x) => x.id)));
  }

  async function fetchHeadlines(force = false) {
    setLoading(true);
    setError(null);
    try {
      const res = await loadNews(force);
      if (!res.items.length && !(res.archiveItems || []).length) throw new Error('empty');
      setData(res);
    } catch {
      if (!data) {
        setError('Couldn’t reach the news sources right now. Try Refresh in a moment.');
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const nextParams = new URLSearchParams(hashSearch);
    const nextCat = nextParams.get('category') || 'All';
    const nextDeskParam = nextParams.get('desk') || 'all';
    const nextView = nextParams.get('view') === 'archive' ? 'archive' : 'live';
    const nextDesk =
      nextCat !== 'All'
        ? DESKS.find((d) => d.cats?.includes(nextCat))?.id || 'all'
        : DESKS.some((d) => d.id === nextDeskParam)
          ? nextDeskParam
          : 'all';
    setViewMode(nextView);
    setDeskId(nextDesk);
    setCategory(nextCat);
    setShownCount(PAGE_SIZE);
  }, [hashSearch]);

  useEffect(() => {
    fetchHeadlines(false);
    const unsubSaved = subscribeSavedItems((items) => {
      setSavedIds(new Set(items.map((x) => x.id)));
    });
    const unsubAuth = subscribeAuth(() => {
      setCityInput(getCity());
    });
    return () => {
      unsubSaved();
      unsubAuth();
    };
  }, []);

  const timeZone = data?.timeZone || getBrowserTimeZone();
  const todayKey = data?.todayDate || toCalendarKey(new Date().toISOString(), timeZone);

  const livePool = data?.items || [];
  const archivePool = data?.archiveItems || [];
  const priorityPool = data?.priorityItems || [];
  const activePool = viewMode === 'archive' ? archivePool : livePool;

  const desk = DESKS.find((d) => d.id === deskId) || DESKS[0];
  const order = useMemo(() => {
    if (data?.categories?.length) return data.categories;
    return Array.from(new Set(activePool.map((i) => i.category)));
  }, [data?.categories, activePool]);

  const deskCats = useMemo(
    () => order.filter((c) => !desk.cats || desk.cats.includes(c)),
    [order, desk],
  );
  const activeCat = category !== 'All' && !deskCats.includes(category) ? 'All' : category;

  const archiveDates = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of archivePool) {
      const key = toCalendarKey(item.publishedAt || item.firstSeenAt, timeZone);
      counts.set(key, (counts.get(key) || 0) + 1);
    }
    return Array.from(counts.entries())
      .sort(([a], [b]) => b.localeCompare(a))
      .map(([dateKey, count]) => ({ dateKey, count }));
  }, [archivePool, timeZone]);

  const sentimentPool = useMemo(() => {
    return activePool.filter((i) => {
      if (desk.cats && !desk.cats.includes(i.category)) return false;
      if (activeCat !== 'All' && i.category !== activeCat) return false;
      if (viewMode === 'archive' && selectedDate !== 'all') {
        const key = toCalendarKey(i.publishedAt || i.firstSeenAt, timeZone);
        if (key !== selectedDate) return false;
      }
      if (query.trim()) {
        const q = query.toLowerCase();
        if (!`${i.title} ${i.summary} ${i.source} ${i.category}`.toLowerCase().includes(q)) {
          return false;
        }
      }
      return true;
    });
  }, [activePool, desk, activeCat, viewMode, selectedDate, timeZone, query]);

  const sentimentCounts = useMemo(() => {
    const counts = { all: sentimentPool.length, bullish: 0, bearish: 0, neutral: 0 };
    for (const item of sentimentPool) {
      counts[getItemSentiment(item)] += 1;
    }
    return counts;
  }, [sentimentPool]);

  const filteredItems = useMemo(() => {
    if (sentimentFilter === 'all') return sentimentPool;
    return sentimentPool.filter((i) => getItemSentiment(i) === sentimentFilter);
  }, [sentimentPool, sentimentFilter]);

  const visibleItems =
    viewMode === 'archive' ? filteredItems.slice(0, shownCount) : filteredItems;

  const groupedArchive = useMemo(() => {
    if (viewMode !== 'archive') return [];
    const groups: Array<{ dateKey: string; items: NewsItem[] }> = [];
    const map = new Map<string, NewsItem[]>();
    for (const item of visibleItems) {
      const dk =
        item.publishedAt || item.firstSeenAt
          ? toCalendarKey(item.publishedAt || item.firstSeenAt, timeZone)
          : 'undated';
      let bucket = map.get(dk);
      if (!bucket) {
        bucket = [];
        map.set(dk, bucket);
        groups.push({ dateKey: dk, items: bucket });
      }
      bucket.push(item);
    }
    return groups;
  }, [viewMode, visibleItems, timeZone]);

  const showPrioritySection =
    viewMode === 'live' &&
    priorityPool.length > 0 &&
    deskId === 'all' &&
    activeCat === 'All' &&
    sentimentFilter === 'all' &&
    !query.trim();

  const hasActiveFilters =
    sentimentFilter !== 'all' ||
    deskId !== 'all' ||
    activeCat !== 'All' ||
    (viewMode === 'archive' && selectedDate !== 'all') ||
    Boolean(query.trim());

  function resetAllFilters() {
    setSentimentFilter('all');
    setDeskId('all');
    setCategory('All');
    setSelectedDate('all');
    setQuery('');
    setShownCount(PAGE_SIZE);
  }

  return (
    <section className="space-y-7 min-w-0">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl min-w-0">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] text-accent-text mb-2">
            <span className="h-px w-5 bg-accent" aria-hidden="true" />
            <span>
              {viewMode === 'archive'
                ? 'Calendar archive'
                : formatCalendarHeading(todayKey, todayKey)}
            </span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-ink [text-wrap:balance]">
            The newsroom
          </h1>
          <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-ink-2">
            Live financial, regulatory and M&amp;A coverage curated for viva prep. Previous days
            stay organised calendar-wise in the Archive.
          </p>
        </div>

        <a
          href="#/quiz"
          className="px-4 py-2.5 rounded-xl bg-accent text-white font-semibold text-sm hover:bg-accent-hover transition-colors whitespace-nowrap shrink-0 shadow-xs"
        >
          Start interview →
        </a>
      </div>

      {/* Consolidated Clean Toolbar (2 compact rows) */}
      <div className="rounded-2xl border border-line bg-surface surface-card p-3.5 sm:p-4 space-y-3.5">
        <div className="flex flex-col md:flex-row md:items-center gap-3">
          {/* Live / Archive segmented switch */}
          <div
            role="tablist"
            aria-label="Newsroom mode"
            className="inline-flex rounded-xl border border-line bg-subtle/70 p-1 shrink-0 self-start"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'live'}
              onClick={() => {
                setViewMode('live');
                setShownCount(PAGE_SIZE);
              }}
              className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                viewMode === 'live'
                  ? 'bg-surface text-ink shadow-xs'
                  : 'text-ink-2 hover:text-ink'
              }`}
            >
              Today’s Live{' '}
              <span className="font-mono text-xs text-muted tabular-nums">({livePool.length})</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'archive'}
              onClick={() => {
                setViewMode('archive');
                setShownCount(PAGE_SIZE);
              }}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                viewMode === 'archive'
                  ? 'bg-surface text-ink shadow-xs'
                  : 'text-ink-2 hover:text-ink'
              }`}
            >
              <Archive size={13} />
              <span>Archive</span>
              <span className="font-mono text-xs text-muted tabular-nums">
                ({archivePool.length})
              </span>
            </button>
          </div>

          {/* Search */}
          <div className="relative flex-1 min-w-0">
            <Search
              size={15}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setShownCount(PAGE_SIZE);
              }}
              aria-label={viewMode === 'archive' ? 'Search archived headlines' : 'Search headlines'}
              placeholder={
                viewMode === 'archive'
                  ? 'Search archive: RBI orders, mergers, rulings…'
                  : 'Search today’s headlines: GST, Ind AS, RBI, demerger…'
              }
              className="w-full rounded-xl border border-line bg-surface pl-9 pr-4 py-2 text-sm text-ink placeholder:text-muted focus:border-accent focus:outline-none transition-colors"
            />
          </div>

          <button
            type="button"
            disabled={loading}
            onClick={() => fetchHeadlines(true)}
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl border border-line bg-surface text-xs sm:text-sm font-medium text-ink hover:bg-subtle transition-colors disabled:opacity-50 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
            <span>{loading ? 'Refreshing' : 'Refresh'}</span>
          </button>
        </div>

        {/* Desk underline tabs + compact dropdown filters */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-t border-line pt-3">
          <div
            role="tablist"
            aria-label="News desks"
            className="flex flex-wrap items-center gap-1"
          >
            {DESKS.map((d) => {
              const isActive = d.id === deskId;
              return (
                <button
                  key={d.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setDeskId(d.id);
                    setCategory('All');
                    setShownCount(PAGE_SIZE);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-subtle text-ink font-semibold'
                      : 'text-ink-2 hover:text-ink hover:bg-subtle/50'
                  }`}
                >
                  {d.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {data && deskCats.length > 0 && (
              <select
                aria-label="Filter by category"
                value={activeCat}
                onChange={(e) => {
                  setCategory(e.target.value);
                  setShownCount(PAGE_SIZE);
                }}
                className="rounded-lg border border-line bg-surface px-3 py-1.5 text-xs font-medium text-ink focus:border-accent focus:outline-none"
              >
                <option value="All">All categories</option>
                {deskCats.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat === 'Local' && data.city ? `Local · ${data.city}` : cat}
                  </option>
                ))}
              </select>
            )}

            {data && (
              <select
                aria-label="Filter by market sentiment"
                value={sentimentFilter}
                onChange={(e) => {
                  setSentimentFilter(e.target.value as SentimentFilter);
                  setShownCount(PAGE_SIZE);
                }}
                className="rounded-lg border border-line bg-surface px-3 py-1.5 text-xs font-medium text-ink focus:border-accent focus:outline-none"
              >
                <option value="all">Sentiment: All ({sentimentCounts.all})</option>
                <option value="bullish">Bullish ({sentimentCounts.bullish})</option>
                <option value="bearish">Bearish ({sentimentCounts.bearish})</option>
                <option value="neutral">Neutral ({sentimentCounts.neutral})</option>
              </select>
            )}

            {viewMode === 'archive' && archiveDates.length > 0 && (
              <select
                aria-label="Filter by archive date"
                value={selectedDate}
                onChange={(e) => {
                  setSelectedDate(e.target.value);
                  setShownCount(PAGE_SIZE);
                }}
                className="rounded-lg border border-line bg-surface px-3 py-1.5 text-xs font-medium text-ink focus:border-accent focus:outline-none"
              >
                <option value="all">All dates ({archivePool.length})</option>
                {archiveDates.map(({ dateKey, count }) => (
                  <option key={dateKey} value={dateKey}>
                    {formatShortChipDate(dateKey, todayKey)} ({count})
                  </option>
                ))}
              </select>
            )}

            {deskId === 'world' && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const trimmed = cityInput.trim();
                  if (trimmed === getCity() && trimmed !== '') return;
                  setCity(trimmed);
                  setCategory('Local');
                  setShownCount(PAGE_SIZE);
                  fetchHeadlines(true);
                }}
                className="inline-flex items-center gap-1.5"
              >
                <input
                  type="text"
                  maxLength={40}
                  value={cityInput}
                  onChange={(e) => setCityInput(e.target.value)}
                  aria-label="Set local city"
                  placeholder={data?.city || 'City…'}
                  className="w-28 rounded-lg border border-line bg-surface px-2.5 py-1.5 text-xs text-ink placeholder:text-muted focus:border-accent focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-2.5 py-1.5 rounded-lg border border-line-strong text-xs font-medium text-ink hover:bg-subtle cursor-pointer"
                >
                  Set
                </button>
              </form>
            )}

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetAllFilters}
                className="text-xs font-medium text-accent-text hover:underline px-1 cursor-pointer"
              >
                Reset
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Priority Briefing — clean collapsible editorial section */}
      {showPrioritySection && (
        <section aria-label="Priority news for today" className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Sparkles size={15} className="text-accent shrink-0" />
              <h2 className="font-serif text-lg sm:text-xl font-bold text-ink">
                Today’s priority briefing
              </h2>
              <span className="font-mono text-xs text-muted tabular-nums">
                ({priorityPool.length})
              </span>
            </div>

            <button
              type="button"
              onClick={() => setShowPriorityBriefing((v) => !v)}
              className="inline-flex items-center gap-1 text-xs font-medium text-ink-2 hover:text-ink cursor-pointer"
            >
              <span>{showPriorityBriefing ? 'Hide' : 'Show'}</span>
              {showPriorityBriefing ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            </button>
          </div>

          {showPriorityBriefing && (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {priorityPool.map((item, idx) => (
                <NewsCard
                  key={`priority-${item.title}-${idx}`}
                  item={item}
                  isArchive={false}
                  isSaved={savedIds.has(makeNewsSaveId(item))}
                  onToggleSave={handleToggleSaveNews}
                  compact
                />
              ))}
            </div>
          )}
        </section>
      )}

      {/* Feed Status */}
      {data && (
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
          <span className="tabular-nums">
            {viewMode === 'archive'
              ? `Showing ${visibleItems.length} of ${filteredItems.length} archived stories`
              : `Showing ${visibleItems.length} of ${livePool.length} live stories`}
          </span>
          <span>Updated {timeAgo(data.fetchedAt)}</span>
        </div>
      )}

      {/* News Content */}
      {error ? (
        <div className="rounded-2xl border border-line bg-surface surface-card p-10 text-center space-y-4">
          <p className="text-sm text-ink-2">{error}</p>
          <button
            type="button"
            onClick={() => fetchHeadlines(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-accent text-white text-xs font-semibold hover:bg-accent-hover transition-colors cursor-pointer"
          >
            <RefreshCw size={13} />
            <span>Try again</span>
          </button>
        </div>
      ) : loading && !data ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="rounded-2xl border border-line bg-surface surface-card p-5 space-y-3 animate-pulse"
            >
              <div className="h-3 w-2/5 rounded bg-subtle" />
              <div className="h-5 w-11/12 rounded bg-subtle" />
              <div className="h-3 w-3/4 rounded bg-subtle" />
            </div>
          ))}
        </div>
      ) : visibleItems.length === 0 ? (
        <div className="rounded-2xl border border-line bg-surface surface-card py-12 px-6 text-center space-y-4">
          <p className="text-sm font-medium text-ink">
            {viewMode === 'archive'
              ? archivePool.length === 0
                ? 'No headlines have rolled into the archive yet.'
                : 'No archived headlines match your current filters.'
              : 'No headlines dated today match this filter yet.'}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetAllFilters}
                className="px-4 py-2 rounded-lg border border-line-strong text-ink text-xs font-semibold hover:bg-subtle transition-colors cursor-pointer"
              >
                Reset filters
              </button>
            )}
            {viewMode === 'live' && archivePool.length > 0 && (
              <button
                type="button"
                onClick={() => setViewMode('archive')}
                className="px-4 py-2 rounded-lg bg-accent text-white text-xs font-semibold hover:bg-accent-hover transition-colors cursor-pointer"
              >
                Browse {archivePool.length} archived stories →
              </button>
            )}
          </div>
        </div>
      ) : viewMode === 'live' ? (
        <div aria-live="polite" className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item, idx) => (
            <NewsCard
              key={`${item.title}-${item.link}-${idx}`}
              item={item}
              isArchive={false}
              isSaved={savedIds.has(makeNewsSaveId(item))}
              onToggleSave={handleToggleSaveNews}
            />
          ))}
        </div>
      ) : (
        <div className="space-y-8">
          {groupedArchive.map((group) => (
            <div key={group.dateKey} className="space-y-4">
              <div className="flex items-baseline justify-between gap-2 border-b border-line pb-2">
                <h2 className="font-serif text-lg sm:text-xl font-bold text-ink">
                  {formatCalendarHeading(group.dateKey, todayKey)}
                </h2>
                <span className="font-mono text-xs text-muted tabular-nums">
                  {group.items.length} {group.items.length === 1 ? 'story' : 'stories'}
                </span>
              </div>

              <div aria-live="polite" className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {group.items.map((item, idx) => (
                  <NewsCard
                    key={`${group.dateKey}-${item.title}-${idx}`}
                    item={item}
                    isArchive
                    isSaved={savedIds.has(makeNewsSaveId(item))}
                    onToggleSave={handleToggleSaveNews}
                  />
                ))}
              </div>
            </div>
          ))}

          {filteredItems.length > shownCount && (
            <div className="flex justify-center pt-2">
              <button
                type="button"
                onClick={() => setShownCount((c) => c + PAGE_SIZE)}
                className="px-5 py-2.5 rounded-xl border border-line-strong text-xs font-semibold text-ink hover:bg-subtle transition-colors cursor-pointer"
              >
                Show more archived news ({filteredItems.length - shownCount} remaining)
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
