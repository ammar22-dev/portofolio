import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

/**
 * Contextual editorial cursor follower for desktop fine pointers (lg+, mouse only).
 * Keeps the native OS cursor intact for zero precision loss, floating as a restrained
 * accent ring that morphs into a high-contrast pill label over `[data-cursor]` targets.
 */
export function StudioCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(pointer: fine) and (min-width: 1024px)').matches
      : false
  );
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState('');
  const [interactive, setInteractive] = useState(false);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  const x = useSpring(rawX, { stiffness: 360, damping: 32, mass: 0.35 });
  const y = useSpring(rawY, { stiffness: 360, damping: 32, mass: 0.35 });

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine) and (min-width: 1024px)');
    const handleChange = (e) => setEnabled(e.matches);
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    if (!enabled || prefersReducedMotion) return undefined;

    const handlePointerMove = (e) => {
      if (e.pointerType !== 'mouse') return;
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);

      const target = e.target instanceof Element ? e.target : null;
      const cursorEl = target?.closest('[data-cursor]');
      const nextLabel = cursorEl?.getAttribute('data-cursor') || '';
      setLabel((prev) => (prev === nextLabel ? prev : nextLabel));

      const isActionable = Boolean(
        cursorEl ||
          target?.closest('a[href], button:not(:disabled), [role="button"], [role="tab"]')
      );
      setInteractive((prev) => (prev === isActionable ? prev : isActionable));
    };

    const handleMouseLeave = () => {
      setVisible(false);
      setLabel('');
      setInteractive(false);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [enabled, prefersReducedMotion, rawX, rawY]);

  if (!enabled || prefersReducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y }}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.16 }}
      className="pointer-events-none fixed top-0 left-0 z-[75] hidden lg:block will-change-transform"
    >
      <AnimatePresence mode="wait">
        {label ? (
          <motion.div
            key={`label-${label}`}
            initial={{ opacity: 0, scale: 0.85, x: 14, y: 14 }}
            animate={{ opacity: 1, scale: 1, x: 16, y: 16 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            style={{ boxShadow: 'var(--card-shadow)' }}
            className="inline-flex items-center px-3 py-1.5 rounded-full bg-[var(--accent-primary)] text-[var(--accent-on-primary)] font-mono text-[11px] font-semibold tracking-tight whitespace-nowrap"
          >
            {label}
          </motion.div>
        ) : (
          <motion.div
            key="ring"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{
              opacity: interactive ? 0.85 : 0.42,
              scale: interactive ? 1.45 : 1,
            }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            className="-translate-x-1/2 -translate-y-1/2 w-5 h-5 rounded-full border border-[var(--accent-primary)]"
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}
