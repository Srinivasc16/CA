import { useEffect, useState } from 'react';
import { QuestionCard, ScoreBadge } from '../components/QuestionCard.tsx';
import { apiJson, fmtDate } from '../lib/api.ts';
import {
  getAuthSnapshot,
  getCloudQuestionHistory,
  isCloudSignedIn,
  subscribeAuth,
  subscribeCloudQuizHistory,
} from '../lib/cloudSync.ts';
import type { AttemptRecord, QuizQuestion } from '../types.ts';

export function PracticeView({ questionId }: { questionId: string }) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [question, setQuestion] = useState<QuizQuestion | null>(null);
  const [attempts, setAttempts] = useState<AttemptRecord[]>([]);

  useEffect(() => {
    let active = true;

    const refresh = () => {
      if (!active) return;
      const snap = getAuthSnapshot();
      if (!snap.ready || (snap.user && !snap.hydrated && snap.syncing)) {
        setLoading(true);
        return;
      }
      if (isCloudSignedIn()) {
        const res = getCloudQuestionHistory(questionId);
        if (!res) {
          setError(true);
          setLoading(false);
        } else {
          setQuestion(res.question);
          setAttempts(res.attempts);
          setError(false);
          setLoading(false);
        }
        return;
      }

      setLoading(true);
      setError(false);
      apiJson<{ question: QuizQuestion; attempts: AttemptRecord[] }>(
        `/api/history/question/${encodeURIComponent(questionId)}`,
      )
        .then((res) => {
          if (!active || isCloudSignedIn()) return;
          setQuestion(res.question);
          setAttempts(res.attempts || []);
          setLoading(false);
        })
        .catch(() => {
          if (!active || isCloudSignedIn()) return;
          setError(true);
          setLoading(false);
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
  }, [questionId]);

  if (loading) {
    return (
      <div className="rounded-2xl border border-line bg-surface surface-card py-16 px-6 flex flex-col items-center gap-3">
        <div className="w-8 h-8 rounded-full border-3 border-line border-t-accent animate-spin" />
        <p className="text-sm text-ink-2">Loading question…</p>
      </div>
    );
  }

  if (error || !question) {
    return (
      <div className="rounded-2xl border border-line bg-surface surface-card p-10 text-center space-y-3">
        <h3 className="font-serif text-2xl font-bold text-ink">Question not found</h3>
        <p className="text-sm text-ink-2">It may have been cleared from your history.</p>
        <a
          href="#/history"
          className="inline-block mt-2 px-5 py-2.5 rounded-xl bg-accent text-white text-sm font-semibold hover:bg-accent-hover transition-colors"
        >
          Back to history
        </a>
      </div>
    );
  }

  const prev = attempts.filter((a) => a.status === 'answered');

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] text-accent-text mb-1.5">
            <span className="h-px w-5 bg-accent" aria-hidden="true" />
            <span>Re-attempt from history</span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-ink">
            {question.paperName || question.paper.toUpperCase()}
          </h2>
        </div>

        <a
          href="#/history"
          className="px-4 py-2 rounded-xl border border-line-strong bg-surface text-xs font-medium text-ink hover:bg-subtle transition-colors"
        >
          ← History
        </a>
      </div>

      <QuestionCard
        key={question.id}
        question={question}
        index={0}
        paper={question.paper}
        label="Retry"
        noSkip
        nextLabel="Back to history →"
        hasNext={false}
        onResult={() => {}}
        onNext={() => {
          window.location.hash = '#/history';
        }}
      />

      {prev.length > 0 && (
        <div className="rounded-2xl border border-line bg-surface surface-card p-5 sm:p-6 space-y-3">
          <h2 className="font-mono text-xs uppercase tracking-wider text-muted">
            Previous attempts
          </h2>
          <ul className="divide-y divide-line">
            {prev.map((a) => (
              <li key={a.id} className="flex items-center justify-between gap-4 py-2.5 text-sm">
                <span className="text-ink-2">{fmtDate(a.createdAt)}</span>
                <ScoreBadge score={a.score} status={a.status} />
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
