import { useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { useSmoothScroll } from '../context/useSmoothScroll';

/**
 * Floating circular scroll-to-top button with live SVG reading progress ring.
 * Sits cleanly above the mobile bottom dock on < md and in the bottom-right corner on md+.
 */
export function ScrollProgressButton({ hidden = false }) {
  const { scrollToTop } = useSmoothScroll();
  const prefersReducedMotion = useReducedMotion();
  const { scrollY, scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const nextVisible = latest > 360;
    setVisible((prev) => (prev === nextVisible ? prev : nextVisible));
  });

  const shouldShow = visible && !hidden;

  return (
    <AnimatePresence>
      {shouldShow && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          aria-label="Kembali ke atas halaman"
          title="Kembali ke atas"
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.85, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.85, y: 10 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="group fixed right-4 md:right-6 bottom-[calc(5.75rem+env(safe-area-inset-bottom))] md:bottom-6 z-30 w-12 h-12 rounded-full bg-[var(--surface-elevated)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] editorial-card flex items-center justify-center active:scale-95 transition-colors duration-150"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 48 48"
            className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none"
          >
            <circle
              cx="24"
              cy="24"
              r="21"
              fill="none"
              stroke="var(--border-subtle)"
              strokeWidth="2"
            />
            <motion.circle
              cx="24"
              cy="24"
              r="21"
              fill="none"
              stroke="var(--accent-primary)"
              strokeWidth="2.25"
              strokeLinecap="round"
              style={{ pathLength: prefersReducedMotion ? scrollYProgress : smoothProgress }}
            />
          </svg>
          <ArrowUp
            className="relative z-10 w-4 h-4 text-[var(--ink-primary)] group-hover:text-[var(--accent-text)] group-hover:-translate-y-0.5 transition-all duration-150"
            aria-hidden="true"
          />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
