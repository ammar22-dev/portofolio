import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, animate, motion, useReducedMotion } from 'framer-motion';
import { useSmoothScroll } from '../context/useSmoothScroll';
import { useTheme } from '../context/useTheme';
import { PROFILE, PROJECTS, TECH_STACK } from '../data/portfolioData';
import { BrandLogo } from './BrandLogo';
import { TechIcon } from './TechIcons';

const INTRO_SESSION_KEY = 'ammar-portfolio-intro-v3';
const SHUTTER_COLUMNS = [0, 1, 2, 3, 4];
const GREETING_BEATS = [
  { word: 'Halo.', mono: '01 · Selamat Datang' },
  { word: 'Full Stack.', mono: '02 · Web Systems & UI' },
  { word: 'Ammar.dev', mono: '03 · Siap Dijelajahi' },
];
const PREVIEW_ICONS = ['laravel', 'react', 'mysql', 'tailwind', 'figma', 'antigravity'];

const TOTAL_SCREENSHOTS = PROJECTS.reduce(
  (sum, project) => sum + (project.screenshots?.length || 1),
  0
);
const TOTAL_TECH = TECH_STACK.reduce((sum, group) => sum + group.items.length, 0);

function shouldShowIntroInitially() {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return false;
  try {
    return window.sessionStorage.getItem(INTRO_SESSION_KEY) !== '1';
  } catch {
    return false;
  }
}

/**
 * Choreographed creative studio opening intro (~2.1s, 1x per session or replayable on demand).
 * Stage 1: Animated MA geometric ligature draw + kinetic greeting beat.
 * Stage 2: Monumental editorial counter (00 -> 100) + authentic tool icon pulse.
 * Stage 3: Staggered 5-blade architectural shutter lift revealing the live 3D Hero underneath.
 */
export function IntroCurtain({ replaySeq = 0 }) {
  const prefersReducedMotion = useReducedMotion();
  const { theme } = useTheme();
  const { stop, start } = useSmoothScroll();

  const [syncedReplaySeq, setSyncedReplaySeq] = useState(replaySeq);
  const [visible, setVisible] = useState(shouldShowIntroInitially);
  const [phase, setPhase] = useState('playing'); // 'playing' | 'exiting'
  const [progress, setProgress] = useState(0);
  const [beatIdx, setBeatIdx] = useState(0);

  if (replaySeq !== syncedReplaySeq) {
    setSyncedReplaySeq(replaySeq);
    if (replaySeq > 0 && !prefersReducedMotion) {
      setVisible(true);
      setPhase('playing');
      setProgress(0);
      setBeatIdx(0);
    }
  }

  const triggerExit = useCallback(() => {
    try {
      window.sessionStorage.setItem(INTRO_SESSION_KEY, '1');
    } catch {
      // Ignore storage write errors
    }
    setPhase('exiting');
  }, []);

  const dismissImmediately = useCallback(() => {
    try {
      window.sessionStorage.setItem(INTRO_SESSION_KEY, '1');
    } catch {
      // Ignore storage write errors
    }
    setVisible(false);
    setPhase('playing');
  }, []);

  // Lock body scroll & pause Lenis while intro is visible
  useEffect(() => {
    if (!visible || prefersReducedMotion) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    stop();

    const handleKeyDown = (e) => {
      if (e.key === 'Escape' || e.key === ' ') {
        e.preventDefault();
        triggerExit();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      start();
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [visible, prefersReducedMotion, stop, start, triggerExit]);

  // Run smooth 0 -> 100 counter & 3-beat greeting sequence (unhurried cinematic ~3.9s pacing)
  useEffect(() => {
    if (!visible || phase !== 'playing' || prefersReducedMotion) return undefined;

    const beatTimer1 = window.setTimeout(() => setBeatIdx(1), 950);
    const beatTimer2 = window.setTimeout(() => setBeatIdx(2), 1950);

    const controls = animate(0, 100, {
      duration: 2.85,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setProgress(Math.round(latest)),
      onComplete: () => {
        window.setTimeout(() => {
          triggerExit();
        }, 380);
      },
    });

    return () => {
      window.clearTimeout(beatTimer1);
      window.clearTimeout(beatTimer2);
      controls.stop();
    };
  }, [visible, phase, prefersReducedMotion, triggerExit]);

  // Unmount cleanly right after the 5 staggered shutter blades finish lifting
  useEffect(() => {
    if (!visible || phase !== 'exiting') return undefined;
    const unmountTimer = window.setTimeout(() => {
      setVisible(false);
      setPhase('playing');
    }, 1350);
    return () => window.clearTimeout(unmountTimer);
  }, [visible, phase]);

  if (prefersReducedMotion || !visible) return null;

  const isExiting = phase === 'exiting';
  const currentBeat = GREETING_BEATS[beatIdx] || GREETING_BEATS[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Pembukaan portofolio Mohammad Ammar Nasywa Rizqi"
      className="fixed inset-0 z-[90] overflow-hidden select-none"
    >
      {/* Layer 0: 5-Blade Architectural Staggered Shutter Columns */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid grid-cols-5"
      >
        {SHUTTER_COLUMNS.map((colIdx) => (
          <motion.div
            key={colIdx}
            initial={{ y: '0%' }}
            animate={isExiting ? { y: '-102%' } : { y: '0%' }}
            transition={{
              duration: 0.88,
              delay: isExiting ? colIdx * 0.085 : 0,
              ease: [0.76, 0, 0.24, 1],
            }}
            className="h-full bg-[var(--surface-ground)] border-r border-[var(--border-subtle)]/35 last:border-r-0 will-change-transform"
          />
        ))}
      </div>

      {/* Layer 1: Choreographed Foreground Stage */}
      <motion.div
        initial={{ opacity: 1, y: 0 }}
        animate={isExiting ? { opacity: 0, y: -24 } : { opacity: 1, y: 0 }}
        transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 h-full w-full flex flex-col justify-between px-5 py-6 sm:px-10 sm:py-9 text-[var(--ink-primary)]"
      >
        {/* Top Architectural Coordinate Strip */}
        <div className="max-w-7xl w-full mx-auto flex items-center justify-between gap-4">
          <div className="inline-flex items-center gap-2.5 font-mono text-[11px] sm:text-xs text-[var(--ink-muted)] min-w-0">
            <BrandLogo className="h-5 w-auto text-[var(--ink-primary)] shrink-0" />
            <span className="truncate text-[var(--ink-secondary)]">
              {PROFILE.shortName}
            </span>
            <span className="hidden sm:inline text-[var(--border-strong)]" aria-hidden="true">
              ·
            </span>
            <span className="hidden sm:inline truncate">
              Lamongan · 7.12° S, 112.42° E
            </span>
          </div>

          <button
            type="button"
            onClick={dismissImmediately}
            className="min-h-[44px] px-3 rounded-full font-mono text-xs text-[var(--ink-muted)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-band)] active:scale-95 transition-all shrink-0"
          >
            Lewati
          </button>
        </div>

        {/* Center Monumental Stage: Orbital MA Emblem + Kinetic Beat Word + Brand Signature */}
        <div className="max-w-7xl w-full mx-auto my-auto py-6 flex flex-col items-center text-center">
          {/* Geometric Orbital Ring framing the animated MA Monogram */}
          <div className="relative w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center mb-6 sm:mb-7">
            <svg
              aria-hidden="true"
              viewBox="0 0 112 112"
              className="absolute inset-0 w-full h-full -rotate-90"
            >
              <circle
                cx="56"
                cy="56"
                r="52"
                fill="none"
                stroke="var(--border-subtle)"
                strokeWidth="1"
              />
              <motion.circle
                cx="56"
                cy="56"
                r="52"
                fill="none"
                stroke="var(--accent-primary)"
                strokeWidth="1.75"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2.65, ease: [0.22, 1, 0.36, 1] }}
              />
            </svg>
            <BrandLogo animated className="h-9 sm:h-11 w-auto text-[var(--ink-primary)]" />
          </div>

          {/* 3-Beat Kinetic Masked Greeting */}
          <p className="font-mono text-[11px] sm:text-xs text-[var(--accent-text)] tracking-wide mb-2">
            {currentBeat.mono}
          </p>

          <div className="relative h-[clamp(3rem,12vw,7.4rem)] w-full overflow-hidden flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.p
                key={currentBeat.word}
                initial={{ y: '105%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                exit={{ y: '-105%', opacity: 0 }}
                transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-[clamp(2.6rem,10.5vw,6.8rem)] font-extrabold tracking-[-0.045em] leading-none text-[var(--ink-primary)]"
              >
                {beatIdx === 0 ? (
                  <span
                    style={{ fontFamily: 'var(--font-serif)' }}
                    className="italic font-normal text-[var(--accent-text)] tracking-normal"
                  >
                    {currentBeat.word}
                  </span>
                ) : beatIdx === 2 ? (
                  <>
                    AMMAR
                    <span
                      style={{ fontFamily: 'var(--font-serif)' }}
                      className="italic font-normal text-[var(--accent-text)] tracking-normal"
                    >
                      .dev
                    </span>
                  </>
                ) : (
                  currentBeat.word
                )}
              </motion.p>
            </AnimatePresence>
          </div>

          {/* Authentic Brand Tool Icons Strip */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 sm:mt-6 flex items-center justify-center gap-4 sm:gap-5"
          >
            {PREVIEW_ICONS.map((iconName) => (
              <TechIcon
                key={iconName}
                name={iconName}
                colored
                theme={theme}
                className="w-4 h-4 sm:w-5 sm:h-5 opacity-85"
              />
            ))}
          </motion.div>
        </div>

        {/* Bottom Progress Hairline & Oversized Counter */}
        <div className="max-w-7xl w-full mx-auto space-y-3">
          <div className="flex items-end justify-between gap-4">
            <div className="space-y-1 min-w-0">
              <p className="font-display text-xs sm:text-sm font-semibold text-[var(--ink-primary)] truncate">
                {PROFILE.name}
              </p>
              <p className="font-mono text-[11px] sm:text-xs text-[var(--ink-muted)]">
                0{PROJECTS.length} Proyek · {TOTAL_SCREENSHOTS} Layar · {TOTAL_TECH} Tools
              </p>
            </div>

            <p
              style={{ fontFamily: 'var(--font-serif)' }}
              className="italic text-[clamp(2.75rem,9vw,5.5rem)] leading-[0.82] text-[var(--ink-primary)] tabular-nums shrink-0"
            >
              {String(progress).padStart(2, '0')}
              <span className="text-[var(--accent-text)] text-[0.5em] ml-0.5">%</span>
            </p>
          </div>

          <div className="h-[2px] w-full bg-[var(--border-subtle)] overflow-hidden">
            <div
              style={{ width: `${progress}%` }}
              className="h-full bg-[var(--accent-primary)] transition-[width] duration-75"
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
