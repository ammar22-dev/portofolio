import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Pause, Play } from 'lucide-react';
import { useTheme } from '../context/useTheme';

// Lamongan, East Java, Indonesia coordinates
const LAMONGAN_LAT = -7.12;
const LAMONGAN_LON = 112.42;

function latLonToVector3(latDeg, lonDeg, radius) {
  const phi = ((90 - latDeg) * Math.PI) / 180;
  const theta = ((lonDeg + 180) * Math.PI) / 180;
  return {
    x: -radius * Math.sin(phi) * Math.cos(theta),
    y: radius * Math.cos(phi),
    z: radius * Math.sin(phi) * Math.sin(theta),
  };
}

/**
 * Lightweight Three.js interactive 3D dotted globe pinned to Lamongan, East Java, Indonesia.
 * Designed for the inverted Availability Card on /kontak (shares async Three.js chunk).
 * Supports pointer drag rotation, manual pause control (R-39), and WebGL fallback.
 */
const GLOBE_PIN_COLORS = {
  dark: {
    emerald: 0x0a6e4a,
    amber: 0x9a5504,
    cyan: 0x0369a1,
  },
  light: {
    emerald: 0x6fa8ff,
    amber: 0xfbbf24,
    cyan: 0x38bdf8,
  },
};

function resolvePinColor(theme, accent) {
  const group = GLOBE_PIN_COLORS[theme === 'light' ? 'light' : 'dark'];
  return group[accent] || group.emerald;
}

export function LocationGlobe3D() {
  const { theme, accent } = useTheme();
  const prefersReducedMotion = useReducedMotion();
  const mountRef = useRef(null);
  const pausedRef = useRef(false);
  const themeRef = useRef(theme);
  const accentRef = useRef(accent);
  const materialsRef = useRef(null);
  const [paused, setPaused] = useState(Boolean(prefersReducedMotion));
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    pausedRef.current = paused || Boolean(prefersReducedMotion);
  }, [paused, prefersReducedMotion]);

  useEffect(() => {
    themeRef.current = theme;
    accentRef.current = accent;
    const mats = materialsRef.current;
    if (!mats) return;
    // Inverted card is light paper (#F4F1EA) in Dark Mode and deep ink (#0D1017) in Light Mode
    const isInvertedLight = theme === 'dark';
    const pinHex = resolvePinColor(theme, accent);
    mats.dots.color.setHex(isInvertedLight ? 0x3d4454 : 0xb9c2d1);
    mats.rings.color.setHex(isInvertedLight ? 0xb4ac9b : 0x3b4559);
    mats.pin.color.setHex(pinHex);
    mats.pinRing.color.setHex(pinHex);
  }, [theme, accent]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    let cancelled = false;
    let rafId = 0;
    let renderer = null;
    let resizeObserver = null;
    let cleanupListeners = null;

    const init = async () => {
      try {
        const THREE = await import('three');
        if (cancelled || !mountRef.current) return;

        const width = Math.max(180, container.clientWidth);
        const height = Math.max(180, container.clientHeight);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
        camera.position.z = 4.15;

        renderer = new THREE.WebGLRenderer({
          antialias: true,
          alpha: true,
          powerPreference: 'low-power',
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(width, height);
        container.innerHTML = '';
        container.appendChild(renderer.domElement);

        const globeGroup = new THREE.Group();
        scene.add(globeGroup);

        const radius = 1.28;
        const isInvertedLight = themeRef.current === 'dark';

        // 1. Fibonacci Sphere Dots (440 crisp geometric points)
        const dotCount = 440;
        const positions = new Float32Array(dotCount * 3);
        const goldenAngle = Math.PI * (3 - Math.sqrt(5));
        for (let i = 0; i < dotCount; i += 1) {
          const y = 1 - (i / (dotCount - 1)) * 2;
          const rAtY = Math.sqrt(Math.max(0, 1 - y * y));
          const theta = goldenAngle * i;
          positions[i * 3] = Math.cos(theta) * rAtY * radius;
          positions[i * 3 + 1] = y * radius;
          positions[i * 3 + 2] = Math.sin(theta) * rAtY * radius;
        }
        const dotGeometry = new THREE.BufferGeometry();
        dotGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        const dotMaterial = new THREE.PointsMaterial({
          color: isInvertedLight ? 0x3d4454 : 0xb9c2d1,
          size: 0.042,
          transparent: true,
          opacity: 0.85,
        });
        globeGroup.add(new THREE.Points(dotGeometry, dotMaterial));

        // 2. Clean Architectural Latitude & Meridian Rings
        const ringMaterial = new THREE.LineBasicMaterial({
          color: isInvertedLight ? 0xb4ac9b : 0x3b4559,
          transparent: true,
          opacity: 0.45,
        });
        const ringAngles = [0, Math.PI / 3, (2 * Math.PI) / 3];
        ringAngles.forEach((angle) => {
          const curve = new THREE.EllipseCurve(0, 0, radius * 1.01, radius * 1.01, 0, Math.PI * 2);
          const pts = curve.getPoints(64).map((p) => new THREE.Vector3(p.x, p.y, 0));
          const geom = new THREE.BufferGeometry().setFromPoints(pts);
          const line = new THREE.LineLoop(geom, ringMaterial);
          line.rotation.y = angle;
          globeGroup.add(line);
        });

        // Equator ring
        const eqCurve = new THREE.EllipseCurve(0, 0, radius * 1.01, radius * 1.01, 0, Math.PI * 2);
        const eqPts = eqCurve.getPoints(64).map((p) => new THREE.Vector3(p.x, 0, p.y));
        const eqGeom = new THREE.BufferGeometry().setFromPoints(eqPts);
        globeGroup.add(new THREE.LineLoop(eqGeom, ringMaterial));

        // 3. Lamongan, East Java Pin Marker
        const initialPinHex = resolvePinColor(themeRef.current, accentRef.current);
        const pinPos = latLonToVector3(LAMONGAN_LAT, LAMONGAN_LON, radius * 1.03);
        const pinGeom = new THREE.SphereGeometry(0.068, 16, 16);
        const pinMat = new THREE.MeshBasicMaterial({
          color: initialPinHex,
        });
        const pinMesh = new THREE.Mesh(pinGeom, pinMat);
        pinMesh.position.set(pinPos.x, pinPos.y, pinPos.z);
        globeGroup.add(pinMesh);

        const pinRingGeom = new THREE.RingGeometry(0.095, 0.135, 24);
        const pinRingMat = new THREE.MeshBasicMaterial({
          color: initialPinHex,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.75,
        });
        const pinRing = new THREE.Mesh(pinRingGeom, pinRingMat);
        pinRing.position.set(pinPos.x * 1.01, pinPos.y * 1.01, pinPos.z * 1.01);
        pinRing.lookAt(pinPos.x * 2, pinPos.y * 2, pinPos.z * 2);
        globeGroup.add(pinRing);

        materialsRef.current = {
          dots: dotMaterial,
          rings: ringMaterial,
          pin: pinMat,
          pinRing: pinRingMat,
        };

        // Orient globe so Indonesia / Lamongan faces the viewer cleanly on first frame
        globeGroup.rotation.y = -2.35;
        globeGroup.rotation.x = 0.22;

        // Pointer drag interaction
        let isDragging = false;
        let lastX = 0;
        let lastY = 0;

        const onPointerDown = (e) => {
          isDragging = true;
          lastX = e.clientX;
          lastY = e.clientY;
          container.setPointerCapture?.(e.pointerId);
        };

        const onPointerMove = (e) => {
          if (!isDragging) return;
          const dx = e.clientX - lastX;
          const dy = e.clientY - lastY;
          lastX = e.clientX;
          lastY = e.clientY;
          globeGroup.rotation.y += dx * 0.008;
          globeGroup.rotation.x = Math.max(
            -0.85,
            Math.min(0.85, globeGroup.rotation.x + dy * 0.006)
          );
          if (pausedRef.current && renderer) {
            renderer.render(scene, camera);
          }
        };

        const onPointerUp = (e) => {
          isDragging = false;
          container.releasePointerCapture?.(e.pointerId);
        };

        container.addEventListener('pointerdown', onPointerDown);
        container.addEventListener('pointermove', onPointerMove);
        container.addEventListener('pointerup', onPointerUp);
        container.addEventListener('pointercancel', onPointerUp);

        cleanupListeners = () => {
          container.removeEventListener('pointerdown', onPointerDown);
          container.removeEventListener('pointermove', onPointerMove);
          container.removeEventListener('pointerup', onPointerUp);
          container.removeEventListener('pointercancel', onPointerUp);
        };

        resizeObserver = new ResizeObserver(() => {
          if (!renderer || !container) return;
          const w = Math.max(160, container.clientWidth);
          const h = Math.max(160, container.clientHeight);
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
          renderer.render(scene, camera);
        });
        resizeObserver.observe(container);

        const renderFrame = () => {
          if (cancelled) return;
          if (!isDragging && !pausedRef.current) {
            globeGroup.rotation.y += 0.0032;
          }
          renderer.render(scene, camera);
          rafId = window.requestAnimationFrame(renderFrame);
        };

        renderer.render(scene, camera);
        rafId = window.requestAnimationFrame(renderFrame);
      } catch {
        setWebglFailed(true);
      }
    };

    init();

    return () => {
      cancelled = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      if (resizeObserver) resizeObserver.disconnect();
      if (cleanupListeners) cleanupListeners();
      materialsRef.current = null;
      if (renderer) {
        renderer.dispose();
        renderer.domElement?.remove();
      }
    };
  }, []);

  if (webglFailed) return null;

  return (
    <div className="relative mt-4 pt-4 border-t border-[var(--border-invert)]">
      <div className="flex items-center justify-between gap-2 mb-1">
        <span className="font-mono text-[11px] text-[var(--ink-on-invert-muted)]">
          -7.12° S · 112.42° E (Geser untuk putar)
        </span>
        {!prefersReducedMotion && (
          <button
            type="button"
            onClick={() => setPaused((prev) => !prev)}
            aria-pressed={paused}
            aria-label={paused ? 'Putar bola dunia 3D' : 'Jeda rotasi bola dunia 3D'}
            className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[var(--border-invert)] text-[var(--ink-on-invert-secondary)] hover:text-[var(--ink-on-invert)] hover:border-[var(--accent-on-invert)] active:scale-95 transition-colors"
          >
            {paused ? (
              <Play className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <Pause className="w-3.5 h-3.5" aria-hidden="true" />
            )}
          </button>
        )}
      </div>

      <div
        ref={mountRef}
        role="img"
        aria-label="Bola dunia 3D interaktif dengan penanda lokasi Lamongan, Jawa Timur, Indonesia"
        className="w-full h-44 sm:h-48 cursor-grab active:cursor-grabbing touch-none"
      />
    </div>
  );
}
