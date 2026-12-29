import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Maximize2 } from 'lucide-react';
import { CursorInspectStage } from './MotionPrimitives';

/**
 * Clean editorial application showcase frame for real project screenshots.
 * Displays real project metadata and active view label without fake URLs or terminal chrome.
 * Includes subtle scroll-driven image parallax inside the clipped frame for both mobile and desktop.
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
    <div
      ref={stageRef}
      className={`rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-ground)] overflow-hidden transition-colors duration-200 ${className}`}
    >
      {/* Authentic Studio App Frame Header */}
      <div className="px-3.5 py-2.5 bg-[var(--surface-card)] border-b border-[var(--border-subtle)] flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 min-w-0">
          {indexLabel && (
            <span className="font-mono text-[11px] font-semibold px-1.5 py-0.5 rounded bg-[var(--surface-band)] text-[var(--accent-text)] border border-[var(--border-subtle)] shrink-0">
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
              <span className="font-mono text-xs text-[var(--ink-secondary)] truncate">
                {viewLabel}
              </span>
            </>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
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
              className="inline-flex items-center justify-center w-11 h-11 -my-1.5 -mr-1.5 rounded-lg text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-hover)] active:scale-95 transition-all duration-150"
            >
              <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Interactive Screenshot Stage with Optional Scroll-Driven Micro-Parallax */}
      <CursorInspectStage label={inspectLabel} className="bg-[var(--surface-ground)]">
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
