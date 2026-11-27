import {
  Bookmark,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  RotateCw,
  Search,
  Shuffle,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { FLASHCARDS, getChaptersForPaper, type FlashcardItem } from '../data/flashcards.ts';
import { PAPERS, paperById } from '../data/papers.ts';
import { STORYLINES, storyMatches } from '../data/storylines.ts';
import { DOUBT_ITEM_KEY, loadNews } from '../lib/api.ts';
import {
  getFlashcardMastery,
  resetAllFlashcardMastery,
  subscribeFlashcardMastery,
  toggleFlashcardMastery,
  type MasteryMap,
  type MasteryStatus,
} from '../lib/mastery.ts';
import { getSavedItems, subscribeSavedItems, toggleSavedItem } from '../lib/savedItems.ts';
import type { NewsItem } from '../types.ts';

type StatusFilter = 'all' | 'review' | 'unseen' | 'mastered';
type SubjectGroupFilter = 'all' | 'ca' | 'pro';

function askDoubtAboutCard(card: FlashcardItem) {
  try {
    sessionStorage.setItem(
      DOUBT_ITEM_KEY,
      JSON.stringify({
        mode: 'concept',
        paper: card.paper,
        chapterName: card.chapterName,
        prompt: `How should I properly address a practical or exam situation involving "${card.concept}" (${card.reference})?`,
      }),
    );
  } catch {
    // ignore storage errors
  }
  window.location.hash = '#/doubts?prefill=1';
}

const NAMED_CASES: Array<{ re: RegExp; matchTerms: string[]; searchQuery: string; label: string }> = [
  { re: /\bhdfc\b/i, matchTerms: ['hdfc'], searchQuery: 'HDFC HDFC Bank merger', label: 'HDFC–HDFC Bank' },
  { re: /\bair india|vistara\b/i, matchTerms: ['air india', 'vistara'], searchQuery: 'Air India Vistara merger Tata', label: 'Air India–Vistara' },
  { re: /\breliance[–-]disney|jiostar|viacom18\b/i, matchTerms: ['reliance', 'disney', 'jiostar'], searchQuery: 'Reliance Disney JioStar merger CCI', label: 'Reliance–Disney JioStar' },
  { re: /\bjio financial|jfsl\b/i, matchTerms: ['jio financial', 'jfsl'], searchQuery: 'Jio Financial Reliance demerger', label: 'Jio Financial demerger' },
  { re: /\bitc hotels|itc\b/i, matchTerms: ['itc hotels', 'itc'], searchQuery: 'ITC Hotels demerger', label: 'ITC Hotels demerger' },
  { re: /\btata motors\b/i, matchTerms: ['tata motors'], searchQuery: 'Tata Motors demerger split PV CV', label: 'Tata Motors demerger' },
  { re: /\bvodafone|hutchison\b/i, matchTerms: ['vodafone'], searchQuery: 'Vodafone Idea AGR Supreme Court tax', label: 'Vodafone' },
  { re: /\bzee[–-]sony|zee\b/i, matchTerms: ['zee', 'sony'], searchQuery: 'Zee Sony merger dispute', label: 'Zee–Sony merger' },
  { re: /\bsatyam\b/i, matchTerms: ['satyam'], searchQuery: 'Satyam accounting scandal audit India', label: 'Satyam scandal' },
  { re: /\bmicrosoft[–-]activision\b/i, matchTerms: ['microsoft', 'activision'], searchQuery: 'Microsoft Activision merger antitrust', label: 'Microsoft–Activision' },
  { re: /\bge\b|general electric/i, matchTerms: ['ge aerospace', 'ge vernova'], searchQuery: 'GE breakup spin-off aerospace vernova', label: 'GE breakup' },
  { re: /\bil&fs\b/i, matchTerms: ['il&fs'], searchQuery: 'IL&FS crisis NBFC default NCLAT', label: 'IL&FS crisis' },
  { re: /\byes bank\b/i, matchTerms: ['yes bank'], searchQuery: 'Yes Bank AT1 bonds RBI Supreme Court', label: 'Yes Bank AT1' },
  { re: /\bdhfl|piramal\b/i, matchTerms: ['dhfl', 'piramal'], searchQuery: 'DHFL Piramal IBC resolution', label: 'DHFL IBC resolution' },
  { re: /\bflipkart|walmart\b/i, matchTerms: ['flipkart', 'walmart'], searchQuery: 'Flipkart Walmart acquisition tax India', label: 'Walmart–Flipkart' },
  { re: /\bzomato|blinkit\b/i, matchTerms: ['zomato', 'blinkit'], searchQuery: 'Zomato Blinkit quick commerce', label: 'Zomato–Blinkit' },
  { re: /\bbyju/i, matchTerms: ['byju'], searchQuery: 'Byjus insolvency governance audit', label: "Byju's crisis" },
  { re: /\badani|hindenburg\b/i, matchTerms: ['adani'], searchQuery: 'Adani Hindenburg SEBI Supreme Court', label: 'Adani–Hindenburg' },
  { re: /\bpaytm\b/i, matchTerms: ['paytm'], searchQuery: 'Paytm Payments Bank RBI restrictions', label: 'Paytm Payments Bank' },
  { re: /\bcredit suisse|ubs|archegos\b/i, matchTerms: ['credit suisse', 'ubs', 'archegos'], searchQuery: 'Credit Suisse UBS AT1 rescue', label: 'Credit Suisse–UBS' },
  { re: /\bsilicon valley bank|svb\b/i, matchTerms: ['silicon valley bank', 'svb'], searchQuery: 'Silicon Valley Bank duration HTM collapse', label: 'SVB collapse' },
  { re: /\bvedanta\b/i, matchTerms: ['vedanta'], searchQuery: 'Vedanta demerger restructuring', label: 'Vedanta demerger' },
  { re: /\bbharti airtel\b/i, matchTerms: ['bharti airtel', 'airtel'], searchQuery: 'Bharti Airtel AGR dues Supreme Court', label: 'Bharti Airtel' },
  { re: /\bcaf[eé] coffee day|ccd\b/i, matchTerms: ['coffee day', 'ccd'], searchQuery: 'Cafe Coffee Day debt restructuring SEBI', label: 'Café Coffee Day' },
  { re: /\bsafari retreats\b/i, matchTerms: ['safari retreats'], searchQuery: 'Safari Retreats Supreme Court GST 17(5)', label: 'Safari Retreats SC ruling' },
  { re: /\bengineering analysis\b/i, matchTerms: ['engineering analysis'], searchQuery: 'Engineering Analysis Supreme Court software royalty DTAA', label: 'Engineering Analysis SC ruling' },
  { re: /\brainbow papers\b/i, matchTerms: ['rainbow papers'], searchQuery: 'Rainbow Papers Supreme Court IBC waterfall', label: 'Rainbow Papers SC ruling' },
  { re: /\bfranklin templeton\b/i, matchTerms: ['franklin templeton'], searchQuery: 'Franklin Templeton India debt mutual fund', label: 'Franklin Templeton debt fund' },
  { re: /\btata sons\b/i, matchTerms: ['tata sons'], searchQuery: 'Tata Sons RBI upper layer NBFC', label: 'Tata Sons' },
  { re: /\badia\b|\bgic\b|\bcppib\b/i, matchTerms: ['adia', 'gic', 'cppib'], searchQuery: 'ADIA GIC CPPIB sovereign wealth fund India infrastructure tax', label: 'SWF India investments' },
  { re: /\bnfra\b/i, matchTerms: ['nfra'], searchQuery: 'NFRA audit enforcement penalty India', label: 'NFRA enforcement' },
  { re: /\bswiggy|hyundai|infosys|tata steel|lehman\b/i, matchTerms: ['swiggy', 'hyundai', 'infosys', 'tata steel'], searchQuery: 'India corporate finance SEBI RBI news', label: 'Market case study' },
];

interface CaseNewsMatch {
  isLive: boolean;
  label: string;
  source: string;
  url: string;
}

function findCaseStudyNews(card: FlashcardItem, newsItems: NewsItem[]): CaseNewsMatch | null {
  if (card.storylineId) {
    const saga = STORYLINES.find((s) => s.id === card.storylineId);
    if (saga) {
      const live = newsItems.find((n) => n.link && storyMatches(saga, n));
      if (live) {
        return { isLive: true, label: live.title, source: live.source, url: live.link };
      }
      return {
        isLive: false,
        label: `${saga.title} — news coverage`,
        source: 'Google News',
        url: `https://news.google.com/search?q=${encodeURIComponent(`${saga.title} India`)}&hl=en-IN&gl=IN&ceid=IN:en`,
      };
    }
  }

  for (const spec of NAMED_CASES) {
    if (!spec.re.test(card.caseContext)) continue;
    const live = newsItems.find(
      (n) =>
        Boolean(n.link) &&
        spec.matchTerms.some((term) => `${n.title} ${n.summary}`.toLowerCase().includes(term)),
    );
    if (live) {
      return { isLive: true, label: live.title, source: live.source, url: live.link };
    }
    return {
      isLive: false,
      label: `${spec.label} — news coverage`,
      source: 'Google News',
      url: `https://news.google.com/search?q=${encodeURIComponent(spec.searchQuery)}&hl=en-IN&gl=IN&ceid=IN:en`,
    };
  }

  return null;
}

export function FlashcardView({ hashSearch }: { hashSearch: string }) {
  const params = new URLSearchParams(hashSearch);
  const urlPaper = params.get('paper');
  const urlGroup = params.get('group');
  const urlChapterRaw = params.get('chapter');
  const initialGroup: SubjectGroupFilter =
    urlGroup === 'ca' || urlGroup === 'pro' || urlGroup === 'all' ? urlGroup : 'all';
  const initialPaper =
    urlPaper === 'all' || PAPERS.some((p) => p.id === urlPaper) ? urlPaper! : 'fr';
  const initialChapter =
    urlChapterRaw && !Number.isNaN(Number(urlChapterRaw)) && Number(urlChapterRaw) > 0
      ? Number(urlChapterRaw)
      : 'all';

  const [groupFilter, setGroupFilter] = useState<SubjectGroupFilter>(initialGroup);
  const [paperFilter, setPaperFilter] = useState<string>(initialPaper);
  const [chapterFilter, setChapterFilter] = useState<number | 'all'>(initialChapter);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [query, setQuery] = useState<string>('');
  const [reverseMode, setReverseMode] = useState<boolean>(false);
  const [shuffleSeed, setShuffleSeed] = useState<number>(0);
  const [orderIds, setOrderIds] = useState<string[] | null>(null);
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [mastery, setMastery] = useState<MasteryMap>(() => getFlashcardMastery());
  const [confirmReset, setConfirmReset] = useState<boolean>(false);
  const [newsItems, setNewsItems] = useState<NewsItem[]>([]);
  const [savedIds, setSavedIds] = useState<Set<string>>(
    () => new Set(getSavedItems().map((x) => x.id)),
  );

  useEffect(() => {
    loadNews()
      .then((res) => setNewsItems([...(res.items || []), ...(res.archiveItems || [])]))
      .catch(() => {});
    const unsubSaved = subscribeSavedItems((items) => {
      setSavedIds(new Set(items.map((x) => x.id)));
    });
    const unsubMastery = subscribeFlashcardMastery(setMastery);
    return () => {
      unsubSaved();
      unsubMastery();
    };
  }, []);

  useEffect(() => {
    if (urlPaper === 'all') {
      const nextGroup: SubjectGroupFilter =
        urlGroup === 'ca' || urlGroup === 'pro' ? urlGroup : 'all';
      setGroupFilter(nextGroup);
      setPaperFilter('all');
      setChapterFilter('all');
      setCurrentIdx(0);
      setIsFlipped(false);
    } else if (urlPaper && PAPERS.some((p) => p.id === urlPaper)) {
      const pInfo = paperById(urlPaper);
      if (pInfo) setGroupFilter(pInfo.group);
      setPaperFilter(urlPaper);
      const nextCh =
        urlChapterRaw && !Number.isNaN(Number(urlChapterRaw)) && Number(urlChapterRaw) > 0
          ? Number(urlChapterRaw)
          : 'all';
      setChapterFilter(nextCh);
      setCurrentIdx(0);
      setIsFlipped(false);
    }
  }, [urlPaper, urlGroup, urlChapterRaw]);

  const visibleSubjects = useMemo(
    () => PAPERS.filter((p) => groupFilter === 'all' || p.group === groupFilter),
    [groupFilter],
  );

  const chaptersForSelectedPaper = useMemo(
    () => (paperFilter === 'all' ? [] : getChaptersForPaper(paperFilter)),
    [paperFilter],
  );

  const totalChaptersCount = useMemo(() => getChaptersForPaper('all').length, []);

  const deck = useMemo(() => {
    const q = query.trim().toLowerCase();
    const visiblePaperIds = new Set(visibleSubjects.map((p) => p.id));

    const base = FLASHCARDS.filter((card) => {
      if (paperFilter === 'all') {
        if (!visiblePaperIds.has(card.paper)) return false;
      } else {
        if (card.paper !== paperFilter) return false;
        if (chapterFilter !== 'all' && card.chapterNumber !== chapterFilter) return false;
      }

      const st = mastery[card.id];
      if (statusFilter === 'mastered' && st !== 'mastered') return false;
      if (statusFilter === 'review' && st !== 'review') return false;
      if (statusFilter === 'unseen' && st != null) return false;

      if (q) {
        const hay =
          `${card.chapterName} ${card.concept} ${card.reference} ${card.definition} ${card.caseContext} ${card.examTip}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (!orderIds || shuffleSeed === 0) return base;
    const rank = new Map(orderIds.map((id, idx) => [id, idx]));
    return [...base].sort((a, b) => (rank.get(a.id) ?? 999) - (rank.get(b.id) ?? 999));
  }, [
    visibleSubjects,
    paperFilter,
    chapterFilter,
    statusFilter,
    query,
    mastery,
    orderIds,
    shuffleSeed,
  ]);

  const safeIdx = deck.length ? Math.min(currentIdx, deck.length - 1) : 0;
  const activeCard: FlashcardItem | undefined = deck[safeIdx];

  const masteredTotal = useMemo(
    () => FLASHCARDS.filter((c) => mastery[c.id] === 'mastered').length,
    [mastery],
  );
  const reviewTotal = useMemo(
    () => FLASHCARDS.filter((c) => mastery[c.id] === 'review').length,
    [mastery],
  );

  function selectPaper(nextPaper: string) {
    setPaperFilter(nextPaper);
    setChapterFilter('all');
    setCurrentIdx(0);
    setIsFlipped(false);
  }

  function goTo(idx: number) {
    if (!deck.length) return;
    const wrapped = ((idx % deck.length) + deck.length) % deck.length;
    setCurrentIdx(wrapped);
    setIsFlipped(false);
  }

  function shuffleDeck() {
    const ids = [...FLASHCARDS.map((c) => c.id)];
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    setOrderIds(ids);
    setShuffleSeed((s) => s + 1);
    setCurrentIdx(0);
    setIsFlipped(false);
  }

  function markCard(cardId: string, status: MasteryStatus) {
    setMastery(toggleFlashcardMastery(cardId, status));
  }

  function resetAllMastery() {
    setMastery(resetAllFlashcardMastery());
    setConfirmReset(false);
    setStatusFilter('all');
    setCurrentIdx(0);
    setIsFlipped(false);
  }

  function resetOrder() {
    setOrderIds(null);
    setShuffleSeed(0);
    setCurrentIdx(0);
    setIsFlipped(false);
  }

  const keyHandlersRef = useRef({
    deckLen: 0,
    safeIdx: 0,
    activeCard: undefined as FlashcardItem | undefined,
    goTo,
    markCard,
  });
  keyHandlersRef.current = {
    deckLen: deck.length,
    safeIdx,
    activeCard,
    goTo,
    markCard,
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT')
      ) {
        return;
      }
      const { deckLen, safeIdx: curIdx, activeCard: curCard, goTo: step, markCard: mark } =
        keyHandlersRef.current;
      if (!deckLen) return;

      if (e.code === 'Space' || e.key === ' ') {
        e.preventDefault();
        setIsFlipped((prev) => !prev);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        step(curIdx + 1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        step(curIdx - 1);
      } else if (e.key === '1' && curCard) {
        mark(curCard.id, 'review');
      } else if (e.key === '2' && curCard) {
        mark(curCard.id, 'mastered');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const showingConceptSide = reverseMode ? isFlipped : !isFlipped;
  const activePaperInfo = activeCard ? paperById(activeCard.paper) : undefined;
  const activeStatus = activeCard ? mastery[activeCard.id] : undefined;
  const activeCaseNews = activeCard ? findCaseStudyNews(activeCard, newsItems) : null;

  const currentSetPaperInfo = paperFilter === 'all' ? null : paperById(paperFilter);
  const currentChapterObj =
    paperFilter !== 'all' && chapterFilter !== 'all'
      ? chaptersForSelectedPaper.find((c) => c.chapterNumber === chapterFilter)
      : null;
  const setSaveId =
    paperFilter === 'all'
      ? `flashset:group:${groupFilter}`
      : `flashset:${paperFilter}:${chapterFilter}`;
  const isSetSaved = savedIds.has(setSaveId);

  function handleBookmarkSet() {
    const title = currentChapterObj
      ? `${currentSetPaperInfo?.short || paperFilter.toUpperCase()} · ${currentChapterObj.chapterName}`
      : currentSetPaperInfo
        ? `${currentSetPaperInfo.short} — ${currentSetPaperInfo.name} (All chapters)`
        : groupFilter === 'ca'
          ? 'CA Final — All 6 subjects'
          : groupFilter === 'pro'
            ? 'Professional — All 6 subjects'
            : 'All 12 subjects';

    const setCardCount = currentChapterObj
      ? currentChapterObj.cards.length
      : currentSetPaperInfo
        ? chaptersForSelectedPaper.reduce((n, ch) => n + ch.cards.length, 0)
        : deck.length;

    const subtitle = currentChapterObj
      ? `${setCardCount} card${setCardCount === 1 ? '' : 's'}`
      : currentSetPaperInfo
        ? `${setCardCount} cards across ${chaptersForSelectedPaper.length} chapters`
        : `${setCardCount} cards`;

    const href =
      paperFilter === 'all'
        ? `#/flashcards?paper=all&group=${groupFilter}`
        : chapterFilter === 'all'
          ? `#/flashcards?paper=${paperFilter}`
          : `#/flashcards?paper=${paperFilter}&chapter=${chapterFilter}`;

    const res = toggleSavedItem({
      id: setSaveId,
      kind: 'flashcard-set',
      paper: paperFilter,
      group: paperFilter === 'all' ? groupFilter : undefined,
      chapterNumber: paperFilter === 'all' ? 'all' : chapterFilter,
      title,
      subtitle,
      href,
    });
    setSavedIds(new Set(res.items.map((x) => x.id)));
  }

  return (
    <section className="space-y-7">
      {/* Header + Inline Mastery Strip */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] text-accent-text mb-2">
              <span className="h-px w-5 bg-accent" aria-hidden="true" />
              <span>
                Active recall · {totalChaptersCount} chapters across {PAPERS.length} subjects
              </span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-ink [text-wrap:balance]">
              Chapterwise flashcards
            </h1>
            <p className="mt-2 text-sm text-ink-2">
              Press{' '}
              <kbd className="font-mono text-xs px-1.5 py-0.5 rounded border border-line bg-surface">
                Space
              </kbd>{' '}
              to flip,{' '}
              <kbd className="font-mono text-xs px-1.5 py-0.5 rounded border border-line bg-surface">
                ←
              </kbd>{' '}
              <kbd className="font-mono text-xs px-1.5 py-0.5 rounded border border-line bg-surface">
                →
              </kbd>{' '}
              to step, and{' '}
              <kbd className="font-mono text-xs px-1.5 py-0.5 rounded border border-line bg-surface">
                1
              </kbd>{' '}
              /{' '}
              <kbd className="font-mono text-xs px-1.5 py-0.5 rounded border border-line bg-surface">
                2
              </kbd>{' '}
              to grade.
            </p>
          </div>

          <div className="rounded-xl border border-line bg-surface surface-card px-4 py-2.5 flex items-center gap-5 text-sm shrink-0">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-muted">Mastered</p>
              <p className="font-serif text-xl font-bold text-positive tabular-nums">
                {masteredTotal}
                <span className="text-xs font-sans font-normal text-muted">
                  /{FLASHCARDS.length}
                </span>
              </p>
            </div>
            <div className="h-7 w-px bg-line" />
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-muted">Review</p>
              <p className="font-serif text-xl font-bold text-accent-text tabular-nums">
                {reviewTotal}
              </p>
            </div>
          </div>
        </div>

        {/* Thin mastery progress bar */}
        <div
          className="h-1 w-full rounded-full bg-line overflow-hidden"
          aria-label={`Overall flashcard mastery: ${masteredTotal} of ${FLASHCARDS.length}`}
        >
          <div
            className="h-full bg-positive transition-all duration-300"
            style={{ width: `${Math.min(100, (masteredTotal / Math.max(1, FLASHCARDS.length)) * 100)}%` }}
          />
        </div>
      </div>

      {/* Compact Deck Controls — keeps the Flashcard Stage immediately visible */}
      <div className="rounded-2xl border border-line bg-surface surface-card p-3.5 sm:p-4 space-y-3">
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Group segmented control */}
          <div className="inline-flex rounded-xl border border-line bg-subtle/70 p-0.5 shrink-0">
            {(
              [
                ['all', 'All 12'],
                ['ca', 'CA Final'],
                ['pro', 'Pro'],
              ] as const
            ).map(([gid, label]) => (
              <button
                key={gid}
                type="button"
                aria-pressed={groupFilter === gid}
                onClick={() => {
                  setGroupFilter(gid);
                  if (gid !== 'all') {
                    const currentInfo = paperById(paperFilter);
                    if (paperFilter !== 'all' && currentInfo?.group !== gid) {
                      const firstInGroup = PAPERS.find((p) => p.group === gid);
                      if (firstInGroup) selectPaper(firstInGroup.id);
                    }
                  }
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  groupFilter === gid
                    ? 'bg-surface text-ink shadow-xs'
                    : 'text-ink-2 hover:text-ink'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Subject dropdown */}
          <select
            aria-label="Select subject"
            value={paperFilter}
            onChange={(e) => selectPaper(e.target.value)}
            className="rounded-xl border border-line bg-surface px-3 py-2 text-xs sm:text-sm font-medium text-ink focus:border-accent focus:outline-none"
          >
            <option value="all">All subjects in group</option>
            {visibleSubjects.map((p) => (
              <option key={p.id} value={p.id}>
                {p.short} — {p.name}
              </option>
            ))}
          </select>

          {/* Chapter dropdown */}
          {paperFilter !== 'all' && chaptersForSelectedPaper.length > 0 && (
            <select
              id="flashcard-chapter-select"
              aria-label="Select chapter"
              value={chapterFilter === 'all' ? 'all' : String(chapterFilter)}
              onChange={(e) => {
                const val = e.target.value;
                setChapterFilter(val === 'all' ? 'all' : Number(val));
                setCurrentIdx(0);
                setIsFlipped(false);
              }}
              className="flex-1 min-w-[200px] max-w-md rounded-xl border border-line bg-surface px-3 py-2 text-xs sm:text-sm font-medium text-ink focus:border-accent focus:outline-none"
            >
              <option value="all">
                All {chaptersForSelectedPaper.length}{' '}
                {paperFilter === 'fr' ? 'Ind AS units' : paperFilter === 'audit' ? 'SA / units' : 'chapters'}
              </option>
              {chaptersForSelectedPaper.map((ch) => (
                <option key={ch.chapterNumber} value={ch.chapterNumber}>
                  {ch.chapterName} ({ch.cards.length})
                </option>
              ))}
            </select>
          )}

          {/* Status dropdown */}
          <select
            aria-label="Filter by mastery status"
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value as StatusFilter);
              setCurrentIdx(0);
              setIsFlipped(false);
            }}
            className="rounded-xl border border-line bg-surface px-3 py-2 text-xs sm:text-sm font-medium text-ink focus:border-accent focus:outline-none"
          >
            <option value="all">Status: All</option>
            <option value="review">Needs review</option>
            <option value="unseen">Unseen</option>
            <option value="mastered">Mastered</option>
          </select>
        </div>

        {/* Row 2: Search + Deck Actions */}
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="relative flex-1 min-w-[200px] max-w-sm">
            <Search
              size={14}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setCurrentIdx(0);
                setIsFlipped(false);
              }}
              aria-label="Filter flashcards"
              placeholder="Search Ind AS, SA, section, or case…"
              className="w-full rounded-xl border border-line bg-surface pl-8 pr-3 py-1.5 text-xs sm:text-sm text-ink placeholder:text-muted focus:border-accent focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              aria-pressed={isSetSaved}
              onClick={handleBookmarkSet}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                isSetSaved
                  ? 'border-accent/40 bg-accent-soft text-accent-text'
                  : 'border-line bg-surface text-ink-2 hover:text-ink hover:border-line-strong'
              }`}
            >
              <Bookmark size={13} className={isSetSaved ? 'fill-current' : ''} />
              <span>{isSetSaved ? 'Saved set' : 'Bookmark set'}</span>
            </button>

            <button
              type="button"
              aria-pressed={reverseMode}
              onClick={() => {
                setReverseMode((prev) => !prev);
                setIsFlipped(false);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                reverseMode
                  ? 'border-accent/40 bg-accent-soft text-accent-text'
                  : 'border-line bg-surface text-ink-2 hover:text-ink hover:border-line-strong'
              }`}
            >
              {reverseMode ? 'Front: Case' : 'Front: Concept'}
            </button>

            <button
              type="button"
              onClick={shuffleDeck}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-line bg-surface text-xs font-medium text-ink-2 hover:text-ink hover:border-line-strong transition-colors cursor-pointer"
            >
              <Shuffle size={13} />
              <span>Shuffle</span>
            </button>

            {shuffleSeed > 0 && (
              <button
                type="button"
                onClick={resetOrder}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold text-accent-text hover:underline cursor-pointer"
              >
                Chapter order
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Flashcard Stage */}
      {activeCard ? (
        <div className="space-y-4">
          <div
            role="button"
            tabIndex={0}
            aria-label={
              showingConceptSide
                ? `Concept card: ${activeCard.concept}. Activate to reveal definition and case context.`
                : `Definition and case context for ${activeCard.concept}. Activate to return to concept side.`
            }
            onClick={() => setIsFlipped((prev) => !prev)}
            onKeyDown={(e) => {
              if (e.target === e.currentTarget && e.key === 'Enter') {
                e.preventDefault();
                setIsFlipped((prev) => !prev);
              }
            }}
            className={`cursor-pointer rounded-2xl border p-6 sm:p-9 min-h-[340px] flex flex-col justify-between gap-6 transition-colors select-none ${
              showingConceptSide
                ? 'border-line-strong bg-surface surface-card text-ink'
                : 'border-[#1e293b] bg-grid-dark dark:border-accent/40 text-[#f8fafc] shadow-lg'
            }`}
          >
            {/* Card top metadata */}
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs">
                  <span
                    className={`font-semibold ${
                      showingConceptSide ? 'text-accent-text' : 'text-orange-400'
                    }`}
                  >
                    {activePaperInfo?.short || activeCard.paper.toUpperCase()}
                  </span>
                  <span className={showingConceptSide ? 'text-muted' : 'text-slate-500'}>·</span>
                  <span className={`font-mono ${showingConceptSide ? 'text-ink-2' : 'text-slate-300'}`}>
                    {activeCard.reference}
                  </span>
                </div>
                <p className={`text-xs ${showingConceptSide ? 'text-muted' : 'text-slate-400'}`}>
                  {activeCard.chapterName}
                </p>
              </div>

              <div className="flex items-center gap-3 text-xs shrink-0">
                {activeStatus && (
                  <span
                    className={`font-medium ${
                      activeStatus === 'mastered'
                        ? showingConceptSide
                          ? 'text-positive'
                          : 'text-emerald-400'
                        : showingConceptSide
                          ? 'text-accent-text'
                          : 'text-orange-300'
                    }`}
                  >
                    {activeStatus === 'mastered' ? 'Mastered' : 'Needs review'}
                  </span>
                )}
                <span className={`font-mono ${showingConceptSide ? 'text-muted' : 'text-slate-400'}`}>
                  {showingConceptSide ? 'Concept' : 'Answer'}
                </span>
              </div>
            </div>

            {/* Card Center Content with smooth animated flip transition */}
            <AnimatePresence mode="wait" initial={false}>
              {showingConceptSide ? (
                <motion.div
                  key={`${activeCard.id}-front`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className="py-4 space-y-4 max-w-3xl"
                >
                  <h2 className="font-serif text-2xl sm:text-4xl font-bold leading-tight text-ink [text-wrap:balance]">
                    {activeCard.concept}
                  </h2>
                  <p className="text-base sm:text-lg leading-relaxed text-ink-2">
                    {activeCard.promptHint}
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key={`${activeCard.id}-back`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-5"
                >
                  {reverseMode && (
                    <p className="font-serif text-xl sm:text-2xl font-bold text-white">
                      {activeCard.concept}
                    </p>
                  )}

                  <div className="space-y-1.5">
                    <p className="text-xs font-medium text-orange-400">Rule &amp; definition</p>
                    <p className="text-[15px] sm:text-base leading-relaxed text-slate-100">
                      {activeCard.definition}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/10 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-xs font-medium text-orange-400">Real case context</p>
                      <div className="flex flex-wrap items-center gap-3 text-xs">
                        {activeCaseNews && (
                          <a
                            href={activeCaseNews.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1 text-emerald-300 hover:text-white underline underline-offset-4"
                          >
                            <span>{activeCaseNews.isLive ? 'Live news' : 'Case news'}</span>
                            <ExternalLink size={12} />
                          </a>
                        )}
                        {activeCard.storylineId && (
                          <a
                            href={`#/backstory/saga/${activeCard.storylineId}`}
                            onClick={(e) => e.stopPropagation()}
                            className="text-orange-200 hover:text-white underline underline-offset-4"
                          >
                            Case dossier →
                          </a>
                        )}
                      </div>
                    </div>
                    <p className="text-sm leading-relaxed text-slate-200">
                      {activeCard.caseContext}
                    </p>
                  </div>

                  <p className="text-xs sm:text-sm leading-relaxed text-slate-300 pt-3 border-t border-white/10">
                    <strong className="text-orange-400 font-medium mr-2">Examiner note:</strong>
                    {activeCard.examTip}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Card Footer */}
            <div className="flex items-center justify-between gap-3 pt-3 border-t border-current/10 text-xs">
              <span
                className={`inline-flex items-center gap-1.5 ${
                  showingConceptSide ? 'text-muted' : 'text-slate-400'
                }`}
              >
                <RotateCw size={13} />
                <span>
                  {showingConceptSide ? 'Click or press Space to reveal' : 'Click to flip back'}
                </span>
              </span>

              <span
                className={`font-mono tabular-nums ${
                  showingConceptSide ? 'text-muted' : 'text-slate-400'
                }`}
              >
                {safeIdx + 1} / {deck.length}
              </span>
            </div>
          </div>

          {/* Card Navigation & Grading Row */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => goTo(safeIdx - 1)}
                className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl border border-line-strong bg-surface text-sm font-medium text-ink hover:bg-subtle transition-colors cursor-pointer"
              >
                <ChevronLeft size={15} />
                <span>Prev</span>
              </button>
              <button
                type="button"
                onClick={() => setIsFlipped((prev) => !prev)}
                className="px-4 py-2 rounded-xl bg-accent text-white text-sm font-semibold hover:bg-accent-hover transition-colors cursor-pointer"
              >
                Flip card
              </button>
              <button
                type="button"
                onClick={() => goTo(safeIdx + 1)}
                className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl border border-line-strong bg-surface text-sm font-medium text-ink hover:bg-subtle transition-colors cursor-pointer"
              >
                <span>Next</span>
                <ChevronRight size={15} />
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                aria-pressed={activeStatus === 'review'}
                onClick={() => markCard(activeCard.id, 'review')}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                  activeStatus === 'review'
                    ? 'border-accent/40 bg-accent-soft text-accent-text'
                    : 'border-line bg-surface text-ink-2 hover:text-ink hover:border-line-strong'
                }`}
              >
                Needs review (1)
              </button>
              <button
                type="button"
                aria-pressed={activeStatus === 'mastered'}
                onClick={() => markCard(activeCard.id, 'mastered')}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                  activeStatus === 'mastered'
                    ? 'border-positive/40 bg-positive-soft text-positive'
                    : 'border-line bg-surface text-ink-2 hover:text-ink hover:border-line-strong'
                }`}
              >
                Got it (2)
              </button>
              <button
                type="button"
                onClick={() => askDoubtAboutCard(activeCard)}
                className="px-3.5 py-2 rounded-xl border border-line bg-surface text-xs font-medium text-ink-2 hover:text-ink hover:border-line-strong transition-colors cursor-pointer"
              >
                Ask doubt →
              </button>
              <a
                href={`#/quiz?paper=${activeCard.paper}`}
                className="px-3.5 py-2 rounded-xl border border-line bg-surface text-xs font-medium text-ink-2 hover:text-ink hover:border-line-strong transition-colors"
              >
                Quiz {activePaperInfo?.short || activeCard.paper.toUpperCase()} →
              </a>
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-2xl border border-line bg-surface surface-card p-10 text-center space-y-3">
          <h2 className="font-serif text-2xl font-bold text-ink">
            No flashcards match these filters
          </h2>
          <p className="text-sm text-ink-2">
            Clear your search query or reset chapter and status filters to resume studying.
          </p>
          <button
            type="button"
            onClick={() => {
              setChapterFilter('all');
              setStatusFilter('all');
              setQuery('');
              setCurrentIdx(0);
              setIsFlipped(false);
            }}
            className="px-4 py-2 rounded-xl bg-accent text-white text-xs font-semibold hover:bg-accent-hover transition-colors cursor-pointer"
          >
            Show all cards in subject
          </button>
        </div>
      )}

      {/* Chapterwise Deck Index */}
      <div className="space-y-4 pt-4 border-t border-line">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-medium text-accent-text">Deck index</p>
            <h2 className="font-serif text-xl font-bold text-ink tabular-nums">
              {deck.length} card{deck.length === 1 ? '' : 's'} in current view
            </h2>
          </div>

          {(masteredTotal > 0 || reviewTotal > 0) &&
            (confirmReset ? (
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium text-negative">Clear mastery progress?</span>
                <button
                  type="button"
                  onClick={resetAllMastery}
                  className="px-2.5 py-1 rounded-lg bg-negative text-white text-xs font-semibold cursor-pointer"
                >
                  Confirm
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-2.5 py-1 rounded-lg border border-line text-xs font-semibold text-ink-2 cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="text-xs font-medium text-muted hover:text-negative transition-colors cursor-pointer"
              >
                Reset progress
              </button>
            ))}
        </div>

        {deck.length > 0 && (
          <div className="rounded-2xl border border-line bg-surface surface-card divide-y divide-line overflow-hidden">
            {deck.map((card, idx) => {
              const isCurrent = idx === safeIdx;
              const st = mastery[card.id];
              const pInfo = paperById(card.paper);
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => {
                    setCurrentIdx(idx);
                    setIsFlipped(false);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`w-full text-left flex flex-wrap items-center justify-between gap-3 py-3 px-2.5 rounded-lg transition-colors cursor-pointer ${
                    isCurrent ? 'bg-subtle' : 'hover:bg-subtle/50'
                  }`}
                >
                  <div className="flex flex-1 items-center gap-3 min-w-0">
                    <span className="font-mono text-xs font-semibold text-accent-text w-14 shrink-0 tabular-nums">
                      {pInfo?.short || card.paper.toUpperCase()} · {card.chapterNumber}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-ink truncate">{card.concept}</p>
                      <p className="font-mono text-xs text-muted truncate">
                        {card.chapterName} · {card.reference}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`font-mono text-xs shrink-0 ${
                      st === 'mastered'
                        ? 'text-positive'
                        : st === 'review'
                          ? 'text-accent-text'
                          : 'text-muted'
                    }`}
                  >
                    {st === 'mastered' ? 'Mastered' : st === 'review' ? 'Review' : 'Unseen'}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
