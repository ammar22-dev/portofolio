import { useEffect, useState } from 'react';
import { AnimatePresence, animate, motion, useReducedMotion } from 'framer-motion';
import { PROFILE } from '../data/portfolioData';

const INTRO_SESSION_KEY = 'ammar-portfolio-intro-seen';

function shouldShowIntro() {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return false;
  try {
    return window.sessionStorage.getItem(INTRO_SESSION_KEY) !== '1';
  } catch {
    return false;
  }
}

/**
 * Fast, one-time-per-session editorial opening curtain (0.85s).
 * Displays a crisp 00 -> 100 counter and studio monogram before lifting upward
 * to unveil the Hero stage. Skippable and disabled automatically under prefers-reduced-motion.
 */
export function IntroCurtain() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(shouldShowIntro);
  const [progress, setProgress] = useState(0);

  const dismiss = () => {
    try {
      window.sessionStorage.setItem(INTRO_SESSION_KEY, '1');
    } catch {
      // Ignore storage write errors
    }
    setVisible(false);
  };

  useEffect(() => {
    if (!visible || prefersReducedMotion) return undefined;

    const controls = animate(0, 100, {
      duration: 0.72,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setProgress(Math.round(latest)),
      onComplete: () => {
        window.setTimeout(() => {
          try {
            window.sessionStorage.setItem(INTRO_SESSION_KEY, '1');
          } catch {
            // Ignore storage write errors
          }
          setVisible(false);
        }, 160);
      },
    });

    return () => controls.stop();
  }, [visible, prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-label="Pembukaan portofolio"
          initial={{ y: '0%' }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.62, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[90] bg-[var(--surface-ground)] text-[var(--ink-primary)] flex flex-col justify-between p-6 sm:p-10 select-none"
        >
          {/* Top Metadata */}
          <div className="flex items-center justify-between gap-4">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-[var(--ink-secondary)]">
              <span
                className="inline-block w-2 h-2 rounded-full bg-[var(--accent-primary)]"
                aria-hidden="true"
              />
              <span>{PROFILE.name}</span>
            </div>
            <button
              type="button"
              onClick={dismiss}
              className="min-h-[44px] px-3 rounded-lg font-mono text-xs text-[var(--ink-muted)] hover:text-[var(--ink-primary)] transition-colors"
            >
              Lewati
            </button>
          </div>

          {/* Center Monumental Brand Mark */}
          <div className="max-w-7xl w-full mx-auto">
            <p className="font-mono text-xs text-[var(--accent-text)] mb-2">
              {PROFILE.role} · {PROFILE.location}
            </p>
            <p className="font-display text-[clamp(2.4rem,9vw,6.8rem)] font-extrabold tracking-[-0.05em] leading-[0.9] text-[var(--ink-primary)]">
              AMMAR
              <span
                style={{ fontFamily: 'var(--font-serif)' }}
                className="italic font-normal text-[var(--accent-text)]"
              >
                .dev
              </span>
            </p>
          </div>

          {/* Bottom Progress Bar & Counter */}
          <div className="max-w-7xl w-full mx-auto space-y-3">
            <div className="h-px w-full bg-[var(--border-subtle)] overflow-hidden">
              <div
                style={{ width: `${progress}%` }}
                className="h-full bg-[var(--accent-primary)] transition-[width] duration-75"
              />
            </div>
            <div className="flex items-center justify-between font-mono text-xs text-[var(--ink-muted)]">
              <span>Memuat kanvas interaktif</span>
              <span className="text-[var(--ink-primary)] font-semibold tabular-nums">
                {String(progress).padStart(2, '0')}%
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
