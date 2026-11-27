import { ArrowRightLeft, BookOpen, MessageSquare, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  SYLLABUS_AMENDMENTS,
  TAX_CROSSWALK,
  type AmendmentPaperId,
  type SyllabusAmendment,
  type TaxCrosswalkEntry,
} from '../data/amendments.ts';
import { paperById } from '../data/papers.ts';
import { DOUBT_ITEM_KEY } from '../lib/api.ts';

type ViewTab = 'amendments' | 'crosswalk';

const PAPER_FILTERS: Array<{ id: 'all' | AmendmentPaperId; label: string }> = [
  { id: 'all', label: 'All papers' },
  { id: 'dt', label: 'DT (2025 Act)' },
  { id: 'idt', label: 'IDT (GST & Customs)' },
  { id: 'fr', label: 'FR (Ind AS)' },
  { id: 'audit', label: 'Audit & ESG' },
  { id: 'ibs', label: 'IBS & Regulatory' },
];

const CROSSWALK_CATEGORIES: Array<'All' | TaxCrosswalkEntry['category']> = [
  'All',
  'Core & Residency',
  'PGBP',
  'Capital Gains & Restructuring',
  'IFOS, Losses & Deductions',
  'Special Regimes, MAT & Funds',
  'TP, DTAA & GAAR',
  'Assessments, TDS & Penalties',
];

export function AmendmentsView() {
  const [activeTab, setActiveTab] = useState<ViewTab>('amendments');
  const [paperFilter, setPaperFilter] = useState<'all' | AmendmentPaperId>('all');
  const [crosswalkCat, setCrosswalkCat] = useState<'All' | TaxCrosswalkEntry['category']>('All');
  const [query, setQuery] = useState('');

  const filteredAmendments = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SYLLABUS_AMENDMENTS.filter((item) => {
      if (paperFilter !== 'all' && item.paper !== paperFilter) return false;
      if (!q) return true;
      return `${item.title} ${item.tag} ${item.statutoryRefs} ${item.priorPosition} ${item.newPosition2026} ${item.examImpact}`
        .toLowerCase()
        .includes(q);
    });
  }, [paperFilter, query]);

  const filteredCrosswalk = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TAX_CROSSWALK.filter((row) => {
      if (crosswalkCat !== 'All' && row.category !== crosswalkCat) return false;
      if (!q) return true;
      return `${row.section1961} ${row.section2025} ${row.title} ${row.changeNote} ${row.category}`
        .toLowerCase()
        .includes(q);
    });
  }, [crosswalkCat, query]);

  function askDoubtAboutAmendment(item: SyllabusAmendment) {
    try {
      sessionStorage.setItem(
        DOUBT_ITEM_KEY,
        JSON.stringify({
          mode: 'concept',
          paper: item.paper,
          prompt: item.doubtPrompt,
        }),
      );
    } catch {
      // ignore storage quota errors
    }
    window.location.hash = '#/doubts?prefill=1';
  }

  return (
    <section className="space-y-8">
      <div className="max-w-3xl">
        <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] text-accent-text mb-2">
          <span className="h-px w-5 bg-accent" aria-hidden="true" />
          <span>2025–2026 Syllabus Updates · Income-tax Act, 2025</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-ink [text-wrap:balance]">
          Syllabus amendments &amp; 2026 statute crosswalk
        </h1>
        <p className="mt-2.5 text-[15px] leading-relaxed text-ink-2">
          Direct Tax provisions effective 1 April 2026 alongside recent GST, Ind AS, Audit, and IBS
          updates—with prior vs 2026 comparisons and a 1961 → 2025 section converter.
        </p>
      </div>

      {/* Unified Filter Toolbar */}
      <div className="rounded-2xl border border-line bg-surface surface-card p-3.5 sm:p-4 space-y-3">
        <div className="flex flex-col md:flex-row md:items-center gap-3">
          <div className="inline-flex rounded-xl border border-line bg-subtle/70 p-0.5 shrink-0">
            <button
              type="button"
              aria-pressed={activeTab === 'amendments'}
              onClick={() => setActiveTab('amendments')}
              className={`flex-1 md:flex-none inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                activeTab === 'amendments'
                  ? 'bg-surface text-ink shadow-xs'
                  : 'text-ink-2 hover:text-ink'
              }`}
            >
              <BookOpen size={14} className="shrink-0" />
              <span>Amendments ({SYLLABUS_AMENDMENTS.length})</span>
            </button>
            <button
              type="button"
              aria-pressed={activeTab === 'crosswalk'}
              onClick={() => setActiveTab('crosswalk')}
              className={`flex-1 md:flex-none inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                activeTab === 'crosswalk'
                  ? 'bg-surface text-ink shadow-xs'
                  : 'text-ink-2 hover:text-ink'
              }`}
            >
              <ArrowRightLeft size={14} className="shrink-0" />
              <span>1961 → 2025 Crosswalk ({TAX_CROSSWALK.length})</span>
            </button>
          </div>

          <div className="relative flex-1 min-w-0">
            <Search
              size={15}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search amendments or section numbers"
              placeholder={
                activeTab === 'crosswalk'
                  ? 'Lookup 1961 or 2025 section: 195, 2(19AA), 393, 148A, MAT…'
                  : 'Search s.393, s.74A, Safari Retreats, MAT 14%, Ind AS 1…'
              }
              className="w-full rounded-xl border border-line bg-canvas pl-9 pr-3.5 py-2 text-sm text-ink placeholder:text-muted focus:border-line-strong focus:outline-none"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-line">
          {activeTab === 'amendments' ? (
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter amendments by paper">
              {PAPER_FILTERS.map((f) => {
                const active = paperFilter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setPaperFilter(f.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-ink-solid text-on-ink'
                        : 'text-ink-2 hover:text-ink hover:bg-subtle'
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="flex items-center gap-2.5 w-full sm:w-auto">
              <label htmlFor="crosswalk-cat-select" className="text-xs font-medium text-muted shrink-0">
                Chapter
              </label>
              <select
                id="crosswalk-cat-select"
                value={crosswalkCat}
                onChange={(e) =>
                  setCrosswalkCat(e.target.value as 'All' | TaxCrosswalkEntry['category'])
                }
                className="w-full sm:w-auto rounded-lg border border-line bg-canvas px-3 py-1.5 text-xs font-medium text-ink focus:border-line-strong focus:outline-none"
              >
                {CROSSWALK_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat === 'All' ? 'All chapters' : cat}
                  </option>
                ))}
              </select>
            </div>
          )}

          <span className="font-mono text-xs text-muted tabular-nums">
            {activeTab === 'amendments'
              ? `${filteredAmendments.length} of ${SYLLABUS_AMENDMENTS.length} updates`
              : `${filteredCrosswalk.length} of ${TAX_CROSSWALK.length} mappings`}
          </span>
        </div>
      </div>

      {activeTab === 'amendments' ? (
        filteredAmendments.length === 0 ? (
          <div className="rounded-2xl border border-line bg-surface surface-card p-10 text-center space-y-1.5">
            <p className="font-serif text-lg font-bold text-ink">No matching amendments</p>
            <p className="text-sm text-muted">
              Try clearing your search or switching back to All papers.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredAmendments.map((item) => {
              const pInfo = paperById(item.paper);
              return (
                <article
                  key={item.id}
                  className="rounded-2xl border border-line bg-surface surface-card p-5 sm:p-6 space-y-5"
                >
                  <header className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-muted">
                      <span className="font-semibold text-ink">
                        {pInfo?.short || item.paper.toUpperCase()}
                      </span>
                      <span>·</span>
                      <span className="text-accent-text font-medium">{item.tag}</span>
                      <span>·</span>
                      <span>{item.effectiveFrom}</span>
                    </div>
                    <h2 className="font-serif text-xl sm:text-2xl font-bold text-ink leading-snug">
                      {item.title}
                    </h2>
                    <p className="font-mono text-xs text-muted">{item.statutoryRefs}</p>
                  </header>

                  <div className="grid gap-5 md:grid-cols-2 border-y border-line py-4">
                    <div className="space-y-1.5">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-muted font-medium">
                        Earlier position
                      </p>
                      <p className="text-sm leading-relaxed text-ink-2">{item.priorPosition}</p>
                    </div>
                    <div className="space-y-1.5 md:border-l md:border-line md:pl-5">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-accent-text font-semibold">
                        2026 / Amended position
                      </p>
                      <p className="text-sm leading-relaxed text-ink">{item.newPosition2026}</p>
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed text-ink-2">
                    <span className="font-semibold text-ink mr-1.5">Exam angle:</span>
                    {item.examImpact}
                  </p>

                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={() => askDoubtAboutAmendment(item)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-accent text-white text-xs font-semibold hover:bg-accent-hover transition-colors cursor-pointer"
                    >
                      <MessageSquare size={14} />
                      Ask doubt on this update
                    </button>
                    <a
                      href={`#/quiz?paper=${item.paper}`}
                      className="px-3.5 py-2 rounded-xl border border-line-strong bg-surface text-xs font-medium text-ink hover:bg-subtle transition-colors"
                    >
                      Quiz {pInfo?.short || item.paper.toUpperCase()} →
                    </a>
                    <a
                      href={`#/flashcards?paper=${item.paper}`}
                      className="px-3 py-2 text-xs font-medium text-ink-2 hover:text-ink transition-colors"
                    >
                      Review flashcards
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )
      ) : (
        <div className="rounded-2xl border border-line bg-surface surface-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-line bg-subtle/60 font-mono text-[11px] uppercase tracking-wider text-muted">
                  <th className="py-3 px-4 font-medium">Old 1961 Act</th>
                  <th className="py-3 px-4 font-medium">Income-tax Act, 2025 (w.e.f. 2026)</th>
                  <th className="py-3 px-4 font-medium">Subject &amp; Key Shift</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line text-sm">
                {filteredCrosswalk.map((row) => (
                  <tr
                    key={`${row.section1961}-${row.section2025}`}
                    className="hover:bg-subtle/40 transition-colors"
                  >
                    <td className="py-3.5 px-4 align-top font-mono text-xs text-muted min-w-[160px]">
                      {row.section1961}
                    </td>
                    <td className="py-3.5 px-4 align-top font-mono text-xs font-semibold text-accent-text min-w-[190px]">
                      {row.section2025}
                    </td>
                    <td className="py-3.5 px-4 align-top">
                      <p className="font-semibold text-ink">
                        {row.title}{' '}
                        <span className="ml-1.5 font-mono text-[11px] font-normal text-muted">
                          · {row.category}
                        </span>
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-ink-2">{row.changeNote}</p>
                    </td>
                  </tr>
                ))}
                {filteredCrosswalk.length === 0 && (
                  <tr>
                    <td colSpan={3} className="py-10 text-center text-sm text-muted">
                      No section mapping matched “{query}”.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
}
