import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { useTheme } from '../context/useTheme';
import { getAccentPalette } from '../data/accentPalettes';

function resolveOrbPalette(theme, accent) {
  const pal = getAccentPalette(accent);
  return pal.orb[theme === 'light' ? 'light' : 'dark'];
}

/**
 * Sculptural Three.js 3D geometric halo (faceted icosahedron + dual tilted orbital rings + vertex nodes)
 * positioned behind the Hero cutout portrait to create true 3-layer depth.
 * Shares the lazy Three.js chunk, pauses automatically offscreen or via user pause toggle (R-39),
 * and adapts colors live across Dark and Light modes.
 */
export function HeroOrb3D({ paused = false }) {
  const { theme, accent } = useTheme();
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef(null);
  const pausedRef = useRef(paused);
  const visibleRef = useRef(true);
  const themeRef = useRef(theme);
  const accentRef = useRef(accent);
  const materialsRef = useRef(null);
  const targetPaletteRef = useRef(resolveOrbPalette(theme, accent));
  const [ready, setReady] = useState(false);

  const shouldMount = !prefersReducedMotion;

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    themeRef.current = theme;
    accentRef.current = accent;
    targetPaletteRef.current = resolveOrbPalette(theme, accent);
  }, [theme, accent]);

  useEffect(() => {
    if (!shouldMount || !containerRef.current) return undefined;

    const container = containerRef.current;
    let cancelled = false;
    let rafId = 0;
    let renderer = null;
    let resizeObserver = null;
    let intersectionObserver = null;
    let handlePointerMove = null;

    const init = async () => {
      try {
        const THREE = await import('three');
        if (cancelled || !containerRef.current) return;

        const width = Math.max(240, container.clientWidth);
        const height = Math.max(240, container.clientHeight);
        const pal = resolveOrbPalette(themeRef.current, accentRef.current);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
        camera.position.z = 5.6;

        renderer = new THREE.WebGLRenderer({
          antialias: true,
          alpha: true,
          powerPreference: 'low-power',
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(width, height);
        container.innerHTML = '';
        container.appendChild(renderer.domElement);

        // Subtle studio lighting for faceted core
        const ambient = new THREE.AmbientLight(0xffffff, 1.1);
        const keyLight = new THREE.DirectionalLight(0xffffff, 1.6);
        keyLight.position.set(4, 5, 6);
        const rimLight = new THREE.DirectionalLight(0x67d4ce, 0.9);
        rimLight.position.set(-5, -3, 3);
        scene.add(ambient, keyLight, rimLight);

        const rootGroup = new THREE.Group();
        scene.add(rootGroup);

        // 1. Outer Faceted Wireframe Icosahedron
        const outerGeo = new THREE.IcosahedronGeometry(1.42, 1);
        const edgesGeo = new THREE.EdgesGeometry(outerGeo);
        const wireMat = new THREE.LineBasicMaterial({
          color: pal.wireframe,
          transparent: true,
          opacity: pal.wireOpacity,
        });
        const wireMesh = new THREE.LineSegments(edgesGeo, wireMat);
        rootGroup.add(wireMesh);

        // 2. Vertex Nodes on Outer Shell
        const nodesMat = new THREE.PointsMaterial({
          color: pal.nodes,
          size: 0.055,
          transparent: true,
          opacity: 0.85,
        });
        const nodesMesh = new THREE.Points(outerGeo, nodesMat);
        rootGroup.add(nodesMesh);

        // 3. Inner Sculptural Faceted Core
        const coreGeo = new THREE.IcosahedronGeometry(1.12, 0);
        const coreMat = new THREE.MeshStandardMaterial({
          color: pal.core,
          flatShading: true,
          transparent: true,
          opacity: pal.coreOpacity,
          metalness: 0.3,
          roughness: 0.45,
        });
        const coreMesh = new THREE.Mesh(coreGeo, coreMat);
        rootGroup.add(coreMesh);

        // 4. Dual Tilted Orbital Rings
        const ring1Geo = new THREE.TorusGeometry(1.88, 0.014, 12, 84);
        const ring1Mat = new THREE.MeshBasicMaterial({
          color: pal.ringPrimary,
          transparent: true,
          opacity: 0.55,
        });
        const ring1Mesh = new THREE.Mesh(ring1Geo, ring1Mat);
        ring1Mesh.rotation.x = Math.PI * 0.36;
        ring1Mesh.rotation.y = Math.PI * 0.16;
        rootGroup.add(ring1Mesh);

        const ring2Geo = new THREE.TorusGeometry(2.14, 0.01, 12, 84);
        const ring2Mat = new THREE.MeshBasicMaterial({
          color: pal.ringSecondary,
          transparent: true,
          opacity: 0.42,
        });
        const ring2Mesh = new THREE.Mesh(ring2Geo, ring2Mat);
        ring2Mesh.rotation.x = -Math.PI * 0.28;
        ring2Mesh.rotation.y = -Math.PI * 0.22;
        rootGroup.add(ring2Mesh);

        materialsRef.current = {
          wire: wireMat,
          core: coreMat,
          ring1: ring1Mat,
          ring2: ring2Mat,
          nodes: nodesMat,
        };

        // Smooth mouse-follow target angles
        let targetRotX = 0.15;
        let targetRotY = -0.2;

        handlePointerMove = (e) => {
          if (e.pointerType !== 'mouse') return;
          const nx = e.clientX / Math.max(1, window.innerWidth) - 0.5;
          const ny = e.clientY / Math.max(1, window.innerHeight) - 0.5;
          targetRotY = nx * 0.65;
          targetRotX = ny * 0.45;
        };
        window.addEventListener('pointermove', handlePointerMove, { passive: true });

        intersectionObserver = new IntersectionObserver(
          (entries) => {
            visibleRef.current = entries[0]?.isIntersecting ?? true;
          },
          { threshold: 0.05 }
        );
        intersectionObserver.observe(container);

        resizeObserver = new ResizeObserver(() => {
          if (!renderer || !container) return;
          const w = Math.max(200, container.clientWidth);
          const h = Math.max(200, container.clientHeight);
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
          renderer.render(scene, camera);
        });
        resizeObserver.observe(container);

        setReady(true);

        const scratchColor = new THREE.Color();

        const tick = () => {
          if (cancelled) return;
          const targetPal = targetPaletteRef.current;
          const mats = materialsRef.current;
          let colorAnimating = false;

          if (mats && targetPal) {
            const lerpFactor = 0.085;
            const targets = [
              [mats.wire.color, targetPal.wireframe],
              [mats.core.color, targetPal.core],
              [mats.ring1.color, targetPal.ringPrimary],
              [mats.ring2.color, targetPal.ringSecondary],
              [mats.nodes.color, targetPal.nodes],
            ];
            for (const [col, hex] of targets) {
              scratchColor.setHex(hex);
              if (
                Math.abs(col.r - scratchColor.r) > 0.002 ||
                Math.abs(col.g - scratchColor.g) > 0.002 ||
                Math.abs(col.b - scratchColor.b) > 0.002
              ) {
                col.lerp(scratchColor, lerpFactor);
                colorAnimating = true;
              }
            }
            if (Math.abs(mats.wire.opacity - targetPal.wireOpacity) > 0.002) {
              mats.wire.opacity += (targetPal.wireOpacity - mats.wire.opacity) * lerpFactor;
              colorAnimating = true;
            }
            if (Math.abs(mats.core.opacity - targetPal.coreOpacity) > 0.002) {
              mats.core.opacity += (targetPal.coreOpacity - mats.core.opacity) * lerpFactor;
              colorAnimating = true;
            }
          }

          if ((!pausedRef.current && visibleRef.current) || colorAnimating) {
            if (!pausedRef.current && visibleRef.current) {
              wireMesh.rotation.y += 0.0028;
              wireMesh.rotation.x += 0.0011;
              nodesMesh.rotation.copy(wireMesh.rotation);

              coreMesh.rotation.y -= 0.0036;
              coreMesh.rotation.z += 0.0016;

              ring1Mesh.rotation.z += 0.0032;
              ring2Mesh.rotation.z -= 0.0022;

              rootGroup.rotation.y += (targetRotY - rootGroup.rotation.y) * 0.04;
              rootGroup.rotation.x += (targetRotX - rootGroup.rotation.x) * 0.04;
            }

            renderer.render(scene, camera);
          }
          rafId = window.requestAnimationFrame(tick);
        };

        renderer.render(scene, camera);
        rafId = window.requestAnimationFrame(tick);
      } catch {
        setReady(false);
      }
    };

    init();

    return () => {
      cancelled = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      if (handlePointerMove) window.removeEventListener('pointermove', handlePointerMove);
      if (resizeObserver) resizeObserver.disconnect();
      if (intersectionObserver) intersectionObserver.disconnect();
      materialsRef.current = null;
      if (renderer) {
        renderer.dispose();
        renderer.domElement?.remove();
      }
    };
  }, [shouldMount]);

  if (!shouldMount) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[54%] z-0 w-[230px] h-[230px] sm:w-[360px] sm:h-[360px] lg:w-[470px] lg:h-[470px] transition-opacity duration-500 ${
        ready ? (paused ? 'opacity-35' : 'opacity-100') : 'opacity-0'
      }`}
    />
  );
}
