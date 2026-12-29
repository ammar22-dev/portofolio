import { useEffect, useRef, useState } from 'react';
import {
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';
import { useTheme } from '../context/useTheme';
import { TechIcon } from './TechIcons';

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

/**
 * Masked editorial line reveal: slides text up cleanly from an overflow clip.
 * Honors prefers-reduced-motion with instant visibility.
 */
export function MaskLine({ children, delay = 0, className = '', onMount = false }) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <span className={`block ${className}`}>{children}</span>;
  }

  return (
    <span className={`block overflow-hidden ${className}`}>
      <motion.span
        className="block"
        initial={{ y: '105%', opacity: 0.2 }}
        {...(onMount
          ? { animate: { y: '0%', opacity: 1 } }
          : {
              whileInView: { y: '0%', opacity: 1 },
              viewport: { once: true, amount: 0.2 },
            })}
        transition={{ duration: 0.48, delay, ease: EASE_EDITORIAL }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/**
 * Architectural hairline divider that draws cleanly from left to right.
 * Respects prefers-reduced-motion with instant full width.
 */
export function HairlineDraw({
  className = '',
  onMount = false,
  delay = 0,
}) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return (
      <div
        aria-hidden="true"
        className={`h-px w-full bg-[var(--border-subtle)] ${className}`}
      />
    );
  }

  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      {...(onMount
        ? { animate: { scaleX: 1 } }
        : {
            whileInView: { scaleX: 1 },
            viewport: { once: true, amount: 0.35 },
          })}
      transition={{ duration: 0.52, delay, ease: EASE_EDITORIAL }}
      style={{ transformOrigin: '0% 50%' }}
      className={`h-px w-full bg-[var(--border-subtle)] ${className}`}
    />
  );
}

/**
 * One-shot roll-up numeric counter for verifiable facts (R-17, R-39).
 * Renders the final value immediately under prefers-reduced-motion.
 */
export function CountUpStat({ value, padZero = false, duration = 0.65 }) {
  const prefersReducedMotion = useReducedMotion();
  const [display, setDisplay] = useState(() =>
    prefersReducedMotion ? value : 0
  );

  useEffect(() => {
    if (prefersReducedMotion) return;
    const controls = animate(0, value, {
      duration,
      ease: EASE_EDITORIAL,
      onUpdate: (latest) => {
        setDisplay(Math.round(latest));
      },
    });
    return () => controls.stop();
  }, [value, duration, prefersReducedMotion]);

  const currentValue = prefersReducedMotion ? value : display;
  const formatted = padZero
    ? String(currentValue).padStart(2, '0')
    : String(currentValue);

  return <span className="tabular-nums">{formatted}</span>;
}

/**
 * Clean, borderless horizontal tool-logo showcase driven strictly by scroll (MOTION 3).
 * Renders authentic official brand logos with crisp tool labels on a quiet editorial band
 * with soft left/right edge fade masks. Stops immediately when scrolling stops.
 */
export function ScrollKineticRibbon({ tools = [], onSelectTool }) {
  const prefersReducedMotion = useReducedMotion();
  const { theme } = useTheme();
  const trackRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  });

  const x = useTransform(smoothProgress, [0, 1], ['0%', '-34%']);
  const scrollVel = useVelocity(smoothProgress);
  const rawRibbonSkew = useTransform(scrollVel, [-1.5, 0, 1.5], [2.4, 0, -2.4]);
  const smoothRibbonSkew = useSpring(rawRibbonSkew, { stiffness: 200, damping: 28 });

  const renderToolItem = (tool, key, isDuplicate = false) => {
    const itemClass =
      'group inline-flex items-center gap-3 min-h-[44px] px-1 py-1.5 rounded-lg text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-150 shrink-0';

    const content = (
      <>
        <TechIcon
          name={tool.icon}
          colored
          theme={theme}
          className="w-6 h-6 sm:w-7 sm:h-7 shrink-0 opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-all duration-150"
        />
        <span className="font-display text-sm sm:text-base font-semibold tracking-tight whitespace-nowrap">
          {tool.name}
        </span>
      </>
    );

    if (onSelectTool) {
      return (
        <button
          key={key}
          type="button"
          tabIndex={isDuplicate ? -1 : undefined}
          aria-hidden={isDuplicate ? 'true' : undefined}
          aria-label={isDuplicate ? undefined : `Lihat proyek yang menggunakan ${tool.name}`}
          onClick={() => onSelectTool(tool.name)}
          className={itemClass}
        >
          {content}
        </button>
      );
    }

    return (
      <div
        key={key}
        aria-hidden={isDuplicate ? 'true' : undefined}
        className={itemClass}
      >
        {content}
      </div>
    );
  };

  return (
    <div
      ref={trackRef}
      aria-label="Logo teknologi dan perangkat yang dikuasai"
      className="relative overflow-x-clip border-y border-[var(--border-subtle)] bg-[var(--surface-ground)] py-6 sm:py-8 select-none transition-colors duration-200"
    >
      <div className="ribbon-edge-mask">
        <motion.div
          style={prefersReducedMotion ? undefined : { x, skewX: smoothRibbonSkew }}
          className="flex items-center gap-8 sm:gap-12 whitespace-nowrap px-4 sm:px-8 will-change-transform"
        >
          {tools.map((tool, idx) => renderToolItem(tool, `logo-${tool.icon}-${idx}`, false))}
          {tools.map((tool, idx) => renderToolItem(tool, `logo-dup-${tool.icon}-${idx}`, true))}
        </motion.div>
      </div>
    </div>
  );
}

/**
 * Scroll-linked sticky stacked showcase card (MOTION 3).
 * On desktop & standard laptops (min-width: 1024px & min-height: 560px), pins cleanly with staggered top offsets
 * so each incoming project covers the previous one with progressive depth scale.
 * On mobile, very short windows, single-item filtered lists, or prefers-reduced-motion, renders as standard vertical flow.
 */
export function StickyStackCard({
  children,
  index = 0,
  total = 4,
  enabled = true,
  className = '',
}) {
  const prefersReducedMotion = useReducedMotion();
  const cardRef = useRef(null);
  const [canPin, setCanPin] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(min-width: 1024px) and (min-height: 560px)').matches
      : false
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px) and (min-height: 560px)');
    const handleChange = (e) => setCanPin(e.matches);
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start 16%', 'end start'],
  });

  const targetScale = Math.max(0.93, 1 - (total - 1 - index) * 0.02);
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  const isStackActive = enabled && total > 1;
  const compactTopValues = ['5.5rem', '6rem', '6.5rem', '7rem'];
  const tallTopValues = ['5.75rem', '6.5rem', '7.25rem', '8rem'];
  const stackTopCompact = compactTopValues[index] || `${5.5 + index * 0.5}rem`;
  const stackTopTall = tallTopValues[index] || `${5.75 + index * 0.75}rem`;

  return (
    <div
      ref={cardRef}
      data-stack-enabled={isStackActive ? 'true' : 'false'}
      style={{
        zIndex: index + 1,
        '--stack-top-compact': stackTopCompact,
        '--stack-top-tall': stackTopTall,
      }}
      className={`sticky-deck-slot ${className}`}
    >
      <motion.div
        style={
          prefersReducedMotion || !canPin || !isStackActive
            ? undefined
            : { scale, transformOrigin: 'top center' }
        }
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Tactile floating cursor badge clipped strictly inside a project screenshot stage.
 * Appears only for mouse pointers and disables under prefers-reduced-motion.
 */
export function CursorInspectStage({
  children,
  label = 'Buka Studi Kasus',
  className = '',
}) {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const x = useSpring(rawX, { stiffness: 320, damping: 28, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 320, damping: 28, mass: 0.4 });

  const handlePointerMove = (e) => {
    if (prefersReducedMotion || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    rawX.set(e.clientX - rect.left);
    rawY.set(e.clientY - rect.top);
    if (!visible) setVisible(true);
  };

  const handlePointerLeave = () => {
    setVisible(false);
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative overflow-hidden ${className}`}
    >
      {children}
      {!prefersReducedMotion && (
        <motion.span
          aria-hidden="true"
          style={{ x, y }}
          animate={{
            opacity: visible ? 1 : 0,
            scale: visible ? 1 : 0.85,
          }}
          transition={{ duration: 0.16, ease: 'easeOut' }}
          className="pointer-events-none hidden md:inline-flex items-center gap-1.5 absolute top-0 left-0 z-20 -translate-x-1/2 -translate-y-1/2 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[var(--accent-primary)] text-[var(--accent-on-primary)] shadow-lg whitespace-nowrap"
        >
          <span>{label}</span>
          <span aria-hidden="true">↗</span>
        </motion.span>
      )}
    </div>
  );
}

/**
 * Restrained pointer-tracked surface highlight for cards.
 * Uses GPU-friendly motion values (zero React re-renders on pointer move)
 * and disables automatically for touch pointers and prefers-reduced-motion.
 */
export function SpotlightCard({
  as = 'div',
  children,
  className = '',
  spotlightColor = 'var(--spotlight-tint)',
  tilt = false,
  ...rest
}) {
  const prefersReducedMotion = useReducedMotion();
  const [isHovered, setIsHovered] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);

  const rotateX = useSpring(rawRotateX, { stiffness: 220, damping: 24, mass: 0.55 });
  const rotateY = useSpring(rawRotateY, { stiffness: 220, damping: 24, mass: 0.55 });

  const background = useMotionTemplate`radial-gradient(400px circle at ${mouseX}px ${mouseY}px, ${spotlightColor}, transparent 72%)`;

  const handlePointerMove = (e) => {
    if (prefersReducedMotion || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const localX = e.clientX - rect.left;
    const localY = e.clientY - rect.top;
    mouseX.set(localX);
    mouseY.set(localY);
    if (tilt) {
      const xPct = localX / rect.width - 0.5;
      const yPct = localY / rect.height - 0.5;
      rawRotateX.set(-yPct * 5);
      rawRotateY.set(xPct * 5);
    }
    if (!isHovered) setIsHovered(true);
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    if (tilt) {
      rawRotateX.set(0);
      rawRotateY.set(0);
    }
  };

  const MotionTag = motion[as] || motion.div;

  return (
    <MotionTag
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        tilt && !prefersReducedMotion
          ? { rotateX, rotateY, transformPerspective: 1100 }
          : undefined
      }
      className={`relative ${className}`}
      {...rest}
    >
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          style={{ background }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="pointer-events-none absolute inset-0 z-10 rounded-[inherit]"
        />
      )}
      {children}
    </MotionTag>
  );
}

/**
 * Subtle pointer-driven 3D micro-tilt for the Hero portrait frame.
 * Max tilt is restrained (+/- 4 deg) and resets cleanly on leave.
 */
export function TiltFrame({ children, className = '', maxTilt = 4 }) {
  const prefersReducedMotion = useReducedMotion();
  const frameRef = useRef(null);
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);

  const rotateX = useSpring(rawRotateX, { stiffness: 220, damping: 24, mass: 0.6 });
  const rotateY = useSpring(rawRotateY, { stiffness: 220, damping: 24, mass: 0.6 });

  const handlePointerMove = (e) => {
    if (prefersReducedMotion || e.pointerType !== 'mouse' || !frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    rawRotateX.set(-yPct * maxTilt * 2);
    rawRotateY.set(xPct * maxTilt * 2);
  };

  const handlePointerLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div style={{ perspective: 900 }} className={className}>
      <motion.div
        ref={frameRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Word-by-word scroll illumination for editorial lead statements (Mobile & Desktop).
 * Each word transitions smoothly from muted opacity to full ink as the paragraph scrolls through view.
 */
function IlluminatedWord({ word, range, progress }) {
  const opacity = useTransform(progress, range, [0.24, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.26em]">
      {word}
    </motion.span>
  );
}

export function ScrollIlluminatedText({ text, className = '' }) {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 88%', 'end 48%'],
  });

  if (prefersReducedMotion) {
    return <span className={className}>{text}</span>;
  }

  const words = String(text || '').split(/\s+/).filter(Boolean);

  return (
    <span ref={containerRef} className={`inline ${className}`}>
      {words.map((word, idx) => {
        const start = idx / words.length;
        const end = Math.min(1, start + 1 / words.length);
        return (
          <IlluminatedWord
            key={`${word}-${idx}`}
            word={word}
            range={[start, end]}
            progress={scrollYProgress}
          />
        );
      })}
    </span>
  );
}

const SCRAMBLE_GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

/**
 * Crisp one-shot mechanical character decode on hover/focus (~260ms, zero loops).
 * Preserves the exact readable text for screen readers and disables under prefers-reduced-motion.
 */
export function ScrambleText({ text, className = '' }) {
  const prefersReducedMotion = useReducedMotion();
  const [rendered, setRendered] = useState(text);
  const rafRef = useRef(0);

  useEffect(() => {
    return () => {
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const triggerDecode = () => {
    if (prefersReducedMotion) return;
    if (rafRef.current) window.cancelAnimationFrame(rafRef.current);

    const target = String(text || '');
    const durationMs = 260;
    const startTime = performance.now();

    const step = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / durationMs);
      const lockedCount = Math.floor(progress * target.length);

      let nextStr = '';
      for (let i = 0; i < target.length; i += 1) {
        const ch = target[i];
        if (ch === ' ' || ch === '.' || i < lockedCount) {
          nextStr += ch;
        } else {
          const glyphIdx = Math.floor(
            ((now / 28) + i * 7) % SCRAMBLE_GLYPHS.length
          );
          nextStr += SCRAMBLE_GLYPHS[glyphIdx];
        }
      }

      setRendered(nextStr);

      if (progress < 1) {
        rafRef.current = window.requestAnimationFrame(step);
      } else {
        setRendered(target);
        rafRef.current = 0;
      }
    };

    rafRef.current = window.requestAnimationFrame(step);
  };

  return (
    <span
      onMouseEnter={triggerDecode}
      onFocus={triggerDecode}
      className={className}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{prefersReducedMotion ? text : rendered}</span>
    </span>
  );
}

/**
 * Subtle magnetic micro-pull for a focal primary CTA (max +/- 4px).
 * Disabled for touch input and prefers-reduced-motion.
 */
export function MagneticAction({ children, className = '', strength = 4 }) {
  const prefersReducedMotion = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const x = useSpring(rawX, { stiffness: 280, damping: 22, mass: 0.5 });
  const y = useSpring(rawY, { stiffness: 280, damping: 22, mass: 0.5 });

  const handlePointerMove = (e) => {
    if (prefersReducedMotion || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    rawX.set(relX * strength * 2);
    rawY.set(relY * strength * 2);
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ x, y }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
