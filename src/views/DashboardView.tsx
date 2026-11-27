import { useEffect, useState } from 'react';
import { ScoreBadge } from '../components/QuestionCard.tsx';
import { TrendChart } from '../components/TrendChart.tsx';
import { diffLabel, paperById } from '../data/papers.ts';
import { apiJson, fmt1, fmtDate } from '../lib/api.ts';
import {
  getAuthSnapshot,
  getCloudStats,
  isCloudSignedIn,
  subscribeAuth,
  subscribeCloudQuizHistory,
} from '../lib/cloudSync.ts';
import type { StatsResponse } from '../types.ts';

function StatTile({
  label,
  value,
  unit,
  note,
  trend = '',
}: {
  label: string;
  value: string;
  unit?: string;
  note: string;
  trend?: 'up' | 'down' | '';
}) {
  return (
    <div className="p-4 sm:p-5 flex flex-col justify-between">
      <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">{label}</p>
      <p className="mt-2.5 font-serif text-3xl font-bold text-ink tabular-nums">
        {value}
        {unit && <span className="ml-1 font-sans text-sm font-normal text-muted">{unit}</span>}
      </p>
      <p
        className={`mt-1.5 text-xs ${
          trend === 'up'
            ? 'text-positive font-medium'
            : trend === 'down'
              ? 'text-negative font-medium'
              : 'text-muted'
        }`}
      >
        {note}
      </p>
    </div>
  );
}

export function DashboardView() {
  const [data, setData] = useState<StatsResponse | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;

    const refresh = () => {
      if (!active) return;
      const snap = getAuthSnapshot();
      if (!snap.ready || (snap.user && !snap.hydrated && snap.syncing)) {
        setData(null);
        return;
      }
      if (isCloudSignedIn()) {
        setError(false);
        setData(getCloudStats());
        return;
      }
      apiJson<StatsResponse>('/api/stats')
        .then((res) => {
          if (active && !isCloudSignedIn()) {
            setError(false);
            setData(res);
          }
        })
        .catch(() => {
          if (active && !isCloudSignedIn()) setError(true);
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
  }, []);

  const t = data?.totals;
  const delta =
    t && t.recentAvg != null && t.priorAvg != null ? t.recentAvg - t.priorAvg : null;

  const practisedPapers = (data?.byPaper || [])
    .filter((r) => r.attempts > 0)
    .sort((a, b) => (b.avg || 0) - (a.avg || 0));
  const unpractisedPapers = (data?.byPaper || []).filter((r) => !r.attempts);

  const segmentRows = [
    ...(data?.byCaseType || []).map((x) => ({
      label: x.key === 'live' ? 'Live news cases' : 'Past landmark cases',
      attempts: x.attempts,
      avg: x.avg,
    })),
    ...(['beginner', 'intermediate', 'advanced'] as const)
      .map((k) => {
        const found = data?.byDifficulty.find((x) => x.key === k);
        return found ? { label: diffLabel(k), attempts: found.attempts, avg: found.avg } : null;
      })
      .filter((x): x is { label: string; attempts: number; avg: number } => Boolean(x)),
  ];

  const activityMax = Math.max(1, ...(data?.activity || []).map((d) => d.count));

  return (
    <section className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] text-accent-text mb-2">
            <span className="h-px w-5 bg-accent" aria-hidden="true" />
            <span>Performance dashboard</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-ink [text-wrap:balance]">
            How your viva is shaping up
          </h1>
          <p className="mt-2.5 text-[15px] leading-relaxed text-ink-2">
            Built from every scored answer across your sessions. Scores are examiner marks out of
            10.
          </p>
        </div>

        <a
          href="#/quiz"
          className="px-5 py-2.5 rounded-xl bg-accent text-white font-semibold text-sm hover:bg-accent-hover transition-colors whitespace-nowrap shrink-0 shadow-xs"
        >
          Practise now →
        </a>
      </div>

      {error ? (
        <div className="rounded-2xl border border-line bg-surface surface-card p-8 text-center text-sm text-muted">
          Couldn’t load your dashboard right now. Try again in a moment.
        </div>
      ) : !data ? (
        <div className="rounded-2xl border border-line bg-surface surface-card py-16 px-6 flex flex-col items-center gap-3">
          <div className="w-8 h-8 rounded-full border-3 border-line border-t-accent animate-spin" />
          <p className="text-sm text-ink-2">Crunching your scores…</p>
        </div>
      ) : !t?.answered ? (
        <div className="rounded-2xl border border-line bg-surface surface-card p-10 text-center space-y-3">
          <h3 className="font-serif text-2xl font-bold text-ink">No scored answers yet</h3>
          <p className="text-sm text-ink-2 max-w-md mx-auto">
            Finish a few questions and your score trend, topic strengths, and paper averages will
            appear here.
          </p>
          <a
            href="#/quiz"
            className="inline-block mt-2 px-5 py-2.5 rounded-xl bg-accent text-white text-sm font-semibold hover:bg-accent-hover transition-colors"
          >
            Start a quiz →
          </a>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="rounded-2xl border border-line bg-surface surface-card grid grid-cols-2 lg:grid-cols-5 divide-y lg:divide-y-0 lg:divide-x divide-line overflow-hidden">
            <StatTile
              label="Average score"
              value={fmt1(t.avg)}
              unit="/ 10"
              note={
                delta == null
                  ? 'across all answers'
                  : `${delta >= 0 ? '▲' : '▼'} ${Math.abs(delta).toFixed(1)} vs previous week`
              }
              trend={delta == null ? '' : delta >= 0 ? 'up' : 'down'}
            />
            <StatTile
              label="Questions answered"
              value={String(t.answered)}
              note={`${t.skipped} skipped · ${t.questions} asked`}
            />
            <StatTile label="Quizzes" value={String(t.sessions)} note="sessions started" />
            <StatTile
              label="Best score"
              value={fmt1(t.best)}
              unit="/ 10"
              note="single answer"
            />
            <StatTile
              label="Practice streak"
              value={String(t.streak)}
              unit={t.streak === 1 ? 'day' : 'days'}
              note="consecutive days"
            />
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="md:col-span-2 rounded-2xl border border-line bg-surface surface-card p-5 sm:p-6">
              <h3 className="font-serif text-xl font-bold text-ink">Score trend</h3>
              <p className="text-xs text-muted mt-0.5 mb-4 tabular-nums">
                Last {data.trend.length} scored answers
              </p>
              <TrendChart points={data.trend} avg={t.avg} />
            </div>

            <div className="rounded-2xl border border-line bg-surface surface-card p-5 sm:p-6">
              <h3 className="font-serif text-xl font-bold text-ink">By paper &amp; track</h3>
              <p className="text-xs text-muted mt-0.5 mb-4">Average score per paper</p>

              <ul className="space-y-3">
                {practisedPapers.map((r) => (
                  <li
                    key={r.paper}
                    title={`${r.name}: ${fmt1(r.avg)}/10 over ${r.attempts} answers`}
                    className="grid grid-cols-[78px_1fr_36px] sm:grid-cols-[88px_1fr_38px] items-center gap-3 text-xs sm:text-sm"
                  >
                    <span className="font-medium text-ink whitespace-nowrap">
                      {paperById(r.paper)?.short || r.paper}
                      <small className="ml-1 font-mono font-normal text-xs text-muted tabular-nums">
                        {r.attempts}×
                      </small>
                    </span>
                    <span className="h-2.5 rounded-full bg-subtle overflow-hidden">
                      <span
                        className="block h-full bg-accent rounded-full"
                        style={{ width: `${((r.avg || 0) / 10) * 100}%` }}
                      />
                    </span>
                    <span className="font-mono text-xs text-right text-ink tabular-nums">
                      {fmt1(r.avg)}
                    </span>
                  </li>
                ))}
              </ul>

              {unpractisedPapers.length > 0 && (
                <p className="mt-5 pt-4 border-t border-line text-xs text-muted leading-relaxed">
                  Not practised yet:{' '}
                  {unpractisedPapers.map((r, i) => (
                    <span key={r.paper}>
                      {i > 0 ? ', ' : ''}
                      <a
                        href={`#/quiz?paper=${r.paper}`}
                        className="text-accent-text font-medium hover:underline"
                      >
                        {paperById(r.paper)?.short || r.paper}
                      </a>
                    </span>
                  ))}
                </p>
              )}
            </div>

            <div className="rounded-2xl border border-line bg-surface surface-card p-5 sm:p-6">
              <h3 className="font-serif text-xl font-bold text-ink">Topics to revisit</h3>
              <p className="text-xs text-muted mt-0.5 mb-4">Lowest average scores</p>

              {data.weakTopics.length === 0 ? (
                <p className="text-xs text-muted">Answer more questions to see topic insights.</p>
              ) : (
                <ol className="divide-y divide-line">
                  {data.weakTopics.map((row) => (
                    <li
                      key={row.key}
                      className="flex items-center justify-between gap-3 py-2.5 text-sm"
                    >
                      <span className="text-ink min-w-0">
                        {row.key}
                        <small className="text-muted ml-1 tabular-nums">
                          · {row.attempts} answer{row.attempts === 1 ? '' : 's'}
                        </small>
                      </span>
                      <ScoreBadge score={row.avg} />
                    </li>
                  ))}
                </ol>
              )}
            </div>

            <div className="rounded-2xl border border-line bg-surface surface-card p-5 sm:p-6">
              <h3 className="font-serif text-xl font-bold text-ink">Strongest topics</h3>
              <p className="text-xs text-muted mt-0.5 mb-4">Highest average scores</p>

              {data.strongTopics.length === 0 ? (
                <p className="text-xs text-muted">Answer more questions to see topic insights.</p>
              ) : (
                <ol className="divide-y divide-line">
                  {data.strongTopics.map((row) => (
                    <li
                      key={row.key}
                      className="flex items-center justify-between gap-3 py-2.5 text-sm"
                    >
                      <span className="text-ink min-w-0">
                        {row.key}
                        <small className="text-muted ml-1 tabular-nums">
                          · {row.attempts} answer{row.attempts === 1 ? '' : 's'}
                        </small>
                      </span>
                      <ScoreBadge score={row.avg} />
                    </li>
                  ))}
                </ol>
              )}
            </div>

            <div className="rounded-2xl border border-line bg-surface surface-card p-5 sm:p-6">
              <h3 className="font-serif text-xl font-bold text-ink">Case type &amp; difficulty</h3>
              <p className="text-xs text-muted mt-0.5 mb-4">Average score by segment</p>

              <ul className="space-y-3">
                {segmentRows.map((row) => (
                  <li
                    key={row.label}
                    title={`${row.label}: ${fmt1(row.avg)}/10 over ${row.attempts} answers`}
                    className="grid grid-cols-[112px_1fr_36px] sm:grid-cols-[144px_1fr_38px] items-center gap-3 text-xs sm:text-sm"
                  >
                    <span className="font-medium text-ink truncate">{row.label}</span>
                    <span className="h-2.5 rounded-full bg-subtle overflow-hidden">
                      <span
                        className="block h-full bg-ink-solid rounded-full"
                        style={{ width: `${(row.avg / 10) * 100}%` }}
                      />
                    </span>
                    <span className="font-mono text-xs text-right text-ink tabular-nums">
                      {fmt1(row.avg)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-2 rounded-2xl border border-line bg-surface surface-card p-5 sm:p-6">
              <h3 className="font-serif text-xl font-bold text-ink">Activity</h3>
              <p className="text-xs text-muted mt-0.5 mb-4">
                Questions attempted per day, last 4 weeks
              </p>

              <div
                role="img"
                aria-label={`${data.activity.reduce((a, d) => a + d.count, 0)} questions attempted in the last 28 days`}
                className="grid grid-cols-14 sm:grid-cols-28 gap-1.5"
              >
                {data.activity.map((d) => (
                  <span
                    key={d.day}
                    title={`${fmtDate(d.day, false)}: ${d.count} question${d.count === 1 ? '' : 's'}`}
                    style={
                      d.count
                        ? { opacity: Number((0.35 + 0.65 * (d.count / activityMax)).toFixed(2)) }
                        : undefined
                    }
                    className={`aspect-square rounded-sm ${
                      d.count ? 'bg-accent' : 'bg-subtle'
                    }`}
                  />
                ))}
              </div>
              <div className="mt-2 flex justify-between font-mono text-[11px] text-muted">
                <span>4 weeks ago</span>
                <span>Today</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
