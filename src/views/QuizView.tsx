import { useEffect, useMemo, useRef, useState } from 'react';
import { LocalLeaderboard } from '../components/LocalLeaderboard.tsx';
import { QuestionCard } from '../components/QuestionCard.tsx';
import { DIFFICULTIES, PAPERS, diffLabel, paperById } from '../data/papers.ts';
import { getTopicsForPaperAndDifficulty } from '../data/quizTopics.ts';
import { apiFetch, apiJson, fmt1, getCity, loadNews, readNdjson } from '../lib/api.ts';
import {
  getCloudHistory,
  isCloudSignedIn,
  saveCloudQuizSessionAndQuestion,
} from '../lib/cloudSync.ts';
import {
  getLeaderboard,
  getModuleBoard,
  recordLeaderboardScore,
  subscribeLeaderboard,
  syncHistorySessions,
  type LeaderboardEntry,
  type RecordOutcome,
} from '../lib/leaderboard.ts';
import type { DifficultyId, HistorySession, QuizCaseMix, QuizQuestion } from '../types.ts';

interface QuizResult {
  score: number | null;
  skipped?: boolean;
}

export function QuizView({ hashSearch }: { hashSearch: string }) {
  const params = new URLSearchParams(hashSearch);
  const urlPaper = params.get('paper');

  const [paper, setPaper] = useState<string>(paperById(urlPaper)?.id || 'fr');
  const [difficulty, setDifficulty] = useState<DifficultyId>('intermediate');
  const [topicId, setTopicId] = useState<string>('all');
  const [caseMix, setCaseMix] = useState<QuizCaseMix>('mixed');
  const [count, setCount] = useState<number>(5);
  const [fresh, setFresh] = useState<boolean>(true);

  const [phase, setPhase] = useState<'setup' | 'running' | 'summary'>('setup');
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [results, setResults] = useState<Record<number, QuizResult>>({});
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [streamDone, setStreamDone] = useState<boolean>(false);
  const [statusMsg, setStatusMsg] = useState<string>('Drafting your first question…');
  const [failure, setFailure] = useState<string | null>(null);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>(() => getLeaderboard());
  const [lastOutcome, setLastOutcome] = useState<RecordOutcome | null>(null);

  const abortRef = useRef<AbortController | null>(null);
  const sessionRunKeyRef = useRef<string>('');
  const sessionCreatedAtRef = useRef<string>('');
  const recordedRunKeyRef = useRef<string>('');
  const paperBtnRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const difficultyStepRef = useRef<HTMLDivElement | null>(null);
  const questionsStepRef = useRef<HTMLDivElement | null>(null);
  const launchStepRef = useRef<HTMLDivElement | null>(null);

  function smoothScrollTo(el: HTMLElement | null) {
    if (!el) return;
    requestAnimationFrame(() => {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  useEffect(() => {
    loadNews().catch(() => {});
    const unsubBoard = subscribeLeaderboard(setLeaderboard);

    if (isCloudSignedIn()) {
      const cloudSessions = getCloudHistory();
      if (cloudSessions && cloudSessions.length > 0) {
        setLeaderboard(syncHistorySessions(cloudSessions));
      }
    } else {
      apiJson<{ sessions: HistorySession[] }>('/api/history')
        .then((data) => {
          if (!isCloudSignedIn() && Array.isArray(data.sessions) && data.sessions.length > 0) {
            setLeaderboard(syncHistorySessions(data.sessions));
          }
        })
        .catch(() => {});
    }

    return () => {
      abortRef.current?.abort();
      unsubBoard();
    };
  }, []);

  const prevUrlPaperRef = useRef<string | null>(urlPaper);
  useEffect(() => {
    if (urlPaper && paperById(urlPaper) && urlPaper !== prevUrlPaperRef.current) {
      prevUrlPaperRef.current = urlPaper;
      abortRef.current?.abort();
      setPhase('setup');
      setPaper(urlPaper);
      setTopicId('all');
    } else {
      prevUrlPaperRef.current = urlPaper;
    }
  }, [urlPaper]);

  useEffect(() => {
    const targetPaper = paperById(urlPaper)?.id;
    if (!targetPaper) return;
    let cancelled = false;
    const scrollToPaper = () => {
      if (cancelled) return;
      const el = paperBtnRefs.current[targetPaper];
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    };
    const raf1 = requestAnimationFrame(() => {
      requestAnimationFrame(scrollToPaper);
    });
    const timer = window.setTimeout(scrollToPaper, 140);
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf1);
      window.clearTimeout(timer);
    };
  }, [urlPaper]);

  const filteredTopics = useMemo(
    () => getTopicsForPaperAndDifficulty(paper, difficulty),
    [paper, difficulty],
  );

  const activeDifficultyInfo = useMemo(
    () => DIFFICULTIES.find((d) => d.id === difficulty) || DIFFICULTIES[1],
    [difficulty],
  );

  const selectedTopicSpec = useMemo(
    () => (topicId === 'all' ? null : filteredTopics.find((t) => t.id === topicId) || null),
    [topicId, filteredTopics],
  );

  useEffect(() => {
    if (topicId !== 'all' && !filteredTopics.some((t) => t.id === topicId)) {
      setTopicId('all');
    }
  }, [filteredTopics, topicId]);

  useEffect(() => {
    if (phase !== 'summary') return;
    const runKey = sessionRunKeyRef.current;
    if (!runKey || recordedRunKeyRef.current === runKey) return;

    const scored = Object.values(results).filter((r) => r.score != null);
    if (!scored.length) return;

    recordedRunKeyRef.current = runKey;
    const avg = scored.reduce((acc, r) => acc + (r.score || 0), 0) / scored.length;
    const bestQuestionScore = Math.max(...scored.map((r) => r.score!));
    const outcome = recordLeaderboardScore({
      sessionKey: `quiz:${runKey}`,
      paper,
      difficulty,
      avgScore: avg,
      bestQuestionScore,
      answeredCount: scored.length,
      totalQuestions: questions.length || count,
    });
    setLeaderboard(outcome.entries);
    setLastOutcome(outcome);
  }, [phase, results, paper, difficulty, questions.length, count]);

  function stopQuizToSetup() {
    abortRef.current?.abort();
    setPhase('setup');
  }

  async function launchQuiz() {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    sessionRunKeyRef.current =
      typeof crypto !== 'undefined' && crypto.randomUUID
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
    sessionCreatedAtRef.current = new Date().toISOString();
    setLastOutcome(null);
    setQuestions([]);
    setResults({});
    setCurrentIdx(0);
    setStreamDone(false);
    setFailure(null);
    setStatusMsg(`Filtering ${activeDifficultyInfo.label} topics & drafting questions…`);
    setPhase('running');

    try {
      const tz = (() => {
        try {
          return Intl.DateTimeFormat().resolvedOptions().timeZone;
        } catch {
          return undefined;
        }
      })();
      const res = await apiFetch('/api/quiz/start', {
        method: 'POST',
        body: JSON.stringify({
          paper,
          difficulty,
          count,
          fresh,
          topicId: topicId === 'all' ? undefined : topicId,
          caseMix,
          city: getCity() || undefined,
          tz,
        }),
        signal: controller.signal,
      });

      if (!res.ok) throw new Error(`Server responded ${res.status}`);

      for await (const msg of readNdjson<{
        type: string;
        message?: string;
        question?: QuizQuestion;
      }>(res, controller.signal)) {
        if (msg.type === 'status' && msg.message) {
          setStatusMsg(msg.message);
        } else if (msg.type === 'question' && msg.question) {
          if (isCloudSignedIn()) {
            saveCloudQuizSessionAndQuestion(
              {
                id: sessionRunKeyRef.current,
                paper,
                paperName: paperById(paper)?.name || paper.toUpperCase(),
                difficulty,
                createdAt: sessionCreatedAtRef.current,
              },
              msg.question,
            ).catch(() => {});
          }
          setQuestions((prev) =>
            prev.some((existing) => existing.id === msg.question!.id)
              ? prev
              : [...prev, msg.question!],
          );
        } else if (msg.type === 'error') {
          setFailure(msg.message || 'Could not generate more questions.');
        }
      }
    } catch {
      if (controller.signal.aborted) return;
      setFailure('Couldn’t reach the quiz service. Check your connection and try again.');
    } finally {
      if (!controller.signal.aborted) {
        setStreamDone(true);
      }
    }
  }

  const activePaper = paperById(paper);
  const totalSlots = streamDone ? Math.max(1, questions.length) : count;
  const activeModuleTop = getModuleBoard(leaderboard, paper, 1)[0] || null;

  if (phase === 'setup') {
    return (
      <section className="space-y-8 min-w-0">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] text-accent-text mb-2">
            <span className="h-px w-5 bg-accent" aria-hidden="true" />
            <span>Mock viva · Guided setup</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-ink [text-wrap:balance]">
            Set up your interview quiz
          </h1>
          <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-ink-2">
            Pick a subject, difficulty tier and session length to start a case-based viva with
            instant examiner scoring.
          </p>
        </div>

        <div className="rounded-2xl border border-line bg-surface surface-card p-5 sm:p-8 space-y-8 min-w-0">
          {/* Step 01: Paper Selection */}
          <div className="space-y-6">
            {(
              [
                ['ca', '01 · CA Final papers'],
                ['pro', '01 · Professional tracks'],
              ] as const
            ).map(([groupId, label]) => (
              <div key={groupId} className="space-y-3">
                <h2 className="text-xs font-semibold text-muted">{label}</h2>
                <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                  {PAPERS.filter((p) => p.group === groupId).map((p) => {
                    const selected = paper === p.id;
                    return (
                      <button
                        key={p.id}
                        id={`quiz-paper-${p.id}`}
                        ref={(el) => {
                          paperBtnRefs.current[p.id] = el;
                        }}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => {
                          setPaper(p.id);
                          setTopicId('all');
                          smoothScrollTo(difficultyStepRef.current);
                        }}
                        className={`scroll-mt-24 text-left rounded-xl border p-4 transition-colors flex flex-col gap-0.5 cursor-pointer ${
                          selected
                            ? 'border-accent bg-accent-soft text-ink ring-1 ring-accent'
                            : 'border-line bg-canvas/40 text-ink hover:border-line-strong hover:bg-subtle/50'
                        }`}
                      >
                        <span className="font-serif text-lg font-bold text-ink">{p.short}</span>
                        <span className="text-xs text-ink-2">{p.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Step 02: Difficulty & Topic */}
          <div
            ref={difficultyStepRef}
            className="space-y-4 pt-6 border-t border-line scroll-mt-24"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-xs font-semibold text-muted">
                02 · Difficulty &amp; topic ({activePaper?.short || paper.toUpperCase()})
              </h2>
              <span className="text-xs font-medium text-accent-text">
                {activeDifficultyInfo.focusTag}
              </span>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-3">
              {DIFFICULTIES.map((d) => {
                const selected = difficulty === d.id;
                const topicCount = getTopicsForPaperAndDifficulty(paper, d.id).length;
                return (
                  <button
                    key={d.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => {
                      setDifficulty(d.id);
                      smoothScrollTo(questionsStepRef.current);
                    }}
                    className={`text-left rounded-xl border p-4 transition-colors space-y-1 cursor-pointer ${
                      selected
                        ? 'border-accent bg-accent-soft text-ink ring-1 ring-accent'
                        : 'border-line bg-canvas/40 text-ink hover:border-line-strong hover:bg-subtle/50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-serif text-base font-bold text-ink">{d.label}</span>
                      <span className="font-mono text-xs text-accent-text tabular-nums">
                        {topicCount} topics
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-ink-2">{d.summary}</p>
                  </button>
                );
              })}
            </div>

            {filteredTopics.length > 0 && (
              <div className="pt-2 space-y-2.5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <label
                    htmlFor="quiz-topic-filter"
                    className="text-xs font-medium text-ink-2"
                  >
                    Focus topic (optional · {filteredTopics.length} available)
                  </label>
                  <select
                    id="quiz-topic-filter"
                    value={topicId}
                    onChange={(e) => setTopicId(e.target.value)}
                    className="w-full sm:w-auto sm:min-w-[300px] max-w-full rounded-lg border border-line bg-canvas px-3 py-2 text-xs font-medium text-ink focus:border-accent focus:outline-none"
                  >
                    <option value="all">
                      All {filteredTopics.length} {activeDifficultyInfo.label.toLowerCase()}-tier
                      topics (varied mix)
                    </option>
                    {filteredTopics.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.chapterRef} — {t.topic}
                      </option>
                    ))}
                  </select>
                </div>

                {selectedTopicSpec && (
                  <p className="text-xs text-ink-2 leading-relaxed rounded-lg bg-subtle/60 px-3.5 py-2.5">
                    <strong className="font-semibold text-ink">
                      {selectedTopicSpec.questionStyle}:
                    </strong>{' '}
                    {selectedTopicSpec.complexityScope}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Step 03: Session options */}
          <div
            ref={questionsStepRef}
            className="grid gap-5 sm:grid-cols-3 pt-6 border-t border-line scroll-mt-24"
          >
            <div className="space-y-2">
              <h2 className="text-xs font-semibold text-muted">03 · Questions</h2>
              <div className="grid grid-cols-4 rounded-xl border border-line bg-subtle/60 p-1">
                {[3, 5, 8, 10].map((n) => (
                  <button
                    key={n}
                    type="button"
                    aria-pressed={count === n}
                    onClick={() => {
                      setCount(n);
                      smoothScrollTo(launchStepRef.current);
                    }}
                    className={`py-1.5 rounded-lg text-sm font-medium tabular-nums transition-colors cursor-pointer ${
                      count === n
                        ? 'bg-surface text-ink font-semibold shadow-xs'
                        : 'text-ink-2 hover:text-ink'
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <h2 className="text-xs font-semibold text-muted">Case mix</h2>
              <div className="grid grid-cols-3 rounded-xl border border-line bg-subtle/60 p-1">
                {(
                  [
                    ['mixed', 'Mixed'],
                    ['live', 'Live news'],
                    ['past', 'Landmark'],
                  ] as const
                ).map(([val, label]) => (
                  <button
                    key={val}
                    type="button"
                    aria-pressed={caseMix === val}
                    onClick={() => setCaseMix(val)}
                    className={`py-1.5 px-2 rounded-lg text-xs font-medium transition-colors text-center cursor-pointer ${
                      caseMix === val
                        ? 'bg-surface text-ink font-semibold shadow-xs'
                        : 'text-ink-2 hover:text-ink'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <h2 className="text-xs font-semibold text-muted">Rotation</h2>
              <div className="grid grid-cols-2 rounded-xl border border-line bg-subtle/60 p-1">
                {(
                  [
                    [true, 'Fresh set'],
                    [false, 'Any'],
                  ] as const
                ).map(([val, label]) => (
                  <button
                    key={String(val)}
                    type="button"
                    aria-pressed={fresh === val}
                    onClick={() => setFresh(val)}
                    className={`py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                      fresh === val
                        ? 'bg-surface text-ink font-semibold shadow-xs'
                        : 'text-ink-2 hover:text-ink'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Launch Row */}
          <div ref={launchStepRef} className="pt-6 border-t border-line space-y-3 scroll-mt-24">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
              <span>
                Fresh set rotates away from recently practised topics in your chosen tier.
              </span>
              {activeModuleTop && (
                <span className="font-mono text-accent-text tabular-nums">
                  {activePaper?.short || paper.toUpperCase()} personal best:{' '}
                  {activeModuleTop.avgScore.toFixed(1)}/10
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={launchQuiz}
              className="w-full py-3.5 px-6 rounded-xl bg-accent text-white font-semibold text-base hover:bg-accent-hover transition-colors cursor-pointer"
            >
              Start {activeDifficultyInfo.label} interview ({count} questions) →
            </button>
          </div>
        </div>

        <LocalLeaderboard
          entries={leaderboard}
          selectedPaper={paper}
          onSelectPaper={setPaper}
          onEntriesChange={setLeaderboard}
        />
      </section>
    );
  }

  if (phase === 'summary') {
    const scored = Object.values(results).filter((r) => r.score != null);
    const avg = scored.length
      ? scored.reduce((acc, r) => acc + (r.score || 0), 0) / scored.length
      : null;

    return (
      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] text-accent-text mb-1.5">
              <span className="h-px w-5 bg-accent" aria-hidden="true" />
              <span>Quiz complete · {diffLabel(difficulty)}</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-ink">
              {activePaper?.name || paper}
            </h2>
          </div>
          <button
            type="button"
            onClick={stopQuizToSetup}
            className="px-4 py-2 rounded-xl border border-line-strong bg-surface text-xs font-semibold text-ink hover:bg-subtle transition-colors cursor-pointer"
          >
            Change paper
          </button>
        </div>

        <div className="rounded-2xl border border-line bg-surface surface-card p-7 md:p-9 text-center space-y-6">
          <div>
            <p className="text-xs font-medium text-accent-text">Session average</p>
            <div className="mt-2 flex items-baseline justify-center gap-2">
              <span className="font-serif text-6xl font-bold text-ink tabular-nums">
                {avg == null ? '—' : avg.toFixed(1)}
              </span>
              <span className="text-sm text-muted">/ 10 average</span>
            </div>
            {lastOutcome && (
              <p
                className={`mt-3 text-xs font-medium ${
                  lastOutcome.isModuleRecord ? 'text-positive' : 'text-ink-2'
                }`}
              >
                {lastOutcome.isModuleRecord
                  ? lastOutcome.previousBest != null
                    ? `New ${activePaper?.short || paper.toUpperCase()} personal best — ${lastOutcome.entry.avgScore.toFixed(1)}/10 (beat ${lastOutcome.previousBest.toFixed(1)}/10)`
                    : `First ${activePaper?.short || paper.toUpperCase()} benchmark logged — ${lastOutcome.entry.avgScore.toFixed(1)}/10`
                  : `Saved to benchmarks · ${activePaper?.short || paper.toUpperCase()} personal best is ${lastOutcome.previousBest?.toFixed(1)}/10`}
              </p>
            )}
            {scored.length === 0 && (
              <p className="mt-2 text-xs text-muted">
                All questions were skipped — answer at least one question to record a benchmark.
              </p>
            )}
            {failure && questions.length < count && (
              <p className="mt-2 text-xs text-accent-text">{failure}</p>
            )}
          </div>

          <ol className="text-left divide-y divide-line border-y border-line">
            {questions.map((q, idx) => {
              const r = results[idx];
              return (
                <li key={q.id} className="flex flex-wrap items-center justify-between gap-3 py-3.5">
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`font-mono text-xs shrink-0 ${
                        q.caseType === 'live' ? 'text-positive' : 'text-violet-tone'
                      }`}
                    >
                      {q.caseType === 'live' ? 'Live' : 'Past'}
                    </span>
                    <span className="text-sm text-ink truncate">
                      {q.topic} · {q.caseTitle}
                    </span>
                  </div>
                  <span className="font-mono text-xs text-ink-2 tabular-nums shrink-0">
                    {r?.score != null
                      ? `${fmt1(r.score)}/10`
                      : r
                        ? 'skipped'
                        : 'not reached'}
                  </span>
                </li>
              );
            })}
          </ol>

          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={launchQuiz}
              className="px-5 py-2.5 rounded-xl bg-accent text-white text-sm font-semibold hover:bg-accent-hover transition-colors cursor-pointer"
            >
              New set, same settings
            </button>
            <button
              type="button"
              onClick={stopQuizToSetup}
              className="px-5 py-2.5 rounded-xl border border-line-strong text-ink text-sm font-semibold hover:bg-subtle transition-colors cursor-pointer"
            >
              Change settings
            </button>
            <a
              href="#/dashboard"
              className="px-5 py-2.5 rounded-xl border border-line-strong text-ink text-sm font-semibold hover:bg-subtle transition-colors"
            >
              View dashboard
            </a>
            <a
              href="#/history"
              className="px-5 py-2.5 rounded-xl border border-line-strong text-ink text-sm font-semibold hover:bg-subtle transition-colors"
            >
              Review history
            </a>
          </div>
        </div>

        <LocalLeaderboard
          entries={leaderboard}
          selectedPaper={paper}
          highlightEntryId={lastOutcome?.entry.id || null}
          onSelectPaper={(paperId) => {
            setPaper(paperId);
            setTopicId('all');
            setPhase('setup');
          }}
          onEntriesChange={setLeaderboard}
        />
      </section>
    );
  }

  // Running quiz phase
  const currentQuestion = questions[currentIdx];
  const hasNext = currentIdx + 1 < count && (!streamDone || questions.length > currentIdx + 1);

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] text-accent-text mb-1.5">
            <span className="h-px w-5 bg-accent" aria-hidden="true" />
            <span>Quiz in progress · {diffLabel(difficulty)}</span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-ink">
            {activePaper?.name || paper}
          </h2>
        </div>

        <button
          type="button"
          onClick={stopQuizToSetup}
          className="px-4 py-2 rounded-xl border border-line-strong bg-surface text-xs font-semibold text-ink hover:bg-subtle transition-colors cursor-pointer"
        >
          End session
        </button>
      </div>

      <div className="flex gap-1.5" aria-label="Quiz progress">
        {Array.from({ length: totalSlots }).map((_, i) => {
          const isDone = Boolean(results[i]);
          const isCurrent = i === currentIdx;
          const isReady = i < questions.length;
          return (
            <span
              key={i}
              title={`Question ${i + 1}`}
              className={`h-1.5 flex-1 rounded-full transition-colors ${
                isDone
                  ? 'bg-ink-solid'
                  : isCurrent
                    ? 'bg-accent'
                    : isReady
                      ? 'bg-line-strong'
                      : 'bg-line'
              }`}
            />
          );
        })}
      </div>

      {failure && questions.length > 0 && (
        <div
          role="status"
          className="rounded-xl border border-caution/30 bg-caution-soft px-4 py-2.5 text-xs font-medium text-caution"
        >
          {failure} Showing {questions.length} available question{questions.length === 1 ? '' : 's'}.
        </div>
      )}

      {currentQuestion ? (
        <QuestionCard
          key={currentQuestion.id}
          question={currentQuestion}
          index={currentIdx}
          paper={paper}
          sessionId={sessionRunKeyRef.current}
          hasNext={hasNext}
          onResult={(res) => {
            setResults((prev) => ({ ...prev, [currentIdx]: res }));
          }}
          onNext={() => {
            if (currentIdx + 1 < questions.length || (!streamDone && currentIdx + 1 < count)) {
              setCurrentIdx((idx) => idx + 1);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            } else {
              setPhase('summary');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
        />
      ) : streamDone && currentIdx > 0 && questions.length > 0 ? (
        <div className="rounded-2xl border border-line bg-surface surface-card p-10 text-center space-y-3">
          <h3 className="font-serif text-2xl font-bold text-ink">No further questions arrived</h3>
          <p className="text-sm text-ink-2 max-w-md mx-auto">
            {failure || 'The remaining questions could not be generated.'}
          </p>
          <button
            type="button"
            onClick={() => setPhase('summary')}
            className="px-5 py-2.5 rounded-xl bg-accent text-white text-sm font-semibold hover:bg-accent-hover transition-colors cursor-pointer"
          >
            View summary →
          </button>
        </div>
      ) : streamDone ? (
        <div className="rounded-2xl border border-line bg-surface surface-card p-10 text-center space-y-3">
          <h3 className="font-serif text-2xl font-bold text-ink">The quiz couldn’t start</h3>
          <p className="text-sm text-ink-2 max-w-md mx-auto">
            {failure || 'No questions were generated.'}
          </p>
          <button
            type="button"
            onClick={launchQuiz}
            className="px-5 py-2.5 rounded-xl bg-accent text-white text-sm font-semibold hover:bg-accent-hover transition-colors cursor-pointer"
          >
            Try again
          </button>
        </div>
      ) : (
        <div className="rounded-2xl border border-line bg-surface surface-card py-16 px-6 flex flex-col items-center gap-3 text-center">
          <div className="w-8 h-8 rounded-full border-2 border-line border-t-accent animate-spin" />
          <p className="text-sm font-medium text-ink-2">
            {currentIdx === 0 ? statusMsg : `Preparing question ${currentIdx + 1}…`}
          </p>
        </div>
      )}
    </section>
  );
}
