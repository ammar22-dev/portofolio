import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Compass, X } from 'lucide-react';
import { useRouter } from '../context/useRouter';
import { useTheme } from '../context/useTheme';

/**
 * Compact live architectural HUD displayed when Blueprint X-Ray Mode is enabled.
 * Reports real viewport dimensions, active route, theme, and accent token live.
 */
export function BlueprintHud() {
  const { blueprint, setBlueprint, theme, accent } = useTheme();
  const { currentPath } = useRouter();
  const [viewport, setViewport] = useState(() => ({
    w: typeof window !== 'undefined' ? window.innerWidth : 0,
    h: typeof window !== 'undefined' ? window.innerHeight : 0,
  }));

  useEffect(() => {
    if (!blueprint) return undefined;

    const handleResize = () => {
      setViewport({ w: window.innerWidth, h: window.innerHeight });
    };
    handleResize();
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, [blueprint]);

  return (
    <AnimatePresence>
      {blueprint && (
        <motion.aside
          aria-label="Inspektor Blueprint aktif"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
          style={{ boxShadow: 'var(--dialog-shadow)' }}
          className="fixed left-3 sm:left-6 bottom-[calc(5.25rem+env(safe-area-inset-bottom))] md:bottom-6 z-[55] flex items-center gap-2.5 pl-3.5 pr-1.5 py-1 rounded-full bg-[var(--surface-elevated)] border border-[var(--accent-primary)] font-mono text-[11px] text-[var(--ink-primary)]"
        >
          <Compass className="w-3.5 h-3.5 text-[var(--accent-text)] shrink-0" aria-hidden="true" />
          <span className="font-semibold text-[var(--accent-text)]">X-RAY</span>
          <span className="text-[var(--border-strong)]" aria-hidden="true">·</span>
          <span className="tabular-nums">
            {viewport.w}×{viewport.h}
          </span>
          <span className="hidden sm:inline text-[var(--border-strong)]" aria-hidden="true">·</span>
          <span className="hidden sm:inline text-[var(--ink-secondary)]">
            {currentPath} · {theme}/{accent}
          </span>
          <button
            type="button"
            onClick={() => setBlueprint(false)}
            aria-label="Matikan mode blueprint"
            className="inline-flex items-center justify-center w-11 h-11 -my-1 rounded-full text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-band)] active:scale-95 transition-all"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
