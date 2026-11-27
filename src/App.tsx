import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { BrandLogo } from './components/BrandLogo.tsx';
import { Header } from './components/Header.tsx';
import { hydrateSavedItems } from './lib/savedItems.ts';
import { AmendmentsView } from './views/AmendmentsView.tsx';
import { BackstoryView } from './views/BackstoryView.tsx';
import { DashboardView } from './views/DashboardView.tsx';
import { DoubtsView } from './views/DoubtsView.tsx';
import { FlashcardView } from './views/FlashcardView.tsx';
import { HistoryView } from './views/HistoryView.tsx';
import { HomeView } from './views/HomeView.tsx';
import { NewsView } from './views/NewsView.tsx';
import { PracticeView } from './views/PracticeView.tsx';
import { QuizView } from './views/QuizView.tsx';
import { SavedView } from './views/SavedView.tsx';

interface ParsedRoute {
  key: string;
  segments: string[];
  search: string;
}

function parseHash(): ParsedRoute {
  const raw = window.location.hash.replace(/^#\/?/, '');
  const [pathPart, search = ''] = raw.split('?');
  const segments = pathPart.split('/').filter(Boolean);
  return {
    key: segments[0] || '',
    segments,
    search,
  };
}

export default function App() {
  const [routeState, setRouteState] = useState<ParsedRoute>(parseHash);

  useEffect(() => {
    hydrateSavedItems().catch(() => {});
    const onHashChange = () => {
      const next = parseHash();
      setRouteState(next);
      const hasQuizPaperTarget =
        next.key === 'quiz' && Boolean(new URLSearchParams(next.search).get('paper'));
      if (!hasQuizPaperTarget) {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navMap: Record<string, string> = {
    '': 'home',
    news: 'news',
    backstory: 'backstory',
    flashcards: 'flashcards',
    amendments: 'amendments',
    doubts: 'doubts',
    saved: 'saved',
    quiz: 'quiz',
    history: 'history',
    practice: 'history',
    dashboard: 'dashboard',
  };
  const activeNav = navMap[routeState.key] || 'home';

  function renderView() {
    switch (routeState.key) {
      case 'news':
        return <NewsView hashSearch={routeState.search} />;
      case 'backstory':
        return <BackstoryView segments={routeState.segments} hashSearch={routeState.search} />;
      case 'flashcards':
        return <FlashcardView hashSearch={routeState.search} />;
      case 'amendments':
        return <AmendmentsView />;
      case 'doubts':
        return <DoubtsView hashSearch={routeState.search} />;
      case 'saved':
        return <SavedView />;
      case 'quiz':
        return <QuizView hashSearch={routeState.search} />;
      case 'history':
        return <HistoryView />;
      case 'practice':
        return <PracticeView questionId={routeState.segments[1] || ''} />;
      case 'dashboard':
        return <DashboardView />;
      default:
        return <HomeView />;
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-grid-canvas text-ink overflow-x-clip">
      <Header activeNav={activeNav} />

      <main
        id="app"
        tabIndex={-1}
        className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 pb-24 min-w-0 outline-none"
      >
        <motion.div
          key={routeState.key || 'home'}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
        >
          {renderView()}
        </motion.div>
      </main>

      <footer className="border-t border-line bg-surface/85 backdrop-blur-md">
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-9 flex flex-col sm:flex-row sm:items-start justify-between gap-6 text-xs leading-relaxed text-muted">
          <div className="space-y-2.5 max-w-2xl">
            <a
              href="#/"
              className="inline-flex items-center gap-2 font-serif text-sm font-bold text-ink"
            >
              <BrandLogo size={20} />
              <span>
                Concept <em className="font-medium italic text-accent">×</em> Application
              </span>
            </a>
            <p>
              Headlines are pulled live from RBI, SEBI, The Economic Times, Business Standard, Mint
              and The Hindu BusinessLine, plus M&amp;A, AI, investment banking, private equity,
              hedge fund, consulting, local and world desks. Verify AI-generated backstories and
              practice questions against original reporting and ICAI study material.
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2 shrink-0 text-ink-2">
            <a href="#/news" className="hover:text-ink transition-colors">
              Newsroom
            </a>
            <a href="#/flashcards" className="hover:text-ink transition-colors">
              Flashcards
            </a>
            <a href="#/amendments" className="hover:text-ink transition-colors">
              2026 Amendments
            </a>
            <a href="#/doubts" className="hover:text-ink transition-colors">
              Doubts
            </a>
            <a href="#/dashboard" className="hover:text-ink transition-colors">
              Dashboard
            </a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
