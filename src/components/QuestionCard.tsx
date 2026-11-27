import { useEffect, useRef, useState } from 'react';
import { diffLabel } from '../data/papers.ts';
import {
  MIN_ANSWER,
  apiFetch,
  fmt1,
  parseScore,
  readNdjson,
  scoreTone,
} from '../lib/api.ts';
import { isCloudSignedIn, saveCloudQuizAttempt } from '../lib/cloudSync.ts';
import type { QuizQuestion } from '../types.ts';
import { CaseBrief } from './CaseBrief.tsx';

interface QuestionCardProps {
  question: QuizQuestion;
  index: number;
  paper: string;
  sessionId?: string;
  label?: string;
  noSkip?: boolean;
  nextLabel?: string;
  hasNext: boolean;
  onResult: (result: { score: number | null; skipped?: boolean }) => void;
  onNext: () => void;
}

export function FeedbackContent({ text }: { text: string }) {
  const lines = text
    .replace(/^.*SCORE:.*$/im, '')
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);

  const blocks: Array<
    | { kind: 'list'; items: string[] }
    | { kind: 'labeled'; label: string; body: string }
    | { kind: 'para'; body: string }
  > = [];

  for (const line of lines) {
    if (/^[-•*]\s+/.test(line)) {
      const cleaned = line.replace(/^[-•*]\s+/, '').replace(/\*\*/g, '');
      const last = blocks[blocks.length - 1];
      if (last && last.kind === 'list') {
        last.items.push(cleaned);
      } else {
        blocks.push({ kind: 'list', items: [cleaned] });
      }
      continue;
    }

    const clean = line.replace(/\*\*/g, '');
    const lab = clean.match(/^(Conceptual|Practical|Model answer|Tip):\s*(.*)$/i);
    if (lab) {
      blocks.push({ kind: 'labeled', label: lab[1], body: lab[2] });
    } else {
      blocks.push({ kind: 'para', body: clean });
    }
  }

  return (
    <div className="space-y-3 text-[15px] leading-relaxed text-ink-2">
      {blocks.map((block, idx) => {
        if (block.kind === 'list') {
          return (
            <ul key={idx} className="list-disc pl-5 space-y-1.5">
              {block.items.map((item, j) => (
                <li key={j}>{item}</li>
              ))}
            </ul>
          );
        }
        if (block.kind === 'labeled') {
          return (
            <p key={idx}>
              <strong className="font-semibold text-ink">{block.label}: </strong>
              {block.body}
            </p>
          );
        }
        return <p key={idx}>{block.body}</p>;
      })}
    </div>
  );
}

export function ScoreBadge({
  score,
  status,
  pending = false,
}: {
  score: number | null | undefined;
  status?: string;
  pending?: boolean;
}) {
  if (pending) {
    return (
      <span className="font-mono text-xs font-medium text-muted tabular-nums whitespace-nowrap shrink-0">
        Evaluating…
      </span>
    );
  }
  if (score != null) {
    const tone = scoreTone(score);
    const toneClass =
      tone === 'good'
        ? 'text-positive'
        : tone === 'mid'
          ? 'text-caution'
          : 'text-negative';
    const labelText = tone === 'good' ? 'Strong' : tone === 'mid' ? 'Passing' : 'Needs work';
    return (
      <span
        className={`inline-flex items-center gap-1.5 font-mono text-xs font-semibold tabular-nums whitespace-nowrap shrink-0 ${toneClass}`}
      >
        <span>{fmt1(score)}/10</span>
        <span aria-hidden="true" className="opacity-50">
          ·
        </span>
        <span>{labelText}</span>
      </span>
    );
  }
  return (
    <span className="font-mono text-xs font-medium text-muted whitespace-nowrap shrink-0">
      {status === 'skipped' ? 'Skipped' : 'Unanswered'}
    </span>
  );
}

export function QuestionCard({
  question,
  index,
  paper,
  sessionId,
  label,
  noSkip = false,
  nextLabel,
  hasNext,
  onResult,
  onNext,
}: QuestionCardProps) {
  const [answer, setAnswer] = useState('');
  const [warn, setWarn] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [feedbackText, setFeedbackText] = useState('');
  const [liveScore, setLiveScore] = useState<number | null>(null);
  const [evalError, setEvalError] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    setAnswer('');
    setWarn(null);
    setSubmitting(false);
    setDone(false);
    setFeedbackText('');
    setLiveScore(null);
    setEvalError(null);
    return () => {
      abortRef.current?.abort();
    };
  }, [question.id]);

  const words = answer.trim().split(/\s+/).filter(Boolean).length;

  async function evaluate() {
    const trimmed = answer.trim();
    if (trimmed.length < MIN_ANSWER) {
      setWarn('Write a little more before submitting: cover both (a) and (b).');
      textareaRef.current?.focus();
      return;
    }

    setWarn(null);
    setEvalError(null);
    setSubmitting(true);
    setFeedbackText('');
    setLiveScore(null);

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    let accText = '';
    let serverScore: number | null | undefined;

    try {
      const res = await apiFetch('/api/quiz/evaluate', {
        method: 'POST',
        body: JSON.stringify({
          paper,
          questionId: question.id,
          question,
          answer: trimmed,
        }),
        signal: controller.signal,
      });
      if (!res.ok) throw new Error(`Server responded ${res.status}`);

      for await (const msg of readNdjson<{
        type: string;
        text?: string;
        score?: number | null;
        message?: string;
      }>(res, controller.signal)) {
        if (msg.type === 'delta' && msg.text) {
          accText += msg.text;
          setFeedbackText(accText);
          const parsed = parseScore(accText);
          if (parsed != null && /SCORE:\s*\d+(?:\.\d+)?(?:\s*\/\s*10|\s*$|\n)/i.test(accText)) {
            setLiveScore(parsed);
          }
        } else if (msg.type === 'done') {
          serverScore = msg.score;
        } else if (msg.type === 'error') {
          throw new Error(msg.message || 'Evaluation failed');
        }
      }

      if (!accText) throw new Error('No feedback returned');

      const finalScore = serverScore !== undefined ? serverScore : parseScore(accText);
      if (isCloudSignedIn()) {
        saveCloudQuizAttempt(
          question,
          {
            status: 'answered',
            answer: trimmed,
            feedback: accText,
            score: finalScore,
          },
          sessionId,
        ).catch(() => {});
      }
      setLiveScore(finalScore);
      setDone(true);
      setSubmitting(false);
      onResult({ score: finalScore });
    } catch (err) {
      if (controller.signal.aborted) return;
      setSubmitting(false);
      setEvalError(
        err instanceof Error && err.message
          ? err.message
          : 'Feedback is unavailable right now. Your answer is still here: try submitting again.',
      );
    }
  }

  function handleSkip() {
    if (question.id) {
      apiFetch('/api/quiz/skip', {
        method: 'POST',
        body: JSON.stringify({ questionId: question.id }),
        keepalive: true,
      }).catch(() => {});
      if (isCloudSignedIn()) {
        saveCloudQuizAttempt(
          question,
          {
            status: 'skipped',
            answer: '',
            feedback: '',
            score: null,
          },
          sessionId,
        ).catch(() => {});
      }
    }
    onResult({ score: null, skipped: true });
    onNext();
  }

  return (
    <article className="rounded-2xl border border-line bg-surface surface-card p-5 sm:p-7 space-y-6">
      <div className="space-y-1.5 border-b border-line pb-4">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm">
          <span className="font-serif text-xl font-bold text-ink tabular-nums">
            {label || `Q${index + 1}`}
          </span>
          <span aria-hidden="true" className="text-muted">
            ·
          </span>
          <span
            className={`text-xs font-medium ${
              question.caseType === 'live' ? 'text-positive' : 'text-violet-tone'
            }`}
          >
            {question.caseType === 'live' ? 'Live news' : 'Past case'}
          </span>
          {question.difficulty && (
            <>
              <span aria-hidden="true" className="text-muted">
                ·
              </span>
              <span className="text-xs font-medium text-accent-text">
                {diffLabel(question.difficulty)}
              </span>
            </>
          )}
          <span aria-hidden="true" className="text-muted">
            ·
          </span>
          <span className="text-ink-2 font-medium">{question.topic}</span>
        </div>

        {(question.chapterRef || question.questionStyle) && (
          <p className="font-mono text-xs text-muted">
            {[question.chapterRef, question.questionStyle].filter(Boolean).join(' · ')}
          </p>
        )}
      </div>

      <CaseBrief question={question} />

      <div className="space-y-3">
        <textarea
          ref={textareaRef}
          rows={6}
          value={answer}
          readOnly={submitting || done}
          onChange={(e) => {
            setAnswer(e.target.value);
            if (warn) setWarn(null);
          }}
          onKeyDown={(e) => {
            if ((e.metaKey || e.ctrlKey) && e.key === 'Enter' && !submitting && !done) {
              evaluate();
            }
          }}
          aria-label="Your answer"
          placeholder={
            paper === 'mc'
              ? 'Answer like a case quiz. (a) Lay out your structure: issue tree, key hypotheses and the data you need. (b) Do the maths, then give a top-down recommendation…'
              : 'Answer both parts. Start with (a) the concept and its provision, then (b) how it applies to this case…'
          }
          className="w-full min-h-[160px] sm:min-h-[190px] rounded-xl border border-line-strong bg-canvas p-4 text-[15px] leading-relaxed text-ink placeholder:text-muted focus:border-accent focus:outline-none read-only:opacity-80 transition-colors"
        />

        {warn && (
          <p role="alert" className="text-sm font-medium text-accent-text">
            {warn}
          </p>
        )}

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
          <span className="font-mono text-xs text-muted tabular-nums">
            {words} word{words === 1 ? '' : 's'}
            <span className="hidden sm:inline"> · Ctrl/⌘ + Enter to submit</span>
          </span>

          <div className="flex items-center gap-2.5 w-full sm:w-auto">
            {!done ? (
              <>
                {!noSkip && (
                  <button
                    type="button"
                    disabled={submitting}
                    onClick={handleSkip}
                    className="flex-1 sm:flex-none text-center px-4 py-2 text-sm font-medium rounded-lg border border-line-strong text-ink hover:bg-subtle transition-colors disabled:opacity-50 whitespace-nowrap cursor-pointer"
                  >
                    Skip
                  </button>
                )}
                <button
                  type="button"
                  disabled={submitting}
                  onClick={evaluate}
                  className="flex-1 sm:flex-none text-center px-5 py-2 text-sm font-semibold rounded-lg bg-accent text-white hover:bg-accent-hover transition-colors disabled:opacity-50 whitespace-nowrap cursor-pointer"
                >
                  {submitting ? 'Evaluating…' : 'Submit answer'}
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={onNext}
                className="w-full sm:w-auto text-center px-5 py-2 text-sm font-semibold rounded-lg bg-accent text-white hover:bg-accent-hover transition-colors whitespace-nowrap cursor-pointer"
              >
                {nextLabel || (hasNext ? 'Next question →' : 'See summary →')}
              </button>
            )}
          </div>
        </div>
      </div>

      {(submitting || feedbackText || evalError) && (
        <div
          aria-live="polite"
          className="border-t border-line pt-6 space-y-3"
        >
          <div className="flex items-center justify-between gap-3">
            <h4 className="font-serif text-lg font-bold text-ink">Examiner feedback</h4>
            <ScoreBadge score={liveScore} pending={submitting && liveScore == null} />
          </div>

          {evalError ? (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-negative/25 bg-negative-soft px-4 py-3">
              <p className="text-sm font-medium text-negative">{evalError}</p>
              <button
                type="button"
                onClick={evaluate}
                className="px-3 py-1.5 rounded-lg bg-accent text-white text-xs font-semibold hover:bg-accent-hover transition-colors shrink-0 cursor-pointer"
              >
                Retry evaluation
              </button>
            </div>
          ) : feedbackText ? (
            <FeedbackContent text={feedbackText} />
          ) : (
            <p className="text-sm text-muted">Reviewing your answer against the rubric…</p>
          )}
        </div>
      )}
    </article>
  );
}
