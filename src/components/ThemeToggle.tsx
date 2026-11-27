import { Moon, Sun } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState, type MouseEvent } from 'react';
import { getTheme, subscribeTheme, toggleThemeAnimated, type ThemeMode } from '../lib/theme.ts';

interface ThemeToggleProps {
  compact?: boolean;
  className?: string;
}

export function ThemeToggle({ compact = true, className = '' }: ThemeToggleProps) {
  const [theme, setTheme] = useState<ThemeMode>(() => getTheme());

  useEffect(() => {
    setTheme(getTheme());
    return subscribeTheme(setTheme);
  }, []);

  const isDark = theme === 'dark';

  function handleClick(e: MouseEvent<HTMLButtonElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX || rect.left + rect.width / 2;
    const y = e.clientY || rect.top + rect.height / 2;
    toggleThemeAnimated({ x, y });
  }

  return (
    <motion.button
      type="button"
      onClick={handleClick}
      whileTap={{ scale: 0.92 }}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className={`relative inline-flex items-center justify-center gap-2 rounded-lg border border-line bg-surface text-ink hover:border-line-strong hover:bg-subtle transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
        compact ? 'w-9 h-9' : 'px-3 py-2 text-xs font-medium'
      } ${className}`}
    >
      <span className="relative w-4 h-4 flex items-center justify-center overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          {isDark ? (
            <motion.span
              key="sun"
              initial={{ rotate: -90, scale: 0.5, opacity: 0 }}
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              exit={{ rotate: 90, scale: 0.5, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 420, damping: 26 }}
              className="flex items-center justify-center text-amber-400"
            >
              <Sun size={16} strokeWidth={2} />
            </motion.span>
          ) : (
            <motion.span
              key="moon"
              initial={{ rotate: 90, scale: 0.5, opacity: 0 }}
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              exit={{ rotate: -90, scale: 0.5, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 420, damping: 26 }}
              className="flex items-center justify-center text-ink-2"
            >
              <Moon size={16} strokeWidth={2} />
            </motion.span>
          )}
        </AnimatePresence>
      </span>
      {!compact && <span>{isDark ? 'Light mode' : 'Dark mode'}</span>}
    </motion.button>
  );
}
