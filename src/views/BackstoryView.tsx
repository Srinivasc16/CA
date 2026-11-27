import { Bookmark, Search, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { DESKS, dealType, paperById } from '../data/papers.ts';
import { STORYLINES, storyMatches } from '../data/storylines.ts';
import {
  BS_ITEM_KEY,
  apiFetch,
  apiJson,
  fmtDate,
  loadNews,
  readNdjson,
  timeAgo,
} from '../lib/api.ts';
import {
  getSavedItems,
  hydrateSavedItems,
  subscribeSavedItems,
  toggleSavedItem,
  type SavedBackstoryItem,
} from '../lib/savedItems.ts';
import type {
  BackstoryRecord,
  NewsItem,
  NewsResponse,
  RecentBackstoryItem,
  Storyline,
  TimelineEntry,
} from '../types.ts';

const BS_KEY_RE = /^[a-f0-9]{24}$/;

interface ExplainerData {
  savePayload: Omit<SavedBackstoryItem, 'savedAt'>;
  storyKey?: string;
  eyebrow: string;
  title: string;
  meta: string;
  link?: string;
  oneLine: string;
  background: string;
  timeline: TimelineEntry[];
  players: Array<{ name: string; role: string }>;
  glossary: Array<{ term: string; meaning?: string; definition?: string }>;
  twist?: string;
  why: string;
  watch?: string[];
  concepts: string[];
  question: string;
  solution?: string;
  paper: string;
  related?: NewsItem[];
  note: string;
}

function ExplainerPanel({
  data,
  streaming,
  isSaved,
  onToggleSave,
  onClose,
  onOpenRelated,
}: {
  data: ExplainerData;
  streaming?: boolean;
  isSaved: boolean;
  onToggleSave: (payload: Omit<SavedBackstoryItem, 'savedAt'>) => void;
  onClose: () => void;
  onOpenRelated: (item: NewsItem) => void;
}) {
  const [copied, setCopied] = useState(false);
  const [showSolution, setShowSolution] = useState(true);
  const [fetchedSolution, setFetchedSolution] = useState('');
  const [solving, setSolving] = useState(false);
  const [solveError, setSolveError] = useState<string | null>(null);
  const solveAbortRef = useRef<AbortController | null>(null);

  const paper = paperById(data.paper);
  const paras = (data.background || '')
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  const effectiveSolution = (data.solution || fetchedSolution || '').trim();

  async function requestSolution() {
    if (!data.question.trim()) return;
    solveAbortRef.current?.abort();
    const controller = new AbortController();
    solveAbortRef.current = controller;

    setSolving(true);
    setSolveError(null);
    setFetchedSolution('');
    setShowSolution(true);

    try {
      const res = await apiFetch('/api/backstory/solve', {
        method: 'POST',
        body: JSON.stringify({
          key: data.storyKey,
          title: data.title,
          oneLine: data.oneLine,
          concepts: data.concepts,
          paper: data.paper,
          question: data.question,
        }),
        signal: controller.signal,
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      let streamed = '';
      for await (const msg of readNdjson<{
        type: string;
        text?: string;
        solution?: string;
        message?: string;
      }>(res, controller.signal)) {
        if (msg.type === 'delta' && msg.text) {
          streamed += msg.text;
          setFetchedSolution(streamed);
        } else if (msg.type === 'done' && msg.solution) {
          streamed = msg.solution;
          setFetchedSolution(msg.solution);
        } else if (msg.type === 'error') {
          throw new Error(msg.message || 'Could not generate solution right now.');
        }
      }
      if (!streamed.trim() && !controller.signal.aborted) {
        throw new Error('Could not generate a solution right now.');
      }
    } catch (err) {
      if (controller.signal.aborted) return;
      setSolveError(
        err instanceof Error && err.message ? err.message : 'Could not load solution right now.',
      );
    } finally {
      if (!controller.signal.aborted) {
        setSolving(false);
      }
    }
  }

  useEffect(() => {
    setFetchedSolution('');
    setSolveError(null);
    setSolving(false);
    setShowSolution(true);
    return () => {
      solveAbortRef.current?.abort();
    };
  }, [data.title, data.question]);

  useEffect(() => {
    if (streaming || !data.question.trim() || data.solution?.trim()) return;
    requestSolution();
    return () => {
      solveAbortRef.current?.abort();
    };
  }, [streaming, data.storyKey, data.title, data.question, data.solution]);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <article className="rounded-2xl border border-line bg-surface surface-card p-5 sm:p-8 space-y-7 min-w-0 overflow-hidden break-words [overflow-wrap:anywhere]">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0 flex-1 space-y-1.5">
          <div className="flex flex-wrap items-center gap-2.5 text-xs">
            <span className="font-medium text-accent-text">{data.eyebrow}</span>
            {streaming && (
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-accent-text">
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                Streaming details…
              </span>
            )}
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-ink leading-tight [text-wrap:balance]">
            {data.title}
          </h2>
          <p className="text-xs text-muted">
            {data.meta}
            {data.link && (
              <>
                {' · '}
                <a
                  href={data.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent-text font-medium hover:underline"
                >
                  Read original ↗
                </a>
              </>
            )}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {!streaming && (
            <button
              type="button"
              aria-pressed={isSaved}
              onClick={() => onToggleSave(data.savePayload)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap cursor-pointer ${
                isSaved
                  ? 'border-accent/40 bg-accent-soft text-accent-text'
                  : 'border-line text-ink hover:border-line-strong hover:bg-subtle'
              }`}
            >
              <Bookmark size={13} className={isSaved ? 'fill-current' : ''} />
              <span>{isSaved ? 'Saved' : 'Save'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={onClose}
            aria-label="Close backstory"
            className="w-8 h-8 rounded-lg border border-line flex items-center justify-center text-ink-2 hover:text-ink hover:bg-subtle transition-colors shrink-0 cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>
      </header>

      {data.oneLine && (
        <p className="border-y border-line py-4 font-serif text-xl sm:text-[22px] leading-snug text-ink">
          {data.oneLine}
        </p>
      )}

      <div className="grid gap-8 lg:grid-cols-[1.65fr_1fr]">
        <div className="space-y-7 min-w-0">
          {paras.length > 0 && (
            <section className="space-y-3">
              <h3 className="text-xs font-semibold text-muted">How we got here</h3>
              {paras.map((p, idx) => (
                <p key={idx} className="text-[15px] leading-relaxed text-ink-2">
                  {p}
                </p>
              ))}
            </section>
          )}

          {data.timeline.length > 0 && (
            <section className="space-y-3">
              <h3 className="text-xs font-semibold text-muted">Timeline</h3>
              <ol className="divide-y divide-line border-y border-line">
                {data.timeline.map((t, idx) => {
                  const isLast = idx === data.timeline.length - 1;
                  return (
                    <li
                      key={idx}
                      className="grid grid-cols-1 sm:grid-cols-[120px_1fr] gap-1.5 sm:gap-4 py-3.5"
                    >
                      <span
                        className={`font-mono text-xs pt-0.5 tabular-nums ${
                          isLast ? 'text-accent-text font-semibold' : 'text-muted'
                        }`}
                      >
                        {t.when}
                      </span>
                      <div>
                        {t.title && (
                          <strong className="block font-serif text-base font-bold text-ink">
                            {t.title}
                          </strong>
                        )}
                        <p className="text-sm leading-relaxed text-ink-2">
                          {t.event || t.text}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </section>
          )}

          {data.twist && (
            <div className="rounded-xl bg-subtle/70 border border-line p-4 space-y-1">
              <span className="text-xs font-medium text-accent-text">
                What today’s headline adds
              </span>
              <p className="text-[15px] font-medium leading-relaxed text-ink">{data.twist}</p>
            </div>
          )}

          {data.why && (
            <section className="space-y-1.5">
              <h3 className="text-xs font-semibold text-muted">Why it matters</h3>
              <p className="text-[15px] leading-relaxed text-ink-2">{data.why}</p>
            </section>
          )}

          {data.related && data.related.length > 0 && (
            <section className="space-y-2.5 pt-4 border-t border-line">
              <h3 className="text-xs font-semibold text-muted">In the news now</h3>
              <ul className="space-y-2.5">
                {data.related.map((r, idx) => (
                  <li key={idx} className="text-sm">
                    <a
                      href={r.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-ink hover:underline"
                    >
                      {r.title}
                    </a>{' '}
                    <span className="text-xs text-muted">
                      {r.source} · {timeAgo(r.publishedAt)}
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenRelated(r)}
                      className="ml-2 text-xs font-semibold text-accent-text hover:underline cursor-pointer"
                    >
                      Backstory →
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        {/* Clean hairline-divided sidebar — no triple stacked boxes */}
        <aside className="space-y-6 lg:border-l lg:border-line lg:pl-7">
          {data.players.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-xs font-semibold text-muted">Key players</h3>
              <ul className="space-y-3">
                {data.players.map((p, idx) => (
                  <li key={idx} className="text-sm">
                    <strong className="block font-semibold text-ink">{p.name}</strong>
                    <span className="text-xs text-muted">{p.role}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {data.glossary.length > 0 && (
            <div className="space-y-3 pt-5 border-t border-line">
              <h3 className="text-xs font-semibold text-muted">Jargon buster</h3>
              <dl className="space-y-2.5 text-sm">
                {data.glossary.map((g, idx) => (
                  <div key={idx}>
                    <dt className="font-semibold text-ink">{g.term}</dt>
                    <dd className="text-xs leading-relaxed text-ink-2">
                      {g.meaning || g.definition || ''}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          {data.watch && data.watch.length > 0 && (
            <div className="space-y-3 pt-5 border-t border-line">
              <h3 className="text-xs font-semibold text-muted">What to watch</h3>
              <ul className="space-y-2 text-sm text-ink-2">
                {data.watch.map((w, idx) => (
                  <li key={idx} className="flex gap-2">
                    <span className="text-accent" aria-hidden="true">
                      →
                    </span>
                    <span>{w}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>

      {/* Quiz Angle Callout */}
      {(paper || data.concepts.length > 0 || data.question || !streaming) && (
        <div className="rounded-xl bg-grid-dark border border-[#1e293b] dark:border-line text-[#f8fafc] p-5 sm:p-6 space-y-4 min-w-0 overflow-hidden">
          <p className="text-xs font-medium text-orange-400">Quiz angle</p>

          {data.concepts.length > 0 && (
            <p className="text-xs text-slate-300 font-mono break-words">
              {data.concepts.join(' · ')}
            </p>
          )}

          {data.question && (
            <blockquote className="font-serif text-lg sm:text-xl leading-snug text-white">
              {data.question}
            </blockquote>
          )}

          {data.question && (effectiveSolution || solving || solveError) && (
            <div className="pt-4 border-t border-white/10 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-orange-400">
                  {solving && !effectiveSolution ? 'Preparing solution…' : 'Model solution'}
                </span>
                {effectiveSolution && !solving && (
                  <button
                    type="button"
                    onClick={() => setShowSolution((v) => !v)}
                    className="text-xs text-slate-300 hover:text-white transition-colors cursor-pointer"
                  >
                    {showSolution ? 'Hide' : 'Show'}
                  </button>
                )}
              </div>

              {solveError ? (
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-red-300">
                  <span>{solveError}</span>
                  <button
                    type="button"
                    onClick={requestSolution}
                    className="px-2.5 py-1 rounded border border-white/25 text-white hover:bg-white/10 font-semibold cursor-pointer"
                  >
                    Retry
                  </button>
                </div>
              ) : solving && !effectiveSolution ? (
                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <span className="w-3.5 h-3.5 rounded-full border-2 border-white/25 border-t-orange-400 animate-spin" />
                  <span>Drafting concise CA Final model answer…</span>
                </div>
              ) : showSolution ? (
                <p className="text-sm leading-relaxed text-slate-200 whitespace-pre-wrap">
                  {effectiveSolution}
                </p>
              ) : null}
            </div>
          )}

          <div className="flex flex-wrap gap-2.5 pt-2">
            {paper && (
              <a
                href={`#/quiz?paper=${paper.id}`}
                className="px-4 py-2 rounded-lg bg-accent text-white text-sm font-semibold hover:bg-accent-hover transition-colors"
              >
                Practise {paper.name} →
              </a>
            )}
            {!streaming && (
              <button
                type="button"
                onClick={handleCopy}
                className="px-4 py-2 rounded-lg border border-white/25 text-white text-sm font-medium hover:bg-white/10 transition-colors cursor-pointer"
              >
                {copied ? 'Link copied' : 'Copy link'}
              </button>
            )}
          </div>
        </div>
      )}

      <p className="text-xs text-muted">{data.note}</p>
    </article>
  );
}

export function BackstoryView({
  segments,
  hashSearch,
}: {
  segments: string[];
  hashSearch: string;
}) {
  const [, a, b] = segments;
  const params = new URLSearchParams(hashSearch);

  const initialTab =
    a === 'saga' ? 'sagas' : a && BS_KEY_RE.test(a) ? 'recent' : 'live';

  const [tab, setTab] = useState<'live' | 'sagas' | 'recent'>(initialTab);
  const [deskId, setDeskId] = useState('all');
  const [query, setQuery] = useState('');
  const [shownCount, setShownCount] = useState(24);
  const [news, setNews] = useState<NewsResponse | null>(null);
  const [recentItems, setRecentItems] = useState<RecentBackstoryItem[] | null>(null);
  const [savedIds, setSavedIds] = useState<Set<string>>(
    () => new Set(getSavedItems().map((x) => x.id)),
  );

  function handleToggleSave(payload: Omit<SavedBackstoryItem, 'savedAt'>) {
    const res = toggleSavedItem(payload);
    setSavedIds(new Set(res.items.map((x) => x.id)));
  }

  const [panelState, setPanelState] = useState<
    | { kind: 'closed' }
    | { kind: 'loading'; title: string; source?: string; category?: string; msg?: string }
    | { kind: 'error'; title: string; message: string; retryItem?: NewsItem }
    | { kind: 'ready'; data: ExplainerData; streaming?: boolean }
  >({ kind: 'closed' });

  const abortRef = useRef<AbortController | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);

  function scrollToPanel() {
    requestAnimationFrame(() => {
      panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  function closePanel() {
    abortRef.current?.abort();
    setPanelState({ kind: 'closed' });
    if (a || hashSearch || window.location.hash !== '#/backstory') {
      window.location.hash = '#/backstory';
    }
  }

  function buildExplainerData(
    item: NewsItem,
    story: BackstoryRecord['story'],
    key: string,
  ): ExplainerData {
    const angle = story?.quizAngle || { paper: 'ibs', concepts: [], question: '' };
    const title = story?.headline || item.title;
    const eyebrow = `Backstory · ${item.category || 'News'}`;
    const meta = [item.source, item.publishedAt ? fmtDate(item.publishedAt, false) : null]
      .filter(Boolean)
      .join(' · ');
    const href = key ? `#/backstory/${key}` : '#/backstory';

    return {
      savePayload: {
        id: `backstory:live:${key || title.toLowerCase().slice(0, 48)}`,
        kind: 'backstory',
        subKind: 'live',
        title,
        eyebrow,
        meta,
        summary: story?.storyInOneLine || item.summary || '',
        href,
        externalLink: item.link,
        paper: angle.paper || 'ibs',
        newsItem: item,
      },
      storyKey: key || undefined,
      eyebrow,
      title,
      meta,
      link: item.link,
      oneLine: story?.storyInOneLine || '',
      background: story?.background || '',
      timeline: (Array.isArray(story?.timeline) ? story.timeline : [])
        .filter((t): t is { when: string; event: string } => Boolean(t && (t.when || t.event)))
        .map((t) => ({ when: t.when || '', text: t.event || '' })),
      players: (Array.isArray(story?.keyPlayers) ? story.keyPlayers : []).filter(
        (p): p is { name: string; role: string } => Boolean(p && (p.name || p.role)),
      ),
      glossary: (Array.isArray(story?.glossary) ? story.glossary : []).filter(
        (g): g is { term: string; meaning: string } => Boolean(g && g.term),
      ),
      twist: story?.latestTwist,
      why: story?.whyItMatters || '',
      watch: Array.isArray(story?.whatToWatch) ? story.whatToWatch.filter(Boolean) : [],
      concepts: Array.isArray(angle.concepts) ? angle.concepts.filter(Boolean) : [],
      question: angle.question || '',
      solution: angle.solution || '',
      paper: angle.paper || 'ibs',
      note: 'AI-written explainer based on the headline and well-established history. Check key facts against original reporting.',
    };
  }

  function presentStoryRecord(rec: BackstoryRecord) {
    const item = rec.item || ({} as NewsItem);
    const story = rec.story;
    if (rec.key && window.location.hash !== `#/backstory/${rec.key}`) {
      window.history.replaceState(null, '', `#/backstory/${rec.key}`);
    }
    setPanelState((prev) => {
      const wasStreaming = prev.kind === 'ready' && Boolean(prev.streaming);
      if (!wasStreaming) scrollToPanel();
      return {
        kind: 'ready',
        streaming: false,
        data: buildExplainerData(item, story, rec.key || ''),
      };
    });
  }

  function presentSaga(saga: Storyline, newsData: NewsResponse | null) {
    const targetHash = `#/backstory/saga/${saga.id}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    const allPool = newsData ? [...newsData.items, ...(newsData.archiveItems || [])] : [];
    const related = allPool.filter((i) => storyMatches(saga, i)).slice(0, 4);
    const eyebrow = `Landmark storyline · ${saga.kind}`;
    setPanelState({
      kind: 'ready',
      data: {
        savePayload: {
          id: `backstory:saga:${saga.id}`,
          kind: 'backstory',
          subKind: 'saga',
          title: saga.title,
          eyebrow,
          meta: saga.span,
          summary: saga.oneLine,
          href: `#/backstory/saga/${saga.id}`,
          paper: saga.paper,
        },
        eyebrow,
        title: saga.title,
        meta: saga.span,
        oneLine: saga.oneLine,
        background: saga.tagline,
        timeline: saga.chapters,
        players: saga.players,
        glossary: saga.glossary,
        why: saga.whyItMatters,
        concepts: saga.concepts,
        question: saga.question,
        solution: saga.solution || '',
        paper: saga.paper,
        related,
        note: 'Curated timeline. Verify latest filings before quoting figures in an exam.',
      },
    });
    scrollToPanel();
  }

  async function explainItem(item: NewsItem) {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setPanelState({
      kind: 'loading',
      title: item.title,
      source: item.source,
      category: item.category,
      msg: 'Tracing the earlier chapters of this story…',
    });
    scrollToPanel();

    try {
      const res = await apiFetch('/api/backstory', {
        method: 'POST',
        body: JSON.stringify(item),
        signal: controller.signal,
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      let gotStory = false;
      for await (const msg of readNdjson<{
        type: string;
        message?: string;
        key?: string;
        item?: NewsItem;
        story?: BackstoryRecord['story'];
        at?: string;
      }>(res, controller.signal)) {
        if (msg.type === 'status' && msg.message) {
          setPanelState((prev) =>
            prev.kind === 'loading' ? { ...prev, msg: msg.message } : prev,
          );
        } else if (msg.type === 'partial' && msg.story) {
          setPanelState({
            kind: 'ready',
            streaming: true,
            data: buildExplainerData(msg.item || item, msg.story, ''),
          });
        } else if (msg.type === 'story' && msg.story) {
          gotStory = true;
          presentStoryRecord({
            key: msg.key || '',
            item: msg.item || item,
            story: msg.story,
            at: msg.at || new Date().toISOString(),
          });
        } else if (msg.type === 'error') {
          throw new Error(msg.message || 'Backstory generation failed');
        }
      }
      if (!gotStory && !controller.signal.aborted) {
        throw new Error('The backstory service did not return a story.');
      }
    } catch (err) {
      if (controller.signal.aborted) return;
      setPanelState({
        kind: 'error',
        title: 'Couldn’t trace this story right now',
        message:
          err instanceof Error && err.message
            ? err.message
            : 'The backstory service didn’t respond. Try again in a moment.',
        retryItem: item,
      });
    }
  }

  useEffect(() => {
    return subscribeSavedItems((items) => {
      setSavedIds(new Set(items.map((x) => x.id)));
    });
  }, []);

  useEffect(() => {
    let active = true;
    const activeSaga = a === 'saga' && b ? STORYLINES.find((s) => s.id === b) || null : null;
    if (a === 'saga') {
      setTab('sagas');
      if (activeSaga) {
        presentSaga(activeSaga, news);
      }
    }

    loadNews()
      .then((d) => {
        if (!active) return;
        setNews(d);
        if (activeSaga) {
          const allPool = [...d.items, ...(d.archiveItems || [])];
          const related = allPool.filter((i) => storyMatches(activeSaga, i)).slice(0, 4);
          setPanelState((prev) => {
            if (
              prev.kind !== 'ready' ||
              prev.data.savePayload.id !== `backstory:saga:${activeSaga.id}`
            ) {
              return prev;
            }
            return { ...prev, data: { ...prev.data, related } };
          });
        }
      })
      .catch(() => null);

    if (a && BS_KEY_RE.test(a)) {
      setPanelState({ kind: 'loading', title: 'Opening backstory…' });
      apiJson<BackstoryRecord>(`/api/backstory/${a}`)
        .then((rec) => {
          if (active) presentStoryRecord(rec);
        })
        .catch(async () => {
          if (!active) return;
          const targetId = `backstory:live:${a}`;
          const isMatch = (x: ReturnType<typeof getSavedItems>[number]): x is SavedBackstoryItem =>
            x.id === targetId && x.kind === 'backstory' && Boolean(x.newsItem?.title);
          let match: SavedBackstoryItem | undefined = getSavedItems().find(isMatch);
          if (!match) {
            const hydrated = await hydrateSavedItems().catch(() => getSavedItems());
            if (!active) return;
            match = hydrated.find(isMatch);
          }
          if (match?.newsItem) {
            explainItem(match.newsItem);
            return;
          }
          setPanelState({
            kind: 'error',
            title: 'Backstory not found',
            message: 'Pick a headline below to explain it again.',
          });
        });
    } else if (params.get('explain')) {
      try {
        const rawStored = sessionStorage.getItem(BS_ITEM_KEY);
        if (rawStored) sessionStorage.removeItem(BS_ITEM_KEY);
        const stored = JSON.parse(rawStored || 'null') as NewsItem | null;
        if (stored?.title) {
          explainItem(stored);
        } else {
          window.location.hash = '#/backstory';
        }
      } catch {
        window.location.hash = '#/backstory';
      }
    } else if (!a) {
      setPanelState({ kind: 'closed' });
    }

    return () => {
      active = false;
      abortRef.current?.abort();
    };
  }, [a, b, hashSearch]);

  useEffect(() => {
    if (tab !== 'recent') return;
    setRecentItems(null);
    apiJson<{ items: RecentBackstoryItem[] }>('/api/backstory/recent')
      .then((res) => setRecentItems(res.items))
      .catch(() => setRecentItems([]));
  }, [tab]);

  const activeDesk = DESKS.find((d) => d.id === deskId) || DESKS[0];
  const allNewsPool = [...(news?.items || []), ...(news?.archiveItems || [])];
  const filteredNews = allNewsPool.filter((i) => {
    if (activeDesk.cats && !activeDesk.cats.includes(i.category)) return false;
    if (query.trim()) {
      const q = query.toLowerCase();
      if (!`${i.title} ${i.summary} ${i.source}`.toLowerCase().includes(q)) return false;
    }
    return true;
  });

  return (
    <section className="space-y-7">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] text-accent-text mb-2">
            <span className="h-px w-5 bg-accent" aria-hidden="true" />
            <span>The story so far</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-ink [text-wrap:balance]">
            Backstory
          </h1>
          <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-ink-2">
            Pick a headline to see how it began: dated timeline, key players, plain-English jargon
            and the CA Final quiz angle.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href="#/saved"
            className="px-3.5 py-2 rounded-xl border border-line bg-surface text-xs font-semibold text-ink hover:bg-subtle transition-colors whitespace-nowrap"
          >
            Saved ({savedIds.size})
          </a>
          <a
            href="#/news"
            className="px-3.5 py-2 rounded-xl border border-line-strong text-xs font-semibold text-ink hover:bg-subtle transition-colors whitespace-nowrap"
          >
            Newsroom →
          </a>
        </div>
      </div>

      <div ref={panelRef} aria-live="polite" className="scroll-mt-24">
        {panelState.kind === 'loading' && (
          <article className="rounded-2xl border border-line bg-surface surface-card p-6 md:p-8 space-y-5">
            {panelState.category && (
              <p className="text-xs font-medium text-accent-text">
                Backstory · {panelState.category}
              </p>
            )}
            <h2 className="font-serif text-2xl font-bold text-ink">{panelState.title}</h2>
            {panelState.source && <p className="text-xs text-muted">{panelState.source}</p>}
            <div className="flex items-center gap-3 text-sm text-ink-2">
              <div className="w-5 h-5 rounded-full border-2 border-line border-t-accent animate-spin" />
              <span>{panelState.msg || 'Tracing the earlier chapters…'}</span>
            </div>
            <div className="space-y-2.5 pt-2">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="h-8 rounded-lg bg-subtle animate-pulse" />
              ))}
            </div>
          </article>
        )}

        {panelState.kind === 'error' && (
          <div className="rounded-2xl border border-line bg-surface surface-card p-8 text-center space-y-3">
            <h3 className="font-serif text-2xl font-bold text-ink">{panelState.title}</h3>
            <p className="text-sm text-ink-2 max-w-md mx-auto">{panelState.message}</p>
            <div className="flex justify-center gap-3 pt-2">
              {panelState.retryItem && (
                <button
                  type="button"
                  onClick={() => explainItem(panelState.retryItem!)}
                  className="px-4 py-2 rounded-lg bg-accent text-white text-sm font-semibold hover:bg-accent-hover cursor-pointer"
                >
                  Try again
                </button>
              )}
              <button
                type="button"
                onClick={closePanel}
                className="px-4 py-2 rounded-lg border border-line-strong text-ink text-sm font-semibold hover:bg-subtle cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        )}

        {panelState.kind === 'ready' && (
          <ExplainerPanel
            data={panelState.data}
            streaming={panelState.streaming}
            isSaved={savedIds.has(panelState.data.savePayload.id)}
            onToggleSave={handleToggleSave}
            onClose={closePanel}
            onOpenRelated={(item) => explainItem(item)}
          />
        )}
      </div>

      {/* Tabs */}
      <div
        role="tablist"
        aria-label="Backstory sources"
        className="flex flex-wrap gap-1 border-b border-line"
      >
        {(
          [
            ['live', 'Explain a live headline'],
            ['sagas', 'Landmark storylines'],
            ['recent', 'Recently explained'],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            onClick={() => setTab(id)}
            className={`px-4 py-2.5 text-sm font-semibold border-b-2 -mb-px transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              tab === id
                ? 'border-accent text-ink'
                : 'border-transparent text-muted hover:text-ink'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === 'live' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-2.5">
            <div className="relative flex-1">
              <Search
                size={15}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setShownCount(24);
                }}
                aria-label="Search headlines"
                placeholder="Find a headline: merger, demerger, RBI, tariff, OpenAI…"
                className="w-full rounded-xl border border-line bg-surface pl-9 pr-4 py-2 text-sm text-ink placeholder:text-muted focus:border-accent focus:outline-none"
              />
            </div>

            <select
              aria-label="Filter by desk"
              value={deskId}
              onChange={(e) => {
                setDeskId(e.target.value);
                setShownCount(24);
              }}
              className="rounded-xl border border-line bg-surface px-3.5 py-2 text-sm font-medium text-ink focus:border-accent focus:outline-none"
            >
              {DESKS.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.label}
                </option>
              ))}
            </select>
          </div>

          {!news ? (
            <div className="space-y-2">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="h-14 rounded-xl bg-subtle animate-pulse" />
              ))}
            </div>
          ) : filteredNews.length === 0 ? (
            <p className="py-10 text-center text-sm text-muted">No headlines match.</p>
          ) : (
            <div className="rounded-2xl border border-line bg-surface surface-card divide-y divide-line overflow-hidden">
              {filteredNews.slice(0, shownCount).map((item, idx) => {
                const deal = dealType(item.category, item.title);
                return (
                  <div
                    key={`${item.title}-${idx}`}
                    className="grid sm:grid-cols-[140px_1fr_auto] items-center gap-3 py-3.5 px-4 hover:bg-subtle/40 transition-colors"
                  >
                    <span className="font-mono text-xs text-accent-text font-medium truncate">
                      {item.category}
                    </span>
                    <div className="min-w-0">
                      <p className="text-[15px] font-semibold text-ink leading-snug">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-xs text-muted">
                        {[item.source, timeAgo(item.publishedAt), deal].filter(Boolean).join(' · ')}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => explainItem(item)}
                      className="justify-self-start sm:justify-self-end px-3.5 py-1.5 rounded-lg border border-line-strong text-xs font-semibold text-ink hover:bg-subtle transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Backstory →
                    </button>
                  </div>
                );
              })}

              {filteredNews.length > shownCount && (
                <div className="flex justify-center pt-5">
                  <button
                    type="button"
                    onClick={() => setShownCount((c) => c + 24)}
                    className="px-4 py-2 rounded-lg border border-line-strong text-xs font-semibold text-ink hover:bg-subtle transition-colors cursor-pointer"
                  >
                    Show more ({filteredNews.length - shownCount})
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {tab === 'sagas' && (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {STORYLINES.map((saga) => {
            const liveMatches = allNewsPool.filter((i) => storyMatches(saga, i)).length;
            const sagaSaveId = `backstory:saga:${saga.id}`;
            const isSagaSaved = savedIds.has(sagaSaveId);
            return (
              <div
                key={saga.id}
                className="flex flex-col gap-2.5 rounded-2xl border border-line bg-surface surface-card p-5 hover:border-line-strong transition-colors"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-medium text-accent-text">{saga.kind}</span>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-muted tabular-nums">{saga.span}</span>
                    <button
                      type="button"
                      aria-label={isSagaSaved ? `Remove ${saga.title} from saved` : `Save ${saga.title}`}
                      aria-pressed={isSagaSaved}
                      onClick={() =>
                        handleToggleSave({
                          id: sagaSaveId,
                          kind: 'backstory',
                          subKind: 'saga',
                          title: saga.title,
                          eyebrow: `Landmark storyline · ${saga.kind}`,
                          meta: saga.span,
                          summary: saga.oneLine,
                          href: `#/backstory/saga/${saga.id}`,
                          paper: saga.paper,
                        })
                      }
                      className={`p-1 rounded-md transition-colors cursor-pointer ${
                        isSagaSaved
                          ? 'text-accent-text bg-accent-soft'
                          : 'text-muted hover:text-ink'
                      }`}
                    >
                      <Bookmark size={14} className={isSagaSaved ? 'fill-current' : ''} />
                    </button>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => presentSaga(saga, news)}
                  className="text-left flex-1 flex flex-col gap-2 cursor-pointer"
                >
                  <h3 className="font-serif text-xl font-bold text-ink">{saga.title}</h3>
                  <p className="text-sm leading-relaxed text-ink-2">{saga.tagline}</p>
                  <div className="mt-auto pt-3 flex items-center justify-between text-xs text-muted w-full border-t border-line">
                    <span className="tabular-nums">{saga.chapters.length} chapters</span>
                    {liveMatches > 0 && (
                      <span className="font-semibold text-positive tabular-nums">
                        {liveMatches} in news now
                      </span>
                    )}
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      )}

      {tab === 'recent' && (
        <div>
          {recentItems === null ? (
            <div className="rounded-2xl border border-line bg-surface surface-card p-8 text-center text-sm text-muted">
              Loading recently explained stories…
            </div>
          ) : recentItems.length === 0 ? (
            <p className="py-10 text-center text-sm text-muted">
              No backstories yet. Pick a live headline to explain the first one.
            </p>
          ) : (
            <div className="rounded-2xl border border-line bg-surface surface-card divide-y divide-line overflow-hidden">
              {recentItems.map((r) => {
                const recentSaveId = `backstory:live:${r.key}`;
                const isRecentSaved = savedIds.has(recentSaveId);
                return (
                  <div
                    key={r.key}
                    className="grid sm:grid-cols-[140px_1fr_auto] items-center gap-3 py-3.5 px-4 hover:bg-subtle/40 transition-colors"
                  >
                    <span className="font-mono text-xs text-accent-text font-medium truncate">
                      {r.category}
                    </span>
                    <a href={`#/backstory/${r.key}`} className="min-w-0">
                      <p className="text-[15px] font-semibold text-ink leading-snug hover:underline">
                        {r.title}
                      </p>
                      <p className="mt-0.5 text-xs text-muted">
                        {r.source} · explained {timeAgo(r.at)}
                      </p>
                    </a>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        aria-label={isRecentSaved ? `Remove ${r.title} from saved` : `Save ${r.title}`}
                        aria-pressed={isRecentSaved}
                        onClick={() =>
                          handleToggleSave({
                            id: recentSaveId,
                            kind: 'backstory',
                            subKind: 'live',
                            title: r.title,
                            eyebrow: `Backstory · ${r.category || 'News'}`,
                            meta: r.source,
                            summary: '',
                            href: `#/backstory/${r.key}`,
                          })
                        }
                        className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                          isRecentSaved
                            ? 'text-accent-text bg-accent-soft'
                            : 'text-muted hover:text-ink hover:bg-subtle'
                        }`}
                      >
                        <Bookmark size={14} className={isRecentSaved ? 'fill-current' : ''} />
                      </button>
                      <a
                        href={`#/backstory/${r.key}`}
                        className="px-3 py-1.5 rounded-lg border border-line-strong text-xs font-semibold text-ink hover:bg-subtle transition-colors whitespace-nowrap"
                      >
                        Read →
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
