import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Maximize2 } from 'lucide-react';
import { CursorInspectStage } from './MotionPrimitives';

/**
 * Open, gallery-grade showcase frame for real project screenshots.
 * Eliminates nested box-inside-box chrome: pairs a light typographic caption bar
 * with a clean, edge-to-edge clipped media stage and subtle scroll micro-parallax.
 */
export function AppWindowFrame({
  indexLabel,
  title,
  viewLabel,
  shotPosition,
  onInspect,
  inspectLabel = 'Buka Studi Kasus',
  parallax = true,
  children,
  className = '',
}) {
  const prefersReducedMotion = useReducedMotion();
  const stageRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start end', 'end start'],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], ['-3.5%', '3.5%']);
  const useParallax = parallax && !prefersReducedMotion;

  return (
    <div ref={stageRef} className={`space-y-2 ${className}`}>
      {/* Minimal Open Editorial Caption Row (Zero boxed chrome) */}
      <div className="flex items-center justify-between gap-3 px-0.5">
        <div className="flex items-center gap-2 min-w-0">
          {indexLabel && (
            <span className="font-mono text-[11px] font-semibold text-[var(--accent-text)] shrink-0">
              {indexLabel}
            </span>
          )}
          <span className="text-xs font-medium text-[var(--ink-primary)] truncate">
            {title}
          </span>
          {viewLabel && (
            <>
              <span className="text-[var(--border-strong)] shrink-0" aria-hidden="true">
                /
              </span>
              <span className="font-mono text-xs text-[var(--ink-muted)] truncate">
                {viewLabel}
              </span>
            </>
          )}
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {shotPosition && (
            <span className="font-mono text-[11px] text-[var(--ink-muted)] hidden sm:inline">
              {shotPosition}
            </span>
          )}
          {onInspect && (
            <button
              type="button"
              onClick={onInspect}
              aria-label={`Perbesar studi kasus ${title}`}
              className="inline-flex items-center justify-center w-11 h-11 -my-2 -mr-2 rounded-full text-[var(--ink-secondary)] hover:text-[var(--accent-text)] hover:bg-[var(--surface-hover)]/70 active:scale-95 transition-all duration-150"
            >
              <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Borderless Clipped Screenshot Stage with Optional Scroll-Driven Micro-Parallax */}
      <CursorInspectStage
        label={inspectLabel}
        className="rounded-xl overflow-hidden bg-[var(--surface-ground)] ring-1 ring-[var(--border-subtle)]/70"
      >
        {!useParallax ? (
          children
        ) : (
          <motion.div
            style={{ y: parallaxY, scale: 1.08 }}
            className="will-change-transform"
          >
            {children}
          </motion.div>
        )}
      </CursorInspectStage>
    </div>
  );
}
