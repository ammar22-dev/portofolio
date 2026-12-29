import { useCallback, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { useRouter } from './useRouter';
import { SmoothScrollContext } from './useSmoothScroll';

gsap.registerPlugin(ScrollTrigger);

export function SmoothScrollProvider({ children }) {
  const { currentPath } = useRouter();
  const lenisRef = useRef(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let tickerCallback = null;

    const destroyLenis = () => {
      if (tickerCallback) {
        gsap.ticker.remove(tickerCallback);
        tickerCallback = null;
      }
      if (lenisRef.current) {
        lenisRef.current.destroy();
        lenisRef.current = null;
      }
    };

    const initLenis = () => {
      destroyLenis();
      if (mediaQuery.matches) return;

      const lenis = new Lenis({
        duration: 1.08,
        easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.15,
      });

      lenisRef.current = lenis;
      lenis.on('scroll', ScrollTrigger.update);

      tickerCallback = (time) => {
        lenis.raf(time * 1000);
      };
      gsap.ticker.add(tickerCallback);
      gsap.ticker.lagSmoothing(0);
    };

    initLenis();

    const handlePreferenceChange = () => {
      initLenis();
      ScrollTrigger.refresh();
    };

    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', handlePreferenceChange);
    }

    return () => {
      if (typeof mediaQuery.removeEventListener === 'function') {
        mediaQuery.removeEventListener('change', handlePreferenceChange);
      }
      destroyLenis();
    };
  }, []);

  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }

    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 260);

    return () => window.clearTimeout(refreshTimer);
  }, [currentPath]);

  const scrollToTop = useCallback(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (lenisRef.current && !reduced) {
      lenisRef.current.scrollTo(0, { duration: 0.95 });
    } else {
      window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    }
  }, []);

  const scrollToTarget = useCallback((target, options = {}) => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const offset = options.offset ?? 0;
    const duration = options.duration ?? 1.05;

    if (lenisRef.current && !reduced) {
      lenisRef.current.scrollTo(target, { offset, duration });
      return;
    }

    if (typeof target === 'number') {
      window.scrollTo({
        top: Math.max(0, target + offset),
        behavior: reduced ? 'auto' : 'smooth',
      });
      return;
    }

    const el =
      typeof target === 'string' ? document.querySelector(target) : target;
    if (el && typeof el.getBoundingClientRect === 'function') {
      const top = el.getBoundingClientRect().top + window.scrollY + offset;
      window.scrollTo({
        top: Math.max(0, top),
        behavior: reduced ? 'auto' : 'smooth',
      });
    }
  }, []);

  const stop = useCallback(() => {
    lenisRef.current?.stop();
  }, []);

  const start = useCallback(() => {
    lenisRef.current?.start();
  }, []);

  return (
    <SmoothScrollContext.Provider
      value={{ scrollToTop, scrollToTarget, stop, start }}
    >
      {children}
    </SmoothScrollContext.Provider>
  );
}
