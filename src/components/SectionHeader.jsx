import { motion, useReducedMotion } from 'framer-motion';
import { MaskLine } from './MotionPrimitives';

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

export function SectionHeader({
  as = 'h2',
  id,
  index,
  eyebrow,
  title,
  description,
}) {
  const prefersReducedMotion = useReducedMotion();
  const Heading = as === 'h1' ? 'h1' : 'h2';
  const headingSize =
    as === 'h1'
      ? 'text-[clamp(1.85rem,3.8vw,2.75rem)] font-bold'
      : 'text-[clamp(1.4rem,2.5vw,1.95rem)] font-semibold';

  return (
    <div className="mb-7 sm:mb-9">
      {(eyebrow || index) && (
        <div className="flex items-center gap-2.5 mb-2.5">
          {index && (
            <span className="font-mono text-xs text-[var(--accent-text)] font-semibold">
              {index}
            </span>
          )}
          <motion.span
            aria-hidden="true"
            initial={prefersReducedMotion ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.42, ease: EASE_EDITORIAL }}
            style={{ transformOrigin: '0% 50%' }}
            className="h-px w-6 bg-[var(--accent-primary)] block"
          />
          {eyebrow && (
            <span className="text-xs font-medium text-[var(--ink-secondary)]">
              {eyebrow}
            </span>
          )}
        </div>
      )}
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-3 sm:gap-4">
        <Heading
          id={id}
          className={`font-display ${headingSize} text-[var(--ink-primary)] tracking-tight leading-tight`}
        >
          <MaskLine onMount={as === 'h1'}>{title}</MaskLine>
        </Heading>
        {description && (
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.44, delay: 0.08, ease: EASE_EDITORIAL }}
            className="text-[var(--ink-secondary)] text-sm sm:text-[0.95rem] max-w-lg leading-relaxed"
          >
            {description}
          </motion.p>
        )}
      </div>
    </div>
  );
}
