import {
  ArrowRight,
  ChevronDown,
  LogIn,
  LogOut,
  Menu,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import {
  clearAuthError,
  getAuthSnapshot,
  getCloudStats,
  isCloudSignedIn,
  signInWithGoogle,
  signOutAccount,
  subscribeAuth,
  subscribeCloudQuizHistory,
  type AuthSnapshot,
} from '../lib/cloudSync.ts';
import { getFlashcardMastery, subscribeFlashcardMastery } from '../lib/mastery.ts';
import { getSavedItems, subscribeSavedItems } from '../lib/savedItems.ts';
import { BrandLogo } from './BrandLogo.tsx';
import { ThemeToggle } from './ThemeToggle.tsx';

interface HeaderProps {
  activeNav: string;
}

const PRIMARY_LINKS = [
  { key: 'news', href: '#/news', label: 'Newsroom' },
  { key: 'backstory', href: '#/backstory', label: 'Backstory' },
  { key: 'flashcards', href: '#/flashcards', label: 'Flashcards' },
  { key: 'doubts', href: '#/doubts', label: 'Doubts' },
];

const MORE_LINKS = [
  { key: 'amendments', href: '#/amendments', label: '2026 Amendments', desc: 'Income-tax Act 2025 & Ind AS' },
  { key: 'saved', href: '#/saved', label: 'Saved items', desc: 'Bookmarked stories & decks' },
  { key: 'history', href: '#/history', label: 'Quiz history', desc: 'Past questions & examiner notes' },
  { key: 'dashboard', href: '#/dashboard', label: 'Dashboard', desc: 'Score trends & weak areas' },
];

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'CA';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function Header({ activeNav }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [savedCount, setSavedCount] = useState(() => getSavedItems().length);
  const [masteredCount, setMasteredCount] = useState(
    () => Object.values(getFlashcardMastery()).filter((s) => s === 'mastered').length,
  );
  const [quizCount, setQuizCount] = useState(() =>
    isCloudSignedIn() ? getCloudStats()?.totals.sessions || 0 : 0,
  );
  const [authState, setAuthState] = useState<AuthSnapshot>(() => getAuthSnapshot());

  const moreRef = useRef<HTMLDivElement | null>(null);
  const accountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setSavedCount(getSavedItems().length);
    const unsubSaved = subscribeSavedItems((items) => setSavedCount(items.length));
    const unsubMastery = subscribeFlashcardMastery((map) => {
      setMasteredCount(Object.values(map).filter((s) => s === 'mastered').length);
    });
    const refreshQuizCount = () => {
      setQuizCount(isCloudSignedIn() ? getCloudStats()?.totals.sessions || 0 : 0);
    };
    const unsubHistory = subscribeCloudQuizHistory(refreshQuizCount);
    const unsubAuth = subscribeAuth((snap) => {
      setAuthState(snap);
      refreshQuizCount();
    });
    return () => {
      unsubSaved();
      unsubMastery();
      unsubHistory();
      unsubAuth();
    };
  }, []);

  useEffect(() => {
    if (!accountOpen && !menuOpen && !moreOpen) return;
    const onDocClick = (e: MouseEvent) => {
      const target = e.target as Node;
      if (accountOpen && accountRef.current && !accountRef.current.contains(target)) {
        setAccountOpen(false);
      }
      if (moreOpen && moreRef.current && !moreRef.current.contains(target)) {
        setMoreOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setAccountOpen(false);
        setMoreOpen(false);
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [accountOpen, menuOpen, moreOpen]);

  const isSignedIn = Boolean(authState.user);
  const isMoreActive = MORE_LINKS.some((l) => l.key === activeNav);

  // Basic user info displayed ONLY inside the Account popover / drawer when clicked
  const accountName =
    authState.user?.displayName?.trim() ||
    authState.profile?.displayName?.trim() ||
    'Study Account';
  const accountEmail = authState.user?.email?.trim() || '';
  const initials = getInitials(accountName);

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-canvas/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand */}
        <a
          href="#/"
          onClick={() => {
            setMenuOpen(false);
            setMoreOpen(false);
            setAccountOpen(false);
          }}
          className="inline-flex items-center gap-2.5 font-serif text-[16px] sm:text-lg font-bold tracking-tight text-ink whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <BrandLogo size={28} className="w-7 h-7 shrink-0" />
          <span>
            Concept <em className="font-medium italic text-accent">×</em> Application
          </span>
        </a>

        {/* Zone 2: Clean Architectural Single-Line Navigation */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-1 text-sm font-medium text-ink-2"
        >
          {PRIMARY_LINKS.map((link) => {
            const isActive = activeNav === link.key;
            return (
              <a
                key={link.key}
                href={link.href}
                className={`relative px-3.5 py-2 rounded-lg whitespace-nowrap shrink-0 transition-colors ${
                  isActive ? 'text-ink font-semibold' : 'hover:text-ink hover:bg-subtle/60'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="header-active-indicator"
                    transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                    className="absolute inset-x-3 -bottom-[11px] h-[2px] rounded-full bg-accent"
                  />
                )}
              </a>
            );
          })}

          <div ref={moreRef} className="relative">
            <button
              type="button"
              aria-expanded={moreOpen}
              onClick={() => {
                setAccountOpen(false);
                setMoreOpen((v) => !v);
              }}
              className={`relative inline-flex items-center gap-1 px-3.5 py-2 rounded-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                isMoreActive || moreOpen
                  ? 'text-ink font-semibold'
                  : 'hover:text-ink hover:bg-subtle/60'
              }`}
            >
              <span>Library</span>
              <ChevronDown
                size={14}
                className={`transition-transform duration-200 ${moreOpen ? 'rotate-180' : ''}`}
              />
              {isMoreActive && (
                <motion.span
                  layoutId="header-active-indicator"
                  transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                  className="absolute inset-x-3 -bottom-[11px] h-[2px] rounded-full bg-accent"
                />
              )}
            </button>

            <AnimatePresence>
              {moreOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.98 }}
                  transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute right-0 mt-2.5 w-68 rounded-2xl border border-line surface-card p-1.5 z-40"
                >
                  {MORE_LINKS.map((item) => {
                    const active = activeNav === item.key;
                    const showCount = item.key === 'saved' && savedCount > 0;
                    return (
                      <a
                        key={item.key}
                        href={item.href}
                        onClick={() => setMoreOpen(false)}
                        className={`flex items-start justify-between gap-2 rounded-xl px-3 py-2.5 transition-colors ${
                          active
                            ? 'bg-subtle text-ink'
                            : 'text-ink-2 hover:bg-subtle/70 hover:text-ink'
                        }`}
                      >
                        <div className="min-w-0">
                          <span className="block text-sm font-medium text-ink leading-tight">
                            {item.label}
                          </span>
                          <span className="block text-xs text-muted mt-0.5 leading-snug">
                            {item.desc}
                          </span>
                        </div>
                        {showCount && (
                          <span className="font-mono text-xs text-accent-text tabular-nums shrink-0 pt-0.5">
                            {savedCount}
                          </span>
                        )}
                      </a>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>

        {/* Zone 3: Animated Theme Toggle + Login / Account + Primary CTA */}
        <div className="flex items-center gap-2 shrink-0">
          <ThemeToggle compact />

          {isSignedIn ? (
            <div ref={accountRef} className="relative hidden sm:block">
              <button
                type="button"
                aria-expanded={accountOpen}
                aria-label="Account details"
                onClick={() => {
                  setMenuOpen(false);
                  setMoreOpen(false);
                  setAccountOpen((prev) => !prev);
                }}
                className="inline-flex items-center gap-2 h-9 rounded-xl border border-line bg-surface pl-1.5 pr-3 text-xs font-medium text-ink hover:border-line-strong hover:bg-subtle transition-colors whitespace-nowrap cursor-pointer"
              >
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-lg bg-ink-solid text-on-ink font-mono text-[10px] font-semibold tracking-tight shrink-0">
                  {initials}
                </span>
                <span>{authState.syncing ? 'Loading…' : 'Account'}</span>
                <ChevronDown
                  size={13}
                  className={`text-muted transition-transform duration-200 ${accountOpen ? 'rotate-180' : ''}`}
                />
              </button>

              <AnimatePresence>
                {accountOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 4, scale: 0.98 }}
                    transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute right-0 mt-2.5 w-76 rounded-2xl border border-line surface-card overflow-hidden z-40"
                  >
                    {/* Basic Account Header */}
                    <div className="p-4 flex items-center gap-3 bg-subtle/40 border-b border-line">
                      <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-ink-solid text-on-ink font-serif text-sm font-bold shrink-0">
                        {initials}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-ink truncate">{accountName}</p>
                        {accountEmail && (
                          <p className="text-xs text-muted truncate mt-0.5">{accountEmail}</p>
                        )}
                      </div>
                    </div>

                    {/* Study Snapshot Strip */}
                    <div className="grid grid-cols-3 divide-x divide-line border-b border-line bg-surface">
                      <div className="px-3 py-2.5 text-center">
                        <p className="font-serif text-base font-bold text-ink tabular-nums">
                          {quizCount}
                        </p>
                        <p className="text-[11px] text-muted">Quizzes</p>
                      </div>
                      <div className="px-3 py-2.5 text-center">
                        <p className="font-serif text-base font-bold text-ink tabular-nums">
                          {masteredCount}
                        </p>
                        <p className="text-[11px] text-muted">Mastered</p>
                      </div>
                      <div className="px-3 py-2.5 text-center">
                        <p className="font-serif text-base font-bold text-ink tabular-nums">
                          {savedCount}
                        </p>
                        <p className="text-[11px] text-muted">Saved</p>
                      </div>
                    </div>

                    {/* Quick Account Links */}
                    <div className="p-1.5 border-b border-line space-y-0.5">
                      <a
                        href="#/dashboard"
                        onClick={() => setAccountOpen(false)}
                        className="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium text-ink-2 hover:text-ink hover:bg-subtle transition-colors"
                      >
                        <span>Performance dashboard</span>
                        <ArrowRight size={12} className="text-muted" />
                      </a>
                      <a
                        href="#/saved"
                        onClick={() => setAccountOpen(false)}
                        className="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium text-ink-2 hover:text-ink hover:bg-subtle transition-colors"
                      >
                        <span>Saved items</span>
                        <ArrowRight size={12} className="text-muted" />
                      </a>
                      <a
                        href="#/history"
                        onClick={() => setAccountOpen(false)}
                        className="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium text-ink-2 hover:text-ink hover:bg-subtle transition-colors"
                      >
                        <span>Quiz history</span>
                        <ArrowRight size={12} className="text-muted" />
                      </a>
                    </div>

                    {/* Sign Out */}
                    <div className="p-2">
                      <button
                        type="button"
                        onClick={() => {
                          setAccountOpen(false);
                          signOutAccount();
                        }}
                        className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold text-ink-2 hover:text-negative hover:bg-negative-soft transition-colors cursor-pointer"
                      >
                        <LogOut size={13} />
                        <span>Log out</span>
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <button
              type="button"
              disabled={!authState.ready}
              onClick={() => signInWithGoogle()}
              className="hidden sm:inline-flex items-center gap-1.5 h-9 rounded-xl border border-line bg-surface px-3.5 text-xs font-medium text-ink hover:border-line-strong hover:bg-subtle transition-colors whitespace-nowrap shrink-0 disabled:opacity-50 cursor-pointer"
            >
              <LogIn size={14} className="text-muted" />
              <span>Login</span>
            </button>
          )}

          <a
            href="#/quiz"
            onClick={() => {
              setAccountOpen(false);
              setMoreOpen(false);
              setMenuOpen(false);
            }}
            className="inline-flex items-center justify-center h-9 px-3.5 sm:px-4 text-xs sm:text-sm font-semibold rounded-xl bg-accent text-white hover:bg-accent-hover transition-colors whitespace-nowrap shrink-0"
          >
            Start Quiz
          </a>

          <button
            type="button"
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-xl border border-line bg-surface text-ink hover:bg-subtle transition-colors shrink-0 cursor-pointer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => {
              setAccountOpen(false);
              setMoreOpen(false);
              setMenuOpen((prev) => !prev);
            }}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {authState.error && (
        <div
          role="alert"
          className="border-t border-negative/25 bg-negative-soft px-4 sm:px-6 py-2 flex items-center justify-between gap-3 text-xs text-negative"
        >
          <span className="min-w-0 break-words">{authState.error}</span>
          <button
            type="button"
            onClick={() => clearAuthError()}
            className="font-semibold underline shrink-0 cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            aria-label="Mobile"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden border-t border-line bg-surface"
          >
            <div className="px-4 py-4 space-y-4 max-h-[calc(100dvh-64px)] overflow-y-auto">
              <div className="space-y-1">
                <p className="px-3 pb-1 text-xs font-medium text-muted">Study</p>
                {[{ key: 'home', href: '#/', label: 'Home' }, ...PRIMARY_LINKS].map((link) => (
                  <a
                    key={link.key}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={`block py-2.5 px-3 rounded-xl text-sm font-medium transition-colors ${
                      activeNav === link.key
                        ? 'bg-subtle text-ink font-semibold'
                        : 'text-ink-2 hover:bg-subtle/60 hover:text-ink'
                    }`}
                  >
                    {link.label}
                  </a>
                ))}
              </div>

              <div className="space-y-1 pt-3 border-t border-line">
                <p className="px-3 pb-1 text-xs font-medium text-muted">Library &amp; progress</p>
                {MORE_LINKS.map((link) => {
                  const showCount = link.key === 'saved' && savedCount > 0;
                  return (
                    <a
                      key={link.key}
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className={`py-2.5 px-3 rounded-xl text-sm font-medium flex items-center justify-between transition-colors ${
                        activeNav === link.key
                          ? 'bg-subtle text-ink font-semibold'
                          : 'text-ink-2 hover:bg-subtle/60 hover:text-ink'
                      }`}
                    >
                      <span>{link.label}</span>
                      {showCount && (
                        <span className="font-mono text-xs text-accent-text tabular-nums">
                          {savedCount}
                        </span>
                      )}
                    </a>
                  );
                })}
              </div>

              <div className="pt-3 border-t border-line flex items-center justify-between gap-3 px-1">
                {isSignedIn ? (
                  <>
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-ink-solid text-on-ink font-serif text-xs font-bold shrink-0">
                        {initials}
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-ink truncate">{accountName}</p>
                        {accountEmail && (
                          <p className="text-[11px] text-muted truncate">{accountEmail}</p>
                        )}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        signOutAccount();
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-2 hover:text-negative px-3 py-1.5 rounded-lg border border-line shrink-0 cursor-pointer"
                    >
                      <LogOut size={13} />
                      <span>Log out</span>
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      signInWithGoogle();
                    }}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-ink px-3.5 py-2 rounded-xl border border-line hover:bg-subtle cursor-pointer"
                  >
                    <LogIn size={14} />
                    <span>Login</span>
                  </button>
                )}
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
