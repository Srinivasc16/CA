import { useState } from 'react';
import { diffLabel, paperById } from '../data/papers.ts';
import { fmt1, fmtDate, scoreTone } from '../lib/api.ts';
import {
  clearLeaderboard,
  getAllModuleHighScores,
  getModuleBoard,
  type LeaderboardEntry,
} from '../lib/leaderboard.ts';

interface LocalLeaderboardProps {
  entries: LeaderboardEntry[];
  selectedPaper: string;
  highlightEntryId?: string | null;
  onSelectPaper?: (paperId: string) => void;
  onEntriesChange: (entries: LeaderboardEntry[]) => void;
}

function scoreColorClass(score: number): string {
  const tone = scoreTone(score);
  if (tone === 'good') return 'text-positive';
  if (tone === 'mid') return 'text-caution';
  return 'text-negative';
}

export function LocalLeaderboard({
  entries,
  selectedPaper,
  highlightEntryId,
  onSelectPaper,
  onEntriesChange,
}: LocalLeaderboardProps) {
  const [tab, setTab] = useState<'module' | 'all'>('module');
  const [confirmClear, setConfirmClear] = useState<boolean>(false);

  const activePaper = paperById(selectedPaper);
  const moduleBoard = getModuleBoard(entries, selectedPaper, 8);
  const allModuleRows = getAllModuleHighScores(entries);
  const completedModulesCount = allModuleRows.filter((r) => r.best != null).length;
  const topModuleEntry = moduleBoard[0] || null;

  function handleConfirmClear() {
    const next = clearLeaderboard();
    onEntriesChange(next);
    setConfirmClear(false);
  }

  return (
    <div className="rounded-2xl border border-line bg-surface surface-card p-5 sm:p-7 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-accent-text mb-1">Personal benchmarks</p>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-ink">
            High scores &amp; targets
          </h2>
        </div>

        <div className="inline-flex rounded-lg border border-line bg-subtle/60 p-0.5 self-start sm:self-auto">
          <button
            type="button"
            aria-pressed={tab === 'module'}
            onClick={() => setTab('module')}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
              tab === 'module'
                ? 'bg-surface text-ink shadow-xs'
                : 'text-ink-2 hover:text-ink'
            }`}
          >
            {activePaper?.short || selectedPaper.toUpperCase()} board
          </button>
          <button
            type="button"
            aria-pressed={tab === 'all'}
            onClick={() => setTab('all')}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer tabular-nums ${
              tab === 'all'
                ? 'bg-surface text-ink shadow-xs'
                : 'text-ink-2 hover:text-ink'
            }`}
          >
            All ({completedModulesCount}/{allModuleRows.length})
          </button>
        </div>
      </div>

      {tab === 'module' ? (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 py-3 border-y border-line text-sm text-ink-2">
            <div>
              {topModuleEntry ? (
                <>
                  <span className="text-xs font-medium text-accent-text mr-2">Target to beat</span>
                  <strong className="font-semibold text-ink tabular-nums">
                    {fmt1(topModuleEntry.avgScore)}/10
                  </strong>{' '}
                  · {diffLabel(topModuleEntry.difficulty)}
                </>
              ) : (
                <>
                  No high score recorded for{' '}
                  <strong className="text-ink">{activePaper?.name || selectedPaper}</strong> yet.
                  Finish a scored run to set your benchmark.
                </>
              )}
            </div>
            {topModuleEntry?.bestQuestionScore != null && (
              <span className="font-mono text-xs text-muted tabular-nums">
                Peak question: {fmt1(topModuleEntry.bestQuestionScore)}/10
              </span>
            )}
          </div>

          {moduleBoard.length > 0 ? (
            <ol className="divide-y divide-line">
              {moduleBoard.map((entry, idx) => {
                const isHighlighted = highlightEntryId === entry.id;
                const isFirst = idx === 0;
                return (
                  <li
                    key={entry.id}
                    className={`flex items-center justify-between gap-3 py-3 px-2 rounded-lg ${
                      isHighlighted ? 'bg-subtle/70' : ''
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`font-mono text-xs font-bold w-6 shrink-0 tabular-nums ${
                          isFirst ? 'text-accent-text' : 'text-muted'
                        }`}
                      >
                        #{idx + 1}
                      </span>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm">
                          <span className="font-semibold text-ink">
                            {isFirst ? 'Personal best' : `Run #${idx + 1}`}
                          </span>
                          {isHighlighted && (
                            <span className="text-xs font-medium text-positive">· This run</span>
                          )}
                        </div>
                        <p className="font-mono text-xs text-muted tabular-nums">
                          {diffLabel(entry.difficulty)} · {entry.answeredCount}/
                          {entry.totalQuestions} answered · {fmtDate(entry.achievedAt, false)}
                        </p>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <span
                        className={`font-serif text-xl font-bold tabular-nums ${scoreColorClass(entry.avgScore)}`}
                      >
                        {entry.avgScore.toFixed(1)}
                      </span>
                      <span className="font-mono text-xs text-muted">/10</span>
                    </div>
                  </li>
                );
              })}
            </ol>
          ) : (
            <p className="text-sm text-muted py-1">
              Your top runs for {activePaper?.short || selectedPaper.toUpperCase()} will rank here
              by average score, keeping your top 5 records per module.
            </p>
          )}
        </div>
      ) : (
        <div className="divide-y divide-line border-t border-line">
          {allModuleRows.map((row) => {
            const isSelected = row.paperId === selectedPaper;
            return (
              <div
                key={row.paperId}
                className={`flex flex-wrap items-center justify-between gap-3 py-3 px-2 rounded-lg ${
                  isSelected ? 'bg-subtle/70' : ''
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="font-serif text-base font-bold text-ink w-14 shrink-0">
                    {row.short}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-ink truncate">{row.name}</p>
                    <p className="font-mono text-xs text-muted tabular-nums">
                      {row.best
                        ? `${diffLabel(row.best.difficulty)} · ${row.runs} run${row.runs === 1 ? '' : 's'}`
                        : 'No runs recorded yet'}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  {row.best ? (
                    <div className="text-right">
                      <span
                        className={`font-serif text-lg font-bold tabular-nums ${scoreColorClass(row.best.avgScore)}`}
                      >
                        {row.best.avgScore.toFixed(1)}
                      </span>
                      <span className="font-mono text-xs text-muted">/10</span>
                    </div>
                  ) : (
                    <span className="font-mono text-xs text-muted">—</span>
                  )}

                  {onSelectPaper && (
                    <button
                      type="button"
                      onClick={() => {
                        onSelectPaper(row.paperId);
                        setTab('module');
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                        isSelected
                          ? 'bg-accent text-white'
                          : 'border border-line-strong text-ink hover:bg-subtle'
                      }`}
                    >
                      {isSelected ? 'Selected' : row.best ? 'Challenge' : 'Select'}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {entries.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-line">
          <span className="font-mono text-xs text-muted tabular-nums">
            {entries.length} score{entries.length === 1 ? '' : 's'} saved across{' '}
            {completedModulesCount} module{completedModulesCount === 1 ? '' : 's'}
          </span>

          {confirmClear ? (
            <div className="flex items-center gap-2">
              <span className="text-xs text-negative font-medium">Reset all scores?</span>
              <button
                type="button"
                onClick={handleConfirmClear}
                className="px-2.5 py-1 rounded-lg bg-negative text-white text-xs font-semibold cursor-pointer"
              >
                Confirm
              </button>
              <button
                type="button"
                onClick={() => setConfirmClear(false)}
                className="px-2.5 py-1 rounded-lg border border-line text-xs font-semibold text-ink-2 cursor-pointer"
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmClear(true)}
              className="text-xs font-medium text-muted hover:text-negative transition-colors cursor-pointer"
            >
              Reset board
            </button>
          )}
        </div>
      )}
    </div>
  );
}
