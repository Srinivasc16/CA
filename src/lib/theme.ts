export type ThemeMode = 'light' | 'dark';

const THEME_STORAGE_KEY = 'cxa-theme';
const listeners = new Set<(theme: ThemeMode) => void>();

function readInitialTheme(): ThemeMode {
  if (typeof document !== 'undefined' && document.documentElement.classList.contains('dark')) {
    return 'dark';
  }
  if (typeof window !== 'undefined') {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch {
      // ignore storage errors
    }
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
  }
  return 'light';
}

let currentTheme: ThemeMode = readInitialTheme();

function applyDomTheme(next: ThemeMode) {
  currentTheme = next;
  if (typeof document !== 'undefined') {
    document.documentElement.classList.toggle('dark', next === 'dark');
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', next === 'dark' ? '#090b10' : '#fafafa');
    }
  }
  try {
    localStorage.setItem(THEME_STORAGE_KEY, next);
  } catch {
    // ignore storage errors
  }
  for (const fn of listeners) fn(next);
}

export function getTheme(): ThemeMode {
  return currentTheme;
}

export function subscribeTheme(listener: (theme: ThemeMode) => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

interface ViewTransitionLike {
  ready: Promise<void>;
  finished: Promise<void>;
}

type DocumentWithVT = Document & {
  startViewTransition?: (cb: () => void) => ViewTransitionLike;
};

export function toggleThemeAnimated(origin?: { x: number; y: number }): ThemeMode {
  const next: ThemeMode = currentTheme === 'dark' ? 'light' : 'dark';

  if (typeof document === 'undefined' || typeof window === 'undefined') {
    applyDomTheme(next);
    return next;
  }

  const prefersReduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const doc = document as DocumentWithVT;

  if (!prefersReduced && typeof doc.startViewTransition === 'function') {
    const x = origin ? origin.x : window.innerWidth - 48;
    const y = origin ? origin.y : 28;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );

    const transition = doc.startViewTransition(() => {
      applyDomTheme(next);
    });

    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 500,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            pseudoElement: '::view-transition-new(root)',
          },
        );
      })
      .catch(() => {
        // fallback already applied
      });

    return next;
  }

  // Graceful smooth color transition fallback
  if (!prefersReduced) {
    document.documentElement.classList.add('theme-transitioning');
    window.setTimeout(() => {
      document.documentElement.classList.remove('theme-transitioning');
    }, 320);
  }
  applyDomTheme(next);
  return next;
}
