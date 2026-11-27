import { ArrowRight, ArrowUpRight, BookOpen, Layers, LogIn, Newspaper, UserCheck } from 'lucide-react';
import { useEffect, useState } from 'react';
import { DailyInsightCard } from '../components/DailyInsightCard.tsx';
import { FLASHCARDS } from '../data/flashcards.ts';
import { PAPERS } from '../data/papers.ts';
import {
  getAuthSnapshot,
  signInWithGoogle,
  subscribeAuth,
  type AuthSnapshot,
} from '../lib/cloudSync.ts';
import { getFlashcardMastery, subscribeFlashcardMastery } from '../lib/mastery.ts';
import { getSavedItems, subscribeSavedItems } from '../lib/savedItems.ts';

const PILLARS_TOP = [
  {
    n: '01',
    title: 'Live + landmark cases',
    text: 'Today’s RBI circulars and corporate filings sit beside Satyam, IL&FS, Vodafone and landmark Supreme Court rulings.',
  },
  {
    n: '02',
    title: 'Concept to application',
    text: 'Part (a) tests the governing Ind AS, SA or section. Part (b) requires you to compute, audit, advise or report.',
  },
  {
    n: '03',
    title: 'Instant examiner notes',
    text: 'Get a calibrated mark out of 10, a concise model answer, and specific examiner feedback within seconds.',
  },
];

const STUDY_TOOLS = [
  {
    n: '04',
    title: 'Questions history',
    text: 'Every question is archived with your written answer, examiner feedback and score so you can re-attempt weak areas.',
    href: '#/history',
    cta: 'Open history',
  },
  {
    n: '05',
    title: 'Performance dashboard',
    text: 'Track score trends, strongest and weakest topics, paper-by-paper averages and your daily practice streak.',
    href: '#/dashboard',
    cta: 'View dashboard',
  },
  {
    n: '06',
    title: 'M&A & markets desk',
    text: 'Dedicated deals and demergers desk alongside AI, hedge funds, investment banking, private equity and consulting.',
    href: '#/news?desk=ma',
    cta: 'Browse M&A desk',
  },
];

export function HomeView() {
  const caPapers = PAPERS.filter((p) => p.group === 'ca');
  const proPapers = PAPERS.filter((p) => p.group === 'pro');

  const [savedCount, setSavedCount] = useState(() => getSavedItems().length);
  const [masteredCount, setMasteredCount] = useState(
    () => Object.values(getFlashcardMastery()).filter((s) => s === 'mastered').length,
  );
  const [authState, setAuthState] = useState<AuthSnapshot>(() => getAuthSnapshot());

  useEffect(() => {
    setSavedCount(getSavedItems().length);
    const unsubSaved = subscribeSavedItems((items) => setSavedCount(items.length));
    const unsubMastery = subscribeFlashcardMastery((map) => {
      setMasteredCount(Object.values(map).filter((s) => s === 'mastered').length);
    });
    const unsubAuth = subscribeAuth(setAuthState);
    return () => {
      unsubSaved();
      unsubMastery();
      unsubAuth();
    };
  }, []);

  const todayFormatted = new Intl.DateTimeFormat('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date());

  return (
    <section className="space-y-16 sm:space-y-20">
      {/* Asymmetric Architectural Hero Split */}
      <div className="grid gap-10 lg:grid-cols-[1.22fr_0.78fr] lg:items-stretch pt-2 sm:pt-4">
        {/* Left Editorial Anchor */}
        <div className="flex flex-col justify-center space-y-6">
          <div className="inline-flex items-center gap-3 text-xs font-medium text-accent-text">
            <span className="h-px w-6 bg-accent" aria-hidden="true" />
            <span>CA Final &amp; Finance · Viva Practice Studio</span>
          </div>

          <h1 className="font-serif text-[36px] sm:text-5xl lg:text-[56px] font-bold leading-[1.06] tracking-tight text-ink [text-wrap:balance]">
            Where the syllabus meets the{' '}
            <span className="italic font-medium text-accent">
              balance sheet of the real world.
            </span>
          </h1>

          <p className="max-w-xl text-base sm:text-[17px] leading-relaxed text-ink-2">
            Every quiz pairs a CA Final standard with a real case—a headline from this week or a
            landmark ruling from the past. Explain the governing rule first, then apply it.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#/quiz"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-accent text-white font-semibold text-sm hover:bg-accent-hover transition-colors whitespace-nowrap"
            >
              <span>Start a viva quiz</span>
              <ArrowRight size={15} />
            </a>
            <a
              href="#/news"
              className="inline-flex items-center justify-center px-5 py-3 rounded-xl border border-line-strong bg-surface text-ink font-semibold text-sm hover:bg-subtle transition-colors whitespace-nowrap"
            >
              Read live news
            </a>
          </div>

          <nav
            aria-label="Quick study links"
            className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-sm text-ink-2"
          >
            <a href="#/backstory" className="hover:text-ink underline-offset-4 hover:underline">
              Backstory dossiers
            </a>
            <a href="#/flashcards" className="hover:text-ink underline-offset-4 hover:underline">
              Flashcards
            </a>
            <a
              href="#/amendments"
              className="text-accent-text font-medium hover:underline underline-offset-4"
            >
              2026 Amendments
            </a>
            <a href="#/doubts" className="hover:text-ink underline-offset-4 hover:underline">
              Resolve a doubt
            </a>
            <a href="#/saved" className="hover:text-ink underline-offset-4 hover:underline">
              Saved{savedCount > 0 ? ` (${savedCount})` : ''}
            </a>
          </nav>

          {!authState.user && authState.ready && (
            <div className="pt-1">
              <button
                type="button"
                onClick={() => signInWithGoogle()}
                className="inline-flex items-center gap-2 text-xs font-medium text-muted hover:text-ink transition-colors cursor-pointer"
              >
                <LogIn size={14} className="text-accent-text shrink-0" />
                <span>Login to save your progress, flashcards, doubts and scores across devices</span>
              </button>
            </div>
          )}
        </div>

        {/* Right Architectural Quick-Launch Desk Card */}
        <aside className="rounded-2xl border border-line surface-card flex flex-col justify-between overflow-hidden">
          <div className="px-5 py-4 border-b border-line flex items-center justify-between gap-2 bg-subtle/45">
            <span className="text-xs font-semibold text-ink">CA Final Quick Launch</span>
            <span className="font-mono text-[11px] text-muted">{todayFormatted}</span>
          </div>

          <div className="grid grid-cols-2 divide-x divide-y divide-line flex-1">
            {caPapers.map((p) => (
              <a
                key={p.id}
                href={`#/quiz?paper=${p.id}`}
                className="group p-4 flex flex-col justify-between gap-2 hover:bg-subtle/60 transition-colors"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="font-serif text-lg font-bold text-ink group-hover:text-accent transition-colors">
                    {p.short}
                  </span>
                  <ArrowUpRight
                    size={14}
                    className="text-muted group-hover:text-accent transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 shrink-0"
                  />
                </div>
                <span className="text-xs text-ink-2 leading-snug line-clamp-2">{p.name}</span>
              </a>
            ))}
          </div>

          <div className="px-5 py-3.5 border-t border-line bg-subtle/35 flex items-center justify-between gap-3 text-xs">
            <a
              href="#/flashcards"
              className="inline-flex items-center gap-1.5 font-medium text-ink-2 hover:text-ink transition-colors"
            >
              <Layers size={13} className="text-accent-text" />
              <span className="tabular-nums">
                {masteredCount > 0
                  ? `${masteredCount}/${FLASHCARDS.length} cards mastered`
                  : `${FLASHCARDS.length} syllabus flashcards`}
              </span>
            </a>
            <a
              href="#/amendments"
              className="inline-flex items-center gap-1 font-semibold text-accent-text hover:underline underline-offset-4"
            >
              <BookOpen size={13} />
              <span>2026 Act</span>
            </a>
          </div>
        </aside>
      </div>

      {/* Daily Professional Insight — Live Market Takeaway */}
      <div className="space-y-4">
        <DailyInsightCard />

        {authState.user && (
          <div className="rounded-2xl border border-line bg-surface surface-card px-5 py-3.5 flex flex-wrap items-center gap-2.5 text-sm">
            <UserCheck size={16} className="text-positive shrink-0" />
            <span className="text-ink-2">
              Signed in as{' '}
              <strong className="font-semibold text-ink">
                {authState.user.displayName || authState.user.email || 'Account'}
              </strong>
            </span>
            <span aria-hidden="true" className="text-muted">
              ·
            </span>
            <span className="font-medium text-positive">
              All progress saved to your account
            </span>
          </div>
        )}
      </div>

      {/* Swiss Hairline Architectural Pillars */}
      <div className="rounded-2xl border border-line surface-card grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-line overflow-hidden">
        {PILLARS_TOP.map((p) => (
          <article key={p.n} className="p-6 sm:p-7 space-y-2.5">
            <span className="font-mono text-xs font-medium text-accent-text tabular-nums">
              {p.n}
            </span>
            <h2 className="font-serif text-xl font-bold text-ink">{p.title}</h2>
            <p className="text-sm leading-relaxed text-ink-2">{p.text}</p>
          </article>
        ))}
      </div>

      {/* Professional Tracks Editorial Feature Band with Matching Architectural Grid */}
      <div className="rounded-2xl bg-[#0f172a] bg-grid-dark dark:bg-surface dark:border dark:border-line text-[#f8fafc] p-6 sm:p-9 md:p-11 grid gap-8 lg:grid-cols-[0.95fr_1.35fr] items-center">
        <div className="space-y-3.5">
          <div className="inline-flex items-center gap-2.5 text-xs font-medium text-orange-400">
            <span className="h-px w-5 bg-orange-400" aria-hidden="true" />
            <span>Professional tracks</span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold leading-tight [text-wrap:balance]">
            Beyond the CA Final syllabus
          </h2>
          <p className="text-sm sm:text-[15px] leading-relaxed text-slate-300">
            Interview-style viva sets for the roles Chartered Accountants step into: investment
            banking, private equity, hedge fund accounting and management consulting cases built on
            live deals.
          </p>
          <div className="pt-1">
            <a
              href="#/news?desk=ma"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-orange-300 hover:text-white transition-colors"
            >
              <Newspaper size={13} />
              <span>Explore M&amp;A and global markets desk</span>
              <ArrowRight size={13} />
            </a>
          </div>
        </div>

        <div className="grid gap-3 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {proPapers.map((p) => (
            <a
              key={p.id}
              href={`#/quiz?paper=${p.id}`}
              className="group flex flex-col justify-between gap-2 rounded-xl border border-white/12 bg-white/[0.04] backdrop-blur-xs p-4 hover:bg-accent hover:border-accent transition-colors"
            >
              <div className="flex items-start justify-between gap-2">
                <span className="font-serif text-lg font-bold text-white">{p.short}</span>
                <ArrowUpRight
                  size={14}
                  className="text-slate-400 group-hover:text-white transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 shrink-0"
                />
              </div>
              <span className="text-xs text-slate-300 group-hover:text-white/95 leading-snug">
                {p.name}
              </span>
            </a>
          ))}
        </div>
      </div>

      {/* Study Desk Navigation Strip */}
      <div className="grid gap-5 md:grid-cols-3">
        {STUDY_TOOLS.map((p) => (
          <a
            key={p.n}
            href={p.href}
            className="group flex flex-col justify-between gap-5 rounded-2xl border border-line surface-card p-6 hover:border-line-strong transition-colors"
          >
            <div className="space-y-2.5">
              <span className="font-mono text-xs font-medium text-accent-text tabular-nums">
                {p.n}
              </span>
              <h3 className="font-serif text-xl font-bold text-ink">{p.title}</h3>
              <p className="text-sm leading-relaxed text-ink-2">{p.text}</p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent-text group-hover:gap-2 transition-all">
              <span>{p.cta}</span>
              <ArrowRight size={13} />
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
