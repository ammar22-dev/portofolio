import { motion, useReducedMotion } from 'framer-motion';
import { useTheme } from '../context/useTheme';

const EASE_LOGO = [0.22, 1, 0.36, 1];

/**
 * Bespoke geometric "MA" ligature brand mark for Mohammad Ammar Nasywa Rizqi.
 * Preserves its original signature emerald dot identity (#2ED39A dark / #047857 light)
 * consistent with favicon.svg regardless of the active website accent color.
 */
export function BrandLogo({ className = 'h-6 w-auto', animated = false }) {
  const { theme } = useTheme();
  const prefersReducedMotion = useReducedMotion();
  const shouldAnimate = animated && !prefersReducedMotion;
  const dotColor = theme === 'light' ? '#047857' : '#2ED39A';

  return (
    <svg
      viewBox="0 0 40 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Unified Geometric M + Shared Spine + A Outer Slope */}
      <motion.path
        d="M4.5 26V6L12.75 18.5L21 6V26"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={shouldAnimate ? { pathLength: 0, opacity: 0.2 } : false}
        animate={shouldAnimate ? { pathLength: 1, opacity: 1 } : undefined}
        transition={shouldAnimate ? { duration: 0.52, ease: EASE_LOGO } : undefined}
      />
      <motion.path
        d="M21 6L35.5 26"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={shouldAnimate ? { pathLength: 0, opacity: 0.2 } : false}
        animate={shouldAnimate ? { pathLength: 1, opacity: 1 } : undefined}
        transition={
          shouldAnimate ? { duration: 0.38, delay: 0.18, ease: EASE_LOGO } : undefined
        }
      />
      {/* Signature Original Brand Node inside the A arch (fixed to original brand emerald) */}
      <motion.circle
        cx="26.8"
        cy="23.2"
        r="2.6"
        fill={dotColor}
        initial={shouldAnimate ? { scale: 0, opacity: 0 } : false}
        animate={shouldAnimate ? { scale: 1, opacity: 1 } : undefined}
        transition={
          shouldAnimate ? { duration: 0.28, delay: 0.36, ease: EASE_LOGO } : undefined
        }
      />
    </svg>
  );
}
