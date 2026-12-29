import { useCallback, useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { normalizeAccent } from '../data/accentPalettes';
import { ThemeContext } from './useTheme';

const THEME_STORAGE_KEY = 'portfolio-theme';
const ACCENT_STORAGE_KEY = 'portfolio-accent';

function getInitialAccent() {
  if (typeof window === 'undefined') return 'emerald';
  try {
    return normalizeAccent(window.localStorage.getItem(ACCENT_STORAGE_KEY));
  } catch {
    // Ignore storage access errors
  }
  return 'emerald';
}

function getInitialTheme() {
  if (typeof window === 'undefined') return 'dark';
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // Ignore storage access errors
  }
  const attr = document.documentElement.dataset.theme;
  if (attr === 'light' || attr === 'dark') return attr;
  return window.matchMedia?.('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

function applyThemeToDom(nextTheme) {
  const root = document.documentElement;
  root.dataset.theme = nextTheme;
  root.style.colorScheme = nextTheme;

  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute('content', nextTheme === 'light' ? '#FAF9F5' : '#090B10');
  }

  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
  } catch {
    // Ignore storage write errors
  }
}

function resolveOrigin(eventOrOrigin) {
  if (typeof window === 'undefined') return { x: 0, y: 0 };

  if (eventOrOrigin && typeof eventOrOrigin === 'object') {
    if (typeof eventOrOrigin.x === 'number' && typeof eventOrOrigin.y === 'number') {
      return { x: eventOrOrigin.x, y: eventOrOrigin.y };
    }
    if (
      typeof eventOrOrigin.clientX === 'number' &&
      typeof eventOrOrigin.clientY === 'number' &&
      (eventOrOrigin.clientX !== 0 || eventOrOrigin.clientY !== 0)
    ) {
      return { x: eventOrOrigin.clientX, y: eventOrOrigin.clientY };
    }
    const target = eventOrOrigin.currentTarget;
    if (target && typeof target.getBoundingClientRect === 'function') {
      const rect = target.getBoundingClientRect();
      return {
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
      };
    }
  }

  return { x: window.innerWidth - 56, y: 36 };
}

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(getInitialTheme);
  const [accent, setAccentState] = useState(getInitialAccent);
  const [blueprint, setBlueprint] = useState(false);

  useEffect(() => {
    applyThemeToDom(theme);
  }, [theme]);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.accent = accent;
    try {
      window.localStorage.setItem(ACCENT_STORAGE_KEY, accent);
    } catch {
      // Ignore storage write errors
    }
  }, [accent]);

  useEffect(() => {
    const root = document.documentElement;
    if (blueprint) {
      root.dataset.blueprint = 'true';
    } else {
      delete root.dataset.blueprint;
    }
  }, [blueprint]);

  const setTheme = useCallback((next) => {
    if (next === 'light' || next === 'dark') {
      setThemeState(next);
    }
  }, []);

  const setAccent = useCallback((next) => {
    setAccentState(normalizeAccent(next));
  }, []);

  const toggleBlueprint = useCallback(() => {
    setBlueprint((prev) => !prev);
  }, []);

  const toggleTheme = useCallback(
    (eventOrOrigin) => {
      const nextTheme = theme === 'dark' ? 'light' : 'dark';
      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (prefersReduced || typeof document === 'undefined') {
        setThemeState(nextTheme);
        return;
      }

      const root = document.documentElement;

      // Silky fallback cross-fade for browsers without View Transitions API
      if (typeof document.startViewTransition !== 'function') {
        root.classList.add('theme-smooth-fade');
        setThemeState(nextTheme);
        applyThemeToDom(nextTheme);
        window.setTimeout(() => {
          root.classList.remove('theme-smooth-fade');
        }, 520);
        return;
      }

      const { x, y } = resolveOrigin(eventOrOrigin);
      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      // Freeze CSS transitions during snapshot capture so the View Transition
      // reveals the crisp final target theme with zero muddy mid-transition flash
      root.classList.add('theme-transitioning');

      const transition = document.startViewTransition(() => {
        flushSync(() => {
          setThemeState(nextTheme);
        });
        applyThemeToDom(nextTheme);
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
              duration: 620,
              easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
              pseudoElement: '::view-transition-new(root)',
            }
          );
        })
        .catch(() => {
          // Graceful fallback if transition is interrupted
        });

      transition.finished
        .catch(() => {})
        .finally(() => {
          root.classList.remove('theme-transitioning');
        });
    },
    [theme]
  );

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
        toggleTheme,
        accent,
        setAccent,
        blueprint,
        setBlueprint,
        toggleBlueprint,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}
