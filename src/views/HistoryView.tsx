import { Search } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CaseBrief } from '../components/CaseBrief.tsx';
import { FeedbackContent, ScoreBadge } from '../components/QuestionCard.tsx';
import { PAPERS, diffLabel } from '../data/papers.ts';
import { apiJson, fmt1, fmtDate } from '../lib/api.ts';
import {
  clearCloudQuizHistory,
  getAuthSnapshot,
  getCloudHistory,
  isCloudSignedIn,
  subscribeAuth,
  subscribeCloudQuizHistory,
} from '../lib/cloudSync.ts';
import type { HistoryQuestionItem, HistorySession } from '../types.ts';

function HistoryQuestionRow({ q }: { q: HistoryQuestionItem }) {
  const [open, setOpen] = useState(false);

  return (
    <details
      open={open}
      onToggle={(e) => setOpen((e.currentTarget as HTMLDetailsElement).open)}
      className="group border-b border-line last:border-b-0"
    >
      <summary className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-3 px-4 sm:px-5 py-3.5 cursor-pointer list-none hover:bg-subtle/50 transition-colors">
        <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
          <span
            className={`font-mono text-[11px] uppercase tracking-wider shrink-0 font-medium ${
              q.caseType === 'live' ? 'text-positive' : 'text-violet-tone'
            }`}
          >
            {q.caseType === 'live' ? 'Live' : 'Past'}
          </span>
          <span className="text-sm text-ink truncate">
            <strong className="font-semibold">{q.topic}</strong>
            <span className="text-muted"> · {q.caseTitle}</span>
          </span>
        </div>

        <ScoreBadge score={q.latest?.score ?? null} status={q.latest?.status} />
      </summary>

      {open && (
        <div className="px-4 sm:px-5 pb-5 pt-3 space-y-5 bg-surface border-t border-line">
          <CaseBrief question={q} />

          {q.latest?.answer && (
            <div className="rounded-xl bg-subtle/60 p-4 space-y-1.5">
              <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
                Your answer
              </span>
              <p className="text-sm leading-relaxed text-ink whitespace-pre-line">
                {q.latest.answer}
              </p>
            </div>
          )}

          {q.latest?.feedback && (
            <div className="border-t border-line pt-4 space-y-3">
              <div className="flex items-center justify-between gap-3">
                <h4 className="font-serif text-lg font-bold text-ink">Examiner feedback</h4>
                <ScoreBadge score={q.latest.score} status={q.latest.status} />
              </div>
              <FeedbackContent text={q.latest.feedback} />
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <span className="font-mono text-xs text-muted tabular-nums">
              {q.attempts > 1 ? `${q.attempts} attempts · best ${fmt1(q.bestScore)}/10` : ''}
            </span>
            <a
              href={`#/practice/${q.id}`}
              className="px-4 py-2 rounded-xl bg-accent text-white text-xs font-semibold hover:bg-accent-hover transition-colors whitespace-nowrap"
            >
              {q.latest?.score != null ? 'Re-attempt →' : 'Answer now →'}
            </a>
          </div>
        </div>
      )}
    </details>
  );
}

export function HistoryView() {
  const [paperFilter, setPaperFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'low' | 'good' | 'open'>('all');
  const [query, setQuery] = useState('');
  const [sessions, setSessions] = useState<HistorySession[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [confirmClear, setConfirmClear] = useState(false);
  const [clearing, setClearing] = useState(false);

  useEffect(() => {
    let active = true;

    const refresh = () => {
      if (!active) return;
      const snap = getAuthSnapshot();
      if (!snap.ready || (snap.user && !snap.hydrated && snap.syncing)) {
        setSessions(null);
        return;
      }
      if (isCloudSignedIn()) {
        setError(null);
        setSessions(getCloudHistory(paperFilter || undefined) || []);
        return;
      }
      setSessions(null);
      setError(null);
      const qs = paperFilter ? `?paper=${encodeURIComponent(paperFilter)}` : '';
      apiJson<{ sessions: HistorySession[] }>(`/api/history${qs}`)
        .then((res) => {
          if (active && !isCloudSignedIn()) setSessions(res.sessions);
        })
        .catch(() => {
          if (active && !isCloudSignedIn()) {
            setError('Couldn’t load your history right now. Try again in a moment.');
          }
        });
    };

    refresh();
    const unsubCloud = subscribeCloudQuizHistory(refresh);
    const unsubAuth = subscribeAuth(refresh);
    return () => {
      active = false;
      unsubCloud();
      unsubAuth();
    };
  }, [paperFilter]);

  async function handleClearHistory() {
    setClearing(true);
    setError(null);
    try {
      if (isCloudSignedIn()) {
        await clearCloudQuizHistory();
        setSessions([]);
      } else {
        await apiJson('/api/history', { method: 'DELETE' });
        setSessions([]);
      }
      setConfirmClear(false);
    } catch {
      setError('Couldn’t clear history right now.');
    } finally {
      setClearing(false);
    }
  }

  const matches = (q: HistoryQuestionItem) => {
    const s = q.latest?.score;
    if (statusFilter === 'low' && !(s != null && s < 5)) return false;
    if (statusFilter === 'good' && !(s != null && s >= 7)) return false;
    if (statusFilter === 'open' && s != null) return false;
    if (!query.trim()) return true;
    const ql = query.toLowerCase();
    return `${q.topic} ${q.caseTitle} ${q.scenario}`.toLowerCase().includes(ql);
  };

  const shownSessions = (sessions || [])
    .map((s) => ({ ...s, questions: s.questions.filter(matches) }))
    .filter((s) => s.questions.length > 0);
  const totalQ = (sessions || []).reduce((acc, s) => acc + s.questions.length, 0);

  return (
    <section className="space-y-7">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] text-accent-text mb-2">
            <span className="h-px w-5 bg-accent" aria-hidden="true" />
            <span>Questions history</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-ink [text-wrap:balance]">
            Everything you’ve been asked
          </h1>
          <p className="mt-2.5 text-[15px] leading-relaxed text-ink-2">
            Revisit each case, review examiner feedback, and re-attempt the questions that tripped
            you up.
          </p>
        </div>

        <a
          href="#/dashboard"
          className="px-4 py-2.5 rounded-xl bg-accent text-white font-semibold text-sm hover:bg-accent-hover transition-colors whitespace-nowrap shrink-0 shadow-xs"
        >
          Performance dashboard →
        </a>
      </div>

      {/* Filter Bar */}
      <div className="rounded-2xl border border-line bg-surface surface-card p-3.5 sm:p-4 flex flex-wrap items-center gap-2.5">
        <div className="relative flex-1 min-w-[200px]">
          <Search
            size={15}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search history"
            placeholder="Search topics and cases…"
            className="w-full rounded-xl border border-line bg-canvas pl-9 pr-3.5 py-2 text-sm text-ink placeholder:text-muted focus:border-line-strong focus:outline-none"
          />
        </div>

        <select
          value={paperFilter}
          onChange={(e) => setPaperFilter(e.target.value)}
          aria-label="Filter by paper"
          className="w-full sm:w-auto max-w-full rounded-xl border border-line bg-canvas px-3 py-2 text-sm text-ink focus:border-line-strong focus:outline-none"
        >
          <option value="">All papers &amp; tracks</option>
          {PAPERS.map((p) => (
            <option key={p.id} value={p.id}>
              {p.short} · {p.name}
            </option>
          ))}
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as 'all' | 'low' | 'good' | 'open')}
          aria-label="Filter by result"
          className="w-full sm:w-auto max-w-full rounded-xl border border-line bg-canvas px-3 py-2 text-sm text-ink focus:border-line-strong focus:outline-none"
        >
          <option value="all">All results</option>
          <option value="low">Needs work (below 5)</option>
          <option value="good">Strong (7+)</option>
          <option value="open">Skipped / unanswered</option>
        </select>

        {!confirmClear ? (
          <button
            type="button"
            disabled={!sessions?.length}
            onClick={() => setConfirmClear(true)}
            className="px-3.5 py-2 rounded-xl border border-line text-xs font-medium text-muted hover:text-negative hover:border-negative/30 transition-colors disabled:opacity-40 whitespace-nowrap cursor-pointer"
          >
            Clear history
          </button>
        ) : (
          <div className="flex items-center gap-2 rounded-xl border border-negative/25 bg-negative-soft px-3 py-1.5">
            <span className="text-xs font-medium text-negative">Delete all history?</span>
            <button
              type="button"
              disabled={clearing}
              onClick={handleClearHistory}
              className="px-2.5 py-1 rounded-lg bg-negative text-white text-xs font-semibold hover:opacity-90 cursor-pointer"
            >
              {clearing ? 'Deleting…' : 'Confirm'}
            </button>
            <button
              type="button"
              disabled={clearing}
              onClick={() => setConfirmClear(false)}
              className="px-2.5 py-1 rounded-lg border border-line bg-surface text-xs font-medium text-ink cursor-pointer"
            >
              Cancel
            </button>
          </div>
        )}
      </div>

      {sessions && sessions.length > 0 && (
        <p className="font-mono text-xs text-muted tabular-nums">
          {sessions.length} {sessions.length === 1 ? 'quiz' : 'quizzes'} · {totalQ} questions saved
        </p>
      )}

      {error ? (
        <div className="rounded-2xl border border-negative/25 bg-negative-soft p-8 text-center text-sm text-negative">
          {error}
        </div>
      ) : sessions === null ? (
        <div className="rounded-2xl border border-line bg-surface surface-card py-16 px-6 flex flex-col items-center gap-3">
          <div className="w-8 h-8 rounded-full border-3 border-line border-t-accent animate-spin" />
          <p className="text-sm text-ink-2">Loading your question history…</p>
        </div>
      ) : sessions.length === 0 ? (
        <div className="rounded-2xl border border-line bg-surface surface-card p-10 text-center space-y-3">
          <h3 className="font-serif text-2xl font-bold text-ink">
            {paperFilter ? 'No quizzes for this paper yet' : 'Your history is empty'}
          </h3>
          <p className="text-sm text-ink-2 max-w-md mx-auto">
            Every question you’re asked is saved here with your answer, examiner feedback, and
            score.
          </p>
          <a
            href={paperFilter ? `#/quiz?paper=${paperFilter}` : '#/quiz'}
            className="inline-block mt-2 px-5 py-2.5 rounded-xl bg-accent text-white text-sm font-semibold hover:bg-accent-hover transition-colors"
          >
            Start a quiz →
          </a>
        </div>
      ) : shownSessions.length === 0 ? (
        <p className="py-10 text-center text-sm text-muted">No questions match these filters.</p>
      ) : (
        <div className="space-y-4">
          {shownSessions.map((s) => (
            <article
              key={s.id}
              className="rounded-2xl border border-line bg-surface surface-card overflow-hidden"
            >
              <header className="flex flex-wrap items-center justify-between gap-4 px-5 py-4 border-b border-line bg-subtle/35">
                <div>
                  <p className="font-mono text-xs text-muted">{fmtDate(s.createdAt)}</p>
                  <h3 className="font-serif text-xl font-bold text-ink mt-0.5">{s.paperName}</h3>
                  <p className="text-xs text-muted mt-0.5 tabular-nums">
                    {diffLabel(s.difficulty)} · {s.questions.length} question
                    {s.questions.length === 1 ? '' : 's'}
                  </p>
                </div>

                <div className="flex items-baseline gap-1.5">
                  <span className="font-serif text-2xl font-bold text-ink tabular-nums">
                    {fmt1(s.avgScore)}
                  </span>
                  <span className="text-xs text-muted">/ 10 avg</span>
                </div>
              </header>

              <div>
                {s.questions.map((q) => (
                  <HistoryQuestionRow key={q.id} q={q} />
                ))}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
