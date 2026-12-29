import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * GSAP ScrollTrigger staggered cascade reveal for grids, chip clusters, and lists.
 * Uses gsap.context() for clean React 19 cleanup, clears inline transform on completion
 * so sticky ancestors/descendants stay intact, and respects prefers-reduced-motion.
 */
export function GsapStaggerGroup({
  as = 'div',
  children,
  className = '',
  selector = ':scope > *',
  y = 18,
  x = 0,
  duration = 0.56,
  stagger = 0.055,
  delay = 0,
  ease = 'power3.out',
  start = 'top 88%',
  onMount = false,
  ...rest
}) {
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const targets = el.querySelectorAll(selector);
      if (!targets || targets.length === 0) return;

      gsap.from(targets, {
        opacity: 0,
        y,
        x,
        duration,
        stagger,
        delay,
        ease,
        clearProps: 'transform,opacity',
        ...(onMount
          ? {}
          : {
              scrollTrigger: {
                trigger: el,
                start,
                once: true,
              },
            }),
      });
    }, el);

    return () => ctx.revert();
  }, [selector, y, x, duration, stagger, delay, ease, start, onMount]);

  const Component = as;
  return (
    <Component ref={containerRef} className={className} {...rest}>
      {children}
    </Component>
  );
}

/**
 * GSAP ScrollTrigger scrubbed vertical parallax wrapper, frame-synced with Lenis via gsap.ticker.
 * Respects prefers-reduced-motion with zero movement.
 */
export function GsapScrollParallax({
  children,
  className = '',
  fromY = 22,
  toY = -14,
  scrub = 0.75,
  start = 'top bottom',
  end = 'bottom top',
}) {
  const elRef = useRef(null);

  useEffect(() => {
    const el = elRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { y: fromY },
        {
          y: toY,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start,
            end,
            scrub,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [fromY, toY, scrub, start, end]);

  return (
    <div ref={elRef} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
}
