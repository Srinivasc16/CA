import { Trash2 } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { getChaptersForPaper } from '../data/flashcards.ts';
import { PAPERS, paperById } from '../data/papers.ts';
import {
  DOUBT_ITEM_KEY,
  apiFetch,
  apiJson,
  fmtDate,
  loadNews,
  readNdjson,
  timeAgo,
} from '../lib/api.ts';
import {
  clearCloudDoubts,
  deleteCloudDoubt,
  getCloudDoubts,
  isCloudSignedIn,
  saveCloudDoubt,
  subscribeAuth,
  subscribeCloudDoubts,
} from '../lib/cloudSync.ts';
import type { DoubtMode, DoubtRecord, NewsItem } from '../types.ts';

const CONCEPT_STARTERS: Array<{ paper: string; prompt: string; label: string }> = [
  {
    paper: 'fr',
    label: 'Covenant breach & post-year-end waiver',
    prompt:
      'A company breached a long-term bank loan DSCR covenant on 31 March, and the bank issued a formal waiver on 5 April before Board approval. How should I address classification under Ind AS 1 and disclosure under Ind AS 10?',
  },
  {
    paper: 'ibs',
    label: 'Demerger: Ind AS fair value vs s.2(35)',
    prompt:
      'In a corporate demerger, Ind AS requires fair-value accounting in the resulting entity while Income-tax Act, 2025 s.2(35) [ex-2(19AA)] requires transfer at book values. How do I address both laws without losing tax neutrality or failing Ind AS/GST?',
  },
  {
    paper: 'dt',
    label: 'Income-tax Act, 2025 (Tax Year & MAT s.206)',
    prompt:
      'For Tax Year 2026–27 under the Income-tax Act, 2025, how do I address the transition from 1961 AY/PY to unified Tax Year s.3, Master TDS Table s.393, and the 2026 14% MAT / 25% MAT credit cap?',
  },
  {
    paper: 'audit',
    label: 'Management refuses bank confirmation',
    prompt:
      'During a statutory audit, management asks me not to send an external balance confirmation to a key lender citing confidentiality. How should I properly address this situation under SA 505, SA 240, and SA 705?',
  },
  {
    paper: 'idt',
    label: 'Supplier defaulted on GSTR-3B (Rule 37A)',
    prompt:
      'An invoice appeared in my GSTR-2B, ITC was availed, but the supplier has still not filed GSTR-3B by 30 September. How should I address reversal, interest, and re-availment under GST law?',
  },
];

const NEWS_STARTERS: Array<{ paper: string; prompt: string; label: string }> = [
  {
    paper: 'ibs',
    label: 'RBI restriction on fintech / NBFC arm',
    prompt:
      'RBI just barred a payments/NBFC subsidiary from onboarding new customers due to KYC and governance gaps. How should management, the statutory auditor, and the board properly address this situation across regulatory, Ind AS impairment, and SEBI LODR disclosures?',
  },
  {
    paper: 'afm',
    label: 'Rapid rate hike hits bank bond portfolio',
    prompt:
      'Central bank rate hikes caused steep mark-to-market losses in a bank’s Held-to-Maturity treasury book and triggered deposit outflows. How should treasury and risk teams properly address ALM duration gaps, liquidity, and disclosures?',
  },
  {
    paper: 'ibs',
    label: 'Antitrust divestment order in mega-merger',
    prompt:
      'The competition regulator raised horizontal overlap concerns in a large M&A deal and asked for structural divestments. How should deal teams address remedies, gun-jumping risks, and valuation adjustments?',
  },
];

export function DoubtsView({ hashSearch }: { hashSearch: string }) {
  const [mode, setMode] = useState<DoubtMode>('concept');
  const [paper, setPaper] = useState<string>('fr');
  const [chapterName, setChapterName] = useState<string>('');
  const [prompt, setPrompt] = useState<string>('');

  const [newsItems, setNewsItems] = useState<NewsItem[]>([]);
  const [newsQuery, setNewsQuery] = useState<string>('');
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);
  const [newsLoading, setNewsLoading] = useState<boolean>(false);

  const [resolving, setResolving] = useState<boolean>(false);
  const [streamingDoubt, setStreamingDoubt] = useState<boolean>(false);
  const [statusMsg, setStatusMsg] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [activeDoubt, setActiveDoubt] = useState<DoubtRecord | null>(null);
  const [history, setHistory] = useState<DoubtRecord[]>([]);
  const [confirmClearAll, setConfirmClearAll] = useState<boolean>(false);

  const abortRef = useRef<AbortController | null>(null);
  const outputRef = useRef<HTMLDivElement | null>(null);

  function scrollToOutput() {
    requestAnimationFrame(() => {
      outputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  const chapters = useMemo(() => getChaptersForPaper(paper), [paper]);

  useEffect(() => {
    const refreshDoubts = () => {
      if (isCloudSignedIn()) {
        setHistory(getCloudDoubts() || []);
        return;
      }
      apiJson<{ items: DoubtRecord[] }>('/api/doubts')
        .then((res) => {
          if (!isCloudSignedIn() && Array.isArray(res.items)) {
            setHistory(res.items);
          }
        })
        .catch(() => {});
    };

    refreshDoubts();
    const unsubCloud = subscribeCloudDoubts(() => {
      if (isCloudSignedIn()) setHistory(getCloudDoubts() || []);
    });
    const unsubAuth = subscribeAuth(() => refreshDoubts());

    setNewsLoading(true);
    loadNews()
      .then((res) => {
        setNewsItems([...(res.items || []), ...(res.archiveItems || [])]);
      })
      .catch(() => {})
      .finally(() => setNewsLoading(false));

    return () => {
      abortRef.current?.abort();
      unsubCloud();
      unsubAuth();
    };
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(hashSearch);
    if (!params.get('prefill')) return;
    try {
      const raw = sessionStorage.getItem(DOUBT_ITEM_KEY);
      if (!raw) return;
      sessionStorage.removeItem(DOUBT_ITEM_KEY);
      const pre = JSON.parse(raw) as {
        mode?: DoubtMode;
        paper?: string;
        chapterName?: string;
        newsItem?: NewsItem;
        prompt?: string;
      };
      if (pre.mode === 'news') {
        setMode('news');
        setSelectedNews(pre.newsItem || null);
        setChapterName('');
        setPaper(pre.paper || 'ibs');
      } else {
        setMode('concept');
        setSelectedNews(null);
        if (pre.paper && paperById(pre.paper)) setPaper(pre.paper);
        setChapterName(pre.chapterName || '');
      }
      if (pre.prompt) setPrompt(pre.prompt);
      setActiveDoubt(null);
      setError(null);
    } catch {
      // ignore storage errors
    }
  }, [hashSearch]);

  const filteredNews = useMemo(() => {
    const q = newsQuery.trim().toLowerCase();
    const list = q
      ? newsItems.filter((i) =>
          `${i.title} ${i.source} ${i.category} ${i.summary}`.toLowerCase().includes(q),
        )
      : newsItems;
    return list.slice(0, 18);
  }, [newsItems, newsQuery]);

  async function submitDoubt(e?: React.FormEvent) {
    e?.preventDefault();
    const trimmed = prompt.trim();
    if (trimmed.length < 8) {
      setError('Describe your concept doubt or news situation in at least a short sentence.');
      return;
    }

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setResolving(true);
    setStreamingDoubt(false);
    setActiveDoubt(null);
    setError(null);
    setStatusMsg(
      mode === 'news'
        ? 'Analysing news situation & action plan…'
        : 'Breaking down concept & resolution steps…',
    );
    scrollToOutput();

    try {
      const res = await apiFetch('/api/doubts/resolve', {
        method: 'POST',
        body: JSON.stringify({
          mode,
          paper,
          chapterName: mode === 'concept' && chapterName ? chapterName : undefined,
          newsItem: mode === 'news' && selectedNews ? selectedNews : undefined,
          prompt: trimmed,
        }),
        signal: controller.signal,
      });

      if (!res.ok) {
        const errBody = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(errBody.error || `Server responded ${res.status}`);
      }

      let resolvedRecord: DoubtRecord | null = null;
      for await (const msg of readNdjson<{
        type: string;
        message?: string;
        doubt?: DoubtRecord;
      }>(res, controller.signal)) {
        if (msg.type === 'status' && msg.message) {
          setStatusMsg(msg.message);
        } else if (msg.type === 'partial' && msg.doubt) {
          setStreamingDoubt(true);
          setActiveDoubt(msg.doubt);
        } else if (msg.type === 'resolved' && msg.doubt) {
          resolvedRecord = msg.doubt;
          setStreamingDoubt(false);
        } else if (msg.type === 'error') {
          throw new Error(msg.message || 'Could not resolve this doubt.');
        }
      }

      if (!resolvedRecord) throw new Error('No resolution was returned.');

      setActiveDoubt(resolvedRecord);
      if (isCloudSignedIn()) {
        saveCloudDoubt(resolvedRecord).catch(() => {});
      }
      setHistory((prev) => {
        const without = prev.filter((item) => item.id !== resolvedRecord!.id);
        return [resolvedRecord!, ...without].slice(0, 30);
      });
    } catch (err) {
      if (controller.signal.aborted) return;
      setStreamingDoubt(false);
      setError(
        err instanceof Error && err.message
          ? err.message
          : 'Could not resolve your doubt right now. Please try again.',
      );
    } finally {
      if (!controller.signal.aborted) {
        setResolving(false);
        setStreamingDoubt(false);
      }
    }
  }

  async function removeDoubt(id: string) {
    setHistory((prev) => prev.filter((d) => d.id !== id));
    if (activeDoubt?.id === id) setActiveDoubt(null);
    if (isCloudSignedIn()) {
      deleteCloudDoubt(id).catch(() => {});
    } else {
      apiFetch(`/api/doubts/${encodeURIComponent(id)}`, { method: 'DELETE' }).catch(() => {});
    }
  }

  async function clearAllDoubts() {
    setHistory([]);
    setActiveDoubt(null);
    setConfirmClearAll(false);
    if (isCloudSignedIn()) {
      clearCloudDoubts().catch(() => {});
    } else {
      apiFetch('/api/doubts', { method: 'DELETE' }).catch(() => {});
    }
  }

  const starters = mode === 'news' ? NEWS_STARTERS : CONCEPT_STARTERS;
  const activeResolution = activeDoubt?.resolution;
  const activeSections = Array.isArray(activeResolution?.sections) ? activeResolution.sections : [];
  const activeRules = Array.isArray(activeResolution?.applicableRules)
    ? activeResolution.applicableRules
    : [];
  const activeSteps = Array.isArray(activeResolution?.howToAddress)
    ? activeResolution.howToAddress
    : [];
  const activePitfalls = Array.isArray(activeResolution?.pitfallsToAvoid)
    ? activeResolution.pitfallsToAvoid
    : [];

  return (
    <section className="space-y-8">
      <div className="max-w-2xl">
        <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] text-accent-text mb-2">
          <span className="h-px w-5 bg-accent" aria-hidden="true" />
          <span>Mentor desk · Situation resolver</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-ink [text-wrap:balance]">
          Doubts &amp; situation playbook
        </h1>
        <p className="mt-2.5 text-[15px] leading-relaxed text-ink-2">
          Bring any CA Final concept confusion or live news development. Get the governing
          standards, a step-by-step action plan, and an exam-ready answer structure.
        </p>
      </div>

      {/* Doubt Composer */}
      <form
        onSubmit={submitDoubt}
        className="rounded-2xl border border-line bg-surface surface-card p-5 sm:p-7 space-y-5 min-w-0"
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="inline-flex rounded-xl border border-line bg-subtle/70 p-0.5 w-full sm:w-auto">
            {(
              [
                ['concept', 'CA Final concept'],
                ['news', 'News situation'],
              ] as const
            ).map(([m, label]) => (
              <button
                key={m}
                type="button"
                aria-pressed={mode === m}
                onClick={() => {
                  setMode(m);
                  setError(null);
                  if (m === 'news' && paper === 'fr') setPaper('ibs');
                }}
                className={`flex-1 sm:flex-none px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors text-center cursor-pointer ${
                  mode === m ? 'bg-surface text-ink shadow-xs' : 'text-ink-2 hover:text-ink'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2.5 w-full sm:w-auto">
            <label htmlFor="doubt-paper-select" className="text-xs font-medium text-muted shrink-0">
              Subject
            </label>
            <select
              id="doubt-paper-select"
              value={paper}
              onChange={(e) => {
                setPaper(e.target.value);
                setChapterName('');
              }}
              className="w-full sm:w-auto max-w-full rounded-xl border border-line bg-canvas px-3 py-2 text-sm font-medium text-ink focus:border-line-strong focus:outline-none"
            >
              {PAPERS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.short} — {p.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {mode === 'concept' ? (
          <div className="space-y-1.5">
            <label htmlFor="doubt-chapter-select" className="block text-xs font-medium text-muted">
              Chapter (optional)
            </label>
            <select
              id="doubt-chapter-select"
              value={chapterName}
              onChange={(e) => setChapterName(e.target.value)}
              className="w-full rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-line-strong focus:outline-none"
            >
              <option value="">Any chapter / cross-chapter doubt</option>
              {chapters.map((ch) => (
                <option key={ch.chapterNumber} value={ch.chapterName}>
                  {ch.chapterName}
                </option>
              ))}
            </select>
          </div>
        ) : (
          <div className="rounded-xl border border-line bg-subtle/50 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-medium text-accent-text">
                Attach a live news headline (optional)
              </span>
              {selectedNews && (
                <button
                  type="button"
                  onClick={() => setSelectedNews(null)}
                  className="text-xs font-medium text-muted hover:text-negative transition-colors cursor-pointer"
                >
                  Clear selected story
                </button>
              )}
            </div>

            {selectedNews ? (
              <div className="rounded-xl border border-line-strong bg-surface p-3.5 space-y-1 min-w-0">
                <p className="font-mono text-[11px] text-accent-text">
                  {selectedNews.source} · {selectedNews.category}
                  {selectedNews.publishedAt ? ` · ${timeAgo(selectedNews.publishedAt)}` : ''}
                </p>
                <p className="font-serif text-base font-bold text-ink break-words">
                  {selectedNews.title}
                </p>
                {selectedNews.summary && (
                  <p className="text-xs text-ink-2 line-clamp-2 break-words">
                    {selectedNews.summary}
                  </p>
                )}
              </div>
            ) : (
              <div className="space-y-2">
                <input
                  type="search"
                  value={newsQuery}
                  onChange={(e) => setNewsQuery(e.target.value)}
                  aria-label="Search live headlines to attach"
                  placeholder={
                    newsLoading
                      ? 'Loading live newsroom headlines…'
                      : 'Search live headlines: RBI, SEBI, merger, tax, bank, AI…'
                  }
                  className="w-full rounded-xl border border-line bg-canvas px-3.5 py-2 text-sm text-ink placeholder:text-muted focus:border-line-strong focus:outline-none"
                />
                {filteredNews.length > 0 && (
                  <div className="max-h-40 overflow-y-auto divide-y divide-line rounded-xl border border-line bg-surface">
                    {filteredNews.map((item, idx) => (
                      <button
                        key={`${item.title}-${idx}`}
                        type="button"
                        onClick={() => {
                          setSelectedNews(item);
                          if (!prompt.trim()) {
                            setPrompt(
                              `How should a Chartered Accountant / corporate board properly address the situation in: "${item.title}"?`,
                            );
                          }
                        }}
                        className="w-full text-left px-3.5 py-2.5 hover:bg-subtle transition-colors flex flex-wrap items-baseline justify-between gap-2 cursor-pointer"
                      >
                        <span className="text-xs font-medium text-ink line-clamp-1 min-w-0">
                          {item.title}
                        </span>
                        <span className="font-mono text-[11px] text-muted shrink-0">
                          {item.source}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        <div className="space-y-2">
          <label htmlFor="doubt-prompt-input" className="block text-xs font-medium text-muted">
            {mode === 'news'
              ? 'Describe the news situation or question'
              : 'Describe your concept doubt or exam situation'}
          </label>
          <textarea
            id="doubt-prompt-input"
            rows={4}
            value={prompt}
            onChange={(e) => {
              setPrompt(e.target.value);
              if (error) setError(null);
            }}
            onKeyDown={(e) => {
              if ((e.metaKey || e.ctrlKey) && e.key === 'Enter' && !resolving) {
                submitDoubt();
              }
            }}
            placeholder={
              mode === 'news'
                ? 'Example: A listed NBFC faces an RBI liquidity/governance restriction—how should management, auditors, and investors address accounting, compliance, and disclosures?'
                : 'Example: In a s.77 slump sale vs s.2(35) demerger under the Income-tax Act, 2025, what exact steps determine tax neutrality, Ind AS 103 measurement, and GST ITC-02 transfer?'
            }
            className="w-full rounded-xl border border-line bg-canvas p-3.5 sm:p-4 text-[15px] leading-relaxed text-ink placeholder:text-muted focus:border-line-strong focus:outline-none"
          />

          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            <span className="text-xs text-muted mr-1">Try:</span>
            {starters.map((s) => (
              <button
                key={s.label}
                type="button"
                onClick={() => {
                  setPaper(s.paper);
                  setPrompt(s.prompt);
                  setError(null);
                }}
                className="px-2.5 py-1 rounded-lg border border-line bg-subtle/60 text-xs font-medium text-ink-2 hover:border-line-strong hover:text-ink transition-colors text-left cursor-pointer"
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        {error && (
          <p role="alert" className="text-sm font-medium text-negative">
            {error}
          </p>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-line">
          <span className="font-mono text-xs text-muted">Ctrl/⌘ + Enter to resolve</span>
          <button
            type="submit"
            disabled={resolving}
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-accent text-white text-sm font-semibold hover:bg-accent-hover transition-colors disabled:opacity-50 cursor-pointer"
          >
            {resolving ? statusMsg || 'Analysing…' : 'Resolve doubt →'}
          </button>
        </div>
      </form>

      {/* Active Resolution Output */}
      <div ref={outputRef} aria-live="polite" className="scroll-mt-24 space-y-4">
        {resolving && !activeDoubt && (
          <div className="rounded-2xl border border-line bg-surface surface-card py-14 px-6 flex flex-col items-center gap-3 text-center">
            <div className="w-8 h-8 rounded-full border-3 border-line border-t-accent animate-spin" />
            <p className="text-sm font-medium text-ink-2">{statusMsg}</p>
          </div>
        )}

        {!resolving && error && !activeDoubt && (
          <div
            role="alert"
            className="rounded-2xl border border-negative/25 bg-negative-soft p-6 text-center space-y-3"
          >
            <p className="text-sm font-semibold text-negative">{error}</p>
            <button
              type="button"
              onClick={() => submitDoubt()}
              className="px-4 py-2 rounded-xl bg-accent text-white text-xs font-semibold hover:bg-accent-hover transition-colors cursor-pointer"
            >
              Try again
            </button>
          </div>
        )}

        {activeDoubt && activeResolution && (
          <article className="rounded-2xl border border-line bg-surface surface-card p-5 sm:p-8 space-y-7 min-w-0 break-words [overflow-wrap:anywhere]">
            <header className="space-y-2 border-b border-line pb-5">
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold text-accent-text">
                    {activeDoubt.mode === 'news' ? 'News situation' : 'Concept situation'} ·{' '}
                    {paperById(activeDoubt.paper)?.short || activeDoubt.paper.toUpperCase()}
                  </span>
                  {activeDoubt.chapterName && (
                    <>
                      <span className="text-muted">·</span>
                      <span className="text-ink-2">{activeDoubt.chapterName}</span>
                    </>
                  )}
                </div>
                <span className="text-muted">{fmtDate(activeDoubt.createdAt)}</span>
              </div>

              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-ink leading-snug">
                {activeResolution.title}
              </h2>

              {activeDoubt.newsTitle && (
                <p className="text-xs text-ink-2">
                  Linked headline: <strong className="text-ink">{activeDoubt.newsTitle}</strong>
                  {activeDoubt.newsSource ? ` (${activeDoubt.newsSource})` : ''}
                </p>
              )}
            </header>

            {/* 1. Direct Answer */}
            {activeResolution.directAnswer && (
              <div className="rounded-xl border border-accent/25 bg-accent-soft p-4 sm:p-5 space-y-1.5">
                <h3 className="text-xs font-semibold text-accent-text">Direct answer</h3>
                <p className="text-[15px] sm:text-base leading-relaxed font-medium text-ink">
                  {activeResolution.directAnswer}
                </p>
              </div>
            )}

            {/* 2. Concept First + Simple Example */}
            {activeResolution.conceptExplainer && (
              <div className="space-y-3 border-t border-line pt-6">
                <div className="space-y-1.5">
                  <p className="text-xs font-medium text-accent-text">
                    Concept first · {activeResolution.conceptExplainer.conceptName}
                  </p>
                  <p className="text-[15px] leading-relaxed text-ink">
                    {activeResolution.conceptExplainer.plainExplanation}
                  </p>
                </div>
                {activeResolution.conceptExplainer.simpleExample && (
                  <div className="rounded-xl bg-subtle/60 p-4 space-y-1">
                    <p className="text-xs font-semibold text-positive">Simple example</p>
                    <p className="text-sm leading-relaxed text-ink-2">
                      {activeResolution.conceptExplainer.simpleExample}
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* 3. Why It Is At Stake */}
            {activeResolution.coreIssue && (
              <div className="space-y-1.5 border-t border-line pt-6">
                <h3 className="text-xs font-medium text-accent-text">Why this is at stake</h3>
                <p className="text-[15px] leading-relaxed text-ink">
                  {activeResolution.coreIssue}
                </p>
              </div>
            )}

            {/* 4. Dynamic Tailored Breakdown */}
            {activeSections.length > 0 && (
              <div className="grid gap-6 md:grid-cols-2 border-t border-line pt-6">
                {activeSections.map((sec, idx) => (
                  <div key={idx} className="space-y-2">
                    <h3 className="font-serif text-base font-bold text-ink">{sec.heading}</h3>
                    <ul className="list-disc pl-4 space-y-1.5 text-sm leading-relaxed text-ink-2">
                      {(Array.isArray(sec.points) ? sec.points : []).map((pt, pIdx) => (
                        <li key={pIdx}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}

            {/* 5. Governing Rules */}
            {activeRules.length > 0 && (
              <div className="space-y-3 border-t border-line pt-6">
                <h3 className="text-xs font-medium text-accent-text">
                  Governing standards &amp; provisions
                </h3>
                <div className="grid gap-4 md:grid-cols-2">
                  {activeRules.map((item, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl bg-subtle/50 p-4 space-y-1"
                    >
                      <p className="font-mono text-xs font-semibold text-ink">
                        {item.reference}
                      </p>
                      <p className="text-sm leading-relaxed text-ink-2">{item.rule}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 6. Step-by-Step Action Checklist */}
            {activeSteps.length > 0 && (
              <div className="space-y-3 border-t border-line pt-6">
                <h3 className="text-xs font-medium text-accent-text">
                  Action checklist for this scenario
                </h3>
                <ol className="divide-y divide-line border-t border-line">
                  {activeSteps.map((s, idx) => (
                    <li key={idx} className="py-4 flex gap-3.5 sm:gap-4">
                      <span className="font-mono text-sm font-bold text-accent-text shrink-0 tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div className="space-y-1 min-w-0">
                        <p className="font-serif text-base font-bold text-ink">{s.step}</p>
                        <p className="text-sm leading-relaxed text-ink">{s.action}</p>
                        <p className="text-xs leading-relaxed text-muted">
                          <strong className="text-ink-2">Why this matters:</strong> {s.rationale}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {/* 7. Answer Framework & Pitfalls */}
            {(activeResolution.structuredAnswerFramework || activePitfalls.length > 0) && (
              <div className="grid gap-4 lg:grid-cols-2 border-t border-line pt-6">
                {activeResolution.structuredAnswerFramework && (
                  <div className="rounded-xl bg-grid-dark border border-[#1e293b] dark:border-line text-[#f8fafc] p-5 space-y-2">
                    <h3 className="font-mono text-xs uppercase tracking-[0.12em] text-orange-400">
                      Exam &amp; boardroom answer structure
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-200 whitespace-pre-line">
                      {activeResolution.structuredAnswerFramework}
                    </p>
                  </div>
                )}

                {activePitfalls.length > 0 && (
                  <div className="rounded-xl border border-negative/25 bg-negative-soft p-5 space-y-2">
                    <h3 className="font-mono text-xs uppercase tracking-[0.12em] text-negative">
                      Common pitfalls to avoid
                    </h3>
                    <ul className="list-disc pl-5 space-y-1.5 text-sm leading-relaxed text-ink-2">
                      {activePitfalls.map((pitfall, idx) => (
                        <li key={idx}>{pitfall}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {/* Follow-up Check */}
            {activeResolution.followUpAngle?.question && (
              <div className="rounded-xl bg-subtle/60 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
                <div className="space-y-1 max-w-2xl min-w-0">
                  <p className="text-xs font-medium text-accent-text">Self-check viva prompt</p>
                  <p className="text-sm font-medium text-ink">
                    {activeResolution.followUpAngle.question}
                  </p>
                </div>
                <a
                  href={`#/quiz?paper=${activeResolution.followUpAngle.paper}`}
                  className="w-full sm:w-auto text-center px-4 py-2 rounded-xl bg-accent text-white text-xs font-semibold hover:bg-accent-hover transition-colors shrink-0"
                >
                  Practice {paperById(activeResolution.followUpAngle.paper)?.short || 'Quiz'} →
                </a>
              </div>
            )}

            {streamingDoubt && (
              <div className="flex items-center gap-2.5 pt-1 text-xs font-mono text-accent-text">
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                <span>Streaming remaining sections…</span>
              </div>
            )}
          </article>
        )}
      </div>

      {/* Saved Doubts Archive */}
      {history.length > 0 && (
        <div className="space-y-3 pt-2">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-accent-text">Resolved archive</p>
              <h2 className="font-serif text-xl font-bold text-ink">
                Previous doubts ({history.length})
              </h2>
            </div>

            {confirmClearAll ? (
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium text-negative">Clear all doubts?</span>
                <button
                  type="button"
                  onClick={clearAllDoubts}
                  className="px-2.5 py-1 rounded-lg bg-negative text-white text-xs font-semibold hover:opacity-90 cursor-pointer"
                >
                  Confirm
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClearAll(false)}
                  className="px-2.5 py-1 rounded-lg border border-line text-xs font-medium text-ink-2 hover:text-ink cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmClearAll(true)}
                className="text-xs font-medium text-muted hover:text-negative transition-colors cursor-pointer"
              >
                Clear archive
              </button>
            )}
          </div>

          <div className="rounded-2xl border border-line bg-surface surface-card divide-y divide-line overflow-hidden">
            {history.map((item) => {
              const selected = activeDoubt?.id === item.id;
              return (
                <div
                  key={item.id}
                  className={`flex items-center justify-between gap-3 px-4 py-3.5 transition-colors ${
                    selected ? 'bg-subtle/70' : 'hover:bg-subtle/40'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setError(null);
                      setActiveDoubt(item);
                      scrollToOutput();
                    }}
                    className="flex-1 text-left min-w-0 space-y-0.5 cursor-pointer"
                  >
                    <p className="font-mono text-[11px] text-accent-text">
                      {item.mode === 'news' ? 'News' : 'Concept'} ·{' '}
                      {paperById(item.paper)?.short || item.paper.toUpperCase()} ·{' '}
                      <span className="text-muted">{timeAgo(item.createdAt)}</span>
                    </p>
                    <p className="text-sm font-semibold text-ink truncate">
                      {item.resolution.title}
                    </p>
                    <p className="text-xs text-muted truncate">{item.prompt}</p>
                  </button>

                  <button
                    type="button"
                    aria-label={`Delete doubt: ${item.resolution.title}`}
                    onClick={() => removeDoubt(item.id)}
                    className="p-2 rounded-lg text-muted hover:text-negative hover:bg-negative-soft transition-colors shrink-0 cursor-pointer"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
