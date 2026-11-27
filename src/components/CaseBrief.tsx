import type { QuizQuestion } from '../types.ts';

export function CaseBrief({ question }: { question: QuizQuestion }) {
  return (
    <div className="space-y-5">
      <div className="rounded-xl bg-subtle/70 border border-line p-4 sm:p-5">
        <h3 className="font-serif text-lg sm:text-xl font-bold text-ink leading-snug">
          {question.caseTitle}
        </h3>
        {question.caseSource && (
          <p className="mt-1 text-xs text-muted italic">{question.caseSource}</p>
        )}
        <p className="mt-3 text-[15px] leading-relaxed text-ink-2 whitespace-pre-line">
          {question.scenario}
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 pt-1">
        <div className="space-y-1.5 md:pr-4 md:border-r md:border-line">
          <span className="block font-mono text-xs font-medium text-accent-text">
            (a) Conceptual
          </span>
          <p className="text-[15px] font-medium leading-relaxed text-ink">
            {question.conceptual}
          </p>
        </div>

        <div className="space-y-1.5">
          <span className="block font-mono text-xs font-medium text-accent-text">
            (b) Practical
          </span>
          <p className="text-[15px] font-medium leading-relaxed text-ink">
            {question.practical}
          </p>
        </div>
      </div>
    </div>
  );
}
