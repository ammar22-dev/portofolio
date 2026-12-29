import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { useTheme } from '../context/useTheme';

const THEME_PALETTES = {
  dark: {
    emerald: { color: 0x0b2c25, shininess: 44, waveHeight: 16, waveSpeed: 0.65, zoom: 0.92 },
    amber: { color: 0x2d1f0d, shininess: 46, waveHeight: 16, waveSpeed: 0.65, zoom: 0.92 },
    cyan: { color: 0x0a2538, shininess: 48, waveHeight: 16, waveSpeed: 0.65, zoom: 0.92 },
  },
  light: {
    emerald: { color: 0x2654ba, shininess: 36, waveHeight: 14, waveSpeed: 0.6, zoom: 0.92 },
    amber: { color: 0x8f3a18, shininess: 36, waveHeight: 14, waveSpeed: 0.6, zoom: 0.92 },
    cyan: { color: 0x116a64, shininess: 38, waveHeight: 14, waveSpeed: 0.6, zoom: 0.92 },
  },
};

function resolveWavePalette(theme, accent) {
  const modeGroup = THEME_PALETTES[theme === 'light' ? 'light' : 'dark'];
  return modeGroup[accent] || modeGroup.emerald;
}

/**
 * Lazy-loaded Vanta.js (VANTA.WAVES) interactive 3D WebGL surface synced with Dark/Light themes.
 * Assigns window.THREE before importing Vanta and resolves Vite CJS/ESM interop cleanly.
 * Disables under prefers-reduced-motion, supports manual pause (R-39), and falls back safely.
 */
export function VantaBackdrop({ paused = false }) {
  const { theme, accent } = useTheme();
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef(null);
  const effectRef = useRef(null);
  const themeRef = useRef(theme);
  const accentRef = useRef(accent);
  const [ready, setReady] = useState(false);

  const shouldRun = !prefersReducedMotion && !paused;

  useEffect(() => {
    themeRef.current = theme;
    accentRef.current = accent;
  }, [theme, accent]);

  useEffect(() => {
    if (!shouldRun || !containerRef.current) {
      if (effectRef.current) {
        effectRef.current.destroy();
        effectRef.current = null;
      }
      return undefined;
    }

    let cancelled = false;

    const mountVanta = async () => {
      try {
        // 1. Load Three.js first and expose on window.THREE BEFORE Vanta module evaluates
        const threeModule = await import('three');
        if (cancelled || !containerRef.current) return;

        const THREE_COMPAT = {
          ...threeModule,
          VertexColors: true,
        };
        window.THREE = THREE_COMPAT;

        // 2. Load Vanta.WAVES after window.THREE is ready
        const vantaModule = await import('vanta/dist/vanta.waves.min');
        if (cancelled || !containerRef.current) return;

        // 3. Handle both dev and production Vite CJS-to-ESM default wrapper shapes
        const initVanta =
          (typeof vantaModule?.default === 'function' && vantaModule.default) ||
          (typeof vantaModule?.default?.default === 'function' && vantaModule.default.default) ||
          window.VANTA?.WAVES;

        if (typeof initVanta !== 'function') {
          setReady(false);
          return;
        }

        const isCompact = window.matchMedia('(max-width: 767px)').matches;
        const palette = resolveWavePalette(themeRef.current, accentRef.current);

        effectRef.current = initVanta({
          el: containerRef.current,
          THREE: THREE_COMPAT,
          mouseControls: true,
          touchControls: true,
          gyroControls: false,
          minHeight: 200,
          minWidth: 200,
          scale: 1.0,
          scaleMobile: 1.0,
          color: palette.color,
          shininess: palette.shininess,
          waveHeight: isCompact ? 11 : palette.waveHeight,
          waveSpeed: isCompact ? 0.5 : palette.waveSpeed,
          zoom: isCompact ? 0.82 : palette.zoom,
        });

        setReady(true);
      } catch {
        setReady(false);
      }
    };

    mountVanta();

    return () => {
      cancelled = true;
      if (effectRef.current) {
        effectRef.current.destroy();
        effectRef.current = null;
      }
    };
  }, [shouldRun]);

  // Sync Vanta wave color live when user toggles Dark / Light mode or studio accent
  useEffect(() => {
    if (!effectRef.current || typeof effectRef.current.setOptions !== 'function') return;
    const palette = resolveWavePalette(theme, accent);
    try {
      effectRef.current.setOptions({
        color: palette.color,
        shininess: palette.shininess,
      });
    } catch {
      // Ignore if instance was already destroyed
    }
  }, [theme, accent]);

  if (!shouldRun) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-0 overflow-hidden transition-opacity duration-500 ${
        ready
          ? theme === 'light'
            ? 'opacity-22'
            : 'opacity-72'
          : 'opacity-0'
      }`}
    >
      <div ref={containerRef} className="w-full h-full" />

      {/* Soft bottom edge fade into --surface-ground + gentle left readability veil (R-25) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 58% 68% at 18% 46%, var(--surface-ground) 0%, transparent 72%), linear-gradient(to bottom, transparent 62%, var(--surface-ground) 100%)',
        }}
      />
    </div>
  );
}
