import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, Lock, ShieldCheck, Terminal } from 'lucide-react';
import { RouteLink } from '../context/RouterContext';
import { useRouter } from '../context/useRouter';
import { useSmoothScroll } from '../context/useSmoothScroll';
import { useTheme } from '../context/useTheme';
import { PROFILE, PROJECTS, TECH_STACK } from '../data/portfolioData';
import { AppWindowFrame } from './AppWindowFrame';
import { GsapScrollParallax, GsapStaggerGroup } from './GsapEffects';
import {
  MaskLine,
  ScrollKineticRibbon,
  SpotlightCard,
} from './MotionPrimitives';
import { ProgressiveImage } from './ProgressiveImage';
import { Reveal } from './Reveal';
import { TechExplorer } from './TechExplorer';
import { TechIcon } from './TechIcons';

const ALL_TOOLS = TECH_STACK.flatMap((group) => group.items);
const TOTAL_TECH_COUNT = ALL_TOOLS.length;
const TOTAL_SCREENSHOTS = PROJECTS.reduce(
  (sum, project) => sum + (project.screenshots?.length || 1),
  0
);
const MAX_INLINE_SHOTS = 3;

const SHORT_CHAPTER_NAMES = {
  'siakad-sman3-lamongan': 'SIAKAD SMAN 3',
  'sarpras-peminjaman-sekolah': 'Sarpras Sekolah',
  'smagapala-web-cms': 'SMAGAPALA CMS',
  'kelas-teknologi-informasi': 'Portal Kelas TI',
};

const DIRECTORY_LINKS = [
  {
    code: '01',
    to: '/proyek',
    title: 'Semua Studi Kasus',
    meta: `${PROJECTS.length} Proyek · ${TOTAL_SCREENSHOTS} Layar`,
    summary: 'Lihat galeri layar lengkap, masalah yang diselesaikan, dan struktur peran tiap aplikasi.',
  },
  {
    code: '02',
    to: '/tentang',
    title: 'Tentang & Cara Kerja',
    meta: `${TOTAL_TECH_COUNT} Teknologi · 7 Tahap`,
    summary: `Latar belakang di ${PROFILE.universityShort}, stack yang dipakai, pendidikan, dan alur pengerjaan.`,
  },
  {
    code: '03',
    to: '/kontak',
    title: 'Kontak & Magang',
    meta: 'WIB (UTC+7)',
    summary: 'Hubungi langsung lewat email, WhatsApp, GitHub, LinkedIn, atau kirim pesan lewat form.',
  },
];

/**
 * Individual horizontal showcase card with scroll-linked focal depth,
 * inner horizontal screenshot parallax, and watermark parallax.
 */
function HorizontalProjectCard({
  project,
  index,
  total,
  activeShotIdx,
  onSelectShot,
  onOpenModal,
  progressValue,
  enableDepth,
  prefersReducedMotion,
  isActiveMobile,
}) {
  const shots = project.screenshots?.length
    ? project.screenshots
    : [{ label: 'Preview', src: project.screenshot, caption: '' }];
  const currentShot = shots[activeShotIdx] || shots[0];
  const visibleShots = shots.slice(0, MAX_INLINE_SHOTS);
  const remainingShots = Math.max(0, shots.length - MAX_INLINE_SHOTS);
  const indexLabel = `0${index + 1}`;

  const step = 1 / Math.max(1, total - 1);
  const center = index * step;
  const prevCenter = center - step;
  const nextCenter = center + step;

  const cardScale = useTransform(
    progressValue,
    [prevCenter, center, nextCenter],
    [0.94, 1, 0.94]
  );
  const cardOpacity = useTransform(
    progressValue,
    [prevCenter, center, nextCenter],
    [0.68, 1, 0.68]
  );
  const imageParallaxX = useTransform(
    progressValue,
    [prevCenter, center, nextCenter],
    ['4%', '0%', '-4%']
  );
  const watermarkParallaxX = useTransform(
    progressValue,
    [prevCenter, center, nextCenter],
    [32, 0, -32]
  );

  const roleLabels = project.accessMatrix?.map((item) => item.role) || [];

  return (
    <motion.div
      style={
        enableDepth
          ? { scale: cardScale, opacity: cardOpacity }
          : undefined
      }
      className={`w-[88vw] sm:w-[82vw] md:w-[76vw] lg:w-[min(78vw,980px)] shrink-0 snap-center will-change-transform transition-opacity duration-300 ${
        !enableDepth && !isActiveMobile ? 'opacity-80' : 'opacity-100'
      }`}
    >
      <SpotlightCard
        as="article"
        tilt
        className="group relative h-full bg-[var(--surface-card)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] stack-deck-card rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 transition-colors duration-200"
      >
        {/* Parallax Oversized Editorial Serif Numeral Watermark */}
        <motion.span
          aria-hidden="true"
          style={{
            fontFamily: 'var(--font-serif)',
            ...(enableDepth ? { x: watermarkParallaxX } : {}),
          }}
          className="pointer-events-none select-none hidden xl:block absolute -bottom-8 right-6 text-[8.5rem] italic leading-none text-[var(--border-subtle)] opacity-45 will-change-transform"
        >
          {indexLabel}
        </motion.span>

        {/* Left Media Stage (7 cols) */}
        <div className="lg:col-span-7 bg-[var(--surface-ground)] p-3.5 sm:p-4 lg:p-5 border-b lg:border-b-0 lg:border-r border-[var(--border-subtle)] flex flex-col justify-between gap-3">
          <AppWindowFrame
            indexLabel={indexLabel}
            title={project.name}
            viewLabel={currentShot.label}
            shotPosition={`0${activeShotIdx + 1} / 0${shots.length}`}
            onInspect={() => onOpenModal(project, activeShotIdx)}
            inspectLabel={`Inspeksi ${currentShot.label}`}
            parallax={false}
          >
            <button
              type="button"
              onClick={() => onOpenModal(project, activeShotIdx)}
              data-cursor="Buka Studi Kasus ↗"
              aria-label={`Buka studi kasus ${project.name} pada layar ${currentShot.label}`}
              className={`block w-full text-left overflow-hidden ${project.aspectClass}`}
            >
              <motion.div
                style={
                  enableDepth
                    ? { x: imageParallaxX, scale: 1.09 }
                    : undefined
                }
                className="w-full h-full will-change-transform"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentShot.src}
                    initial={prefersReducedMotion ? false : { opacity: 0.35, scale: 1.01 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0.35 }}
                    transition={{ duration: 0.16, ease: 'easeOut' }}
                    className="w-full h-full"
                  >
                    <ProgressiveImage
                      src={currentShot.src}
                      alt={`Tangkapan layar ${project.name} - ${currentShot.label}`}
                      width={project.imageWidth}
                      height={project.imageHeight}
                      loading={index === 0 ? 'eager' : 'lazy'}
                      className="w-full h-full object-cover block transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                    />
                  </motion.div>
                </AnimatePresence>
              </motion.div>
            </button>
          </AppWindowFrame>

          {/* Inline Screen Switcher Controls */}
          {shots.length > 1 && (
            <div
              role="group"
              aria-label={`Ganti layar pratinjau ${project.name}`}
              className="flex flex-wrap items-center gap-1.5"
            >
              {visibleShots.map((shot, sIdx) => {
                const isCurrent = sIdx === activeShotIdx;
                return (
                  <button
                    key={shot.label}
                    type="button"
                    aria-pressed={isCurrent}
                    onClick={() => onSelectShot(project.id, sIdx)}
                    className={`min-h-[44px] px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors duration-150 active:scale-[0.98] ${
                      isCurrent
                        ? 'bg-[var(--accent-primary)] text-[var(--accent-on-primary)] border-[var(--accent-primary)] font-semibold'
                        : 'bg-[var(--surface-card)] text-[var(--ink-secondary)] border-[var(--border-subtle)] hover:text-[var(--ink-primary)] hover:border-[var(--border-strong)]'
                    }`}
                  >
                    {shot.label}
                  </button>
                );
              })}
              {remainingShots > 0 && (
                <button
                  type="button"
                  onClick={() => onOpenModal(project, MAX_INLINE_SHOTS)}
                  aria-label={`Lihat ${remainingShots} tampilan lainnya untuk ${project.name}`}
                  className="min-h-[44px] px-3 py-1.5 rounded-lg text-xs font-mono text-[var(--accent-text)] bg-[var(--surface-card)] border border-[var(--border-subtle)] hover:border-[var(--accent-primary)] active:scale-[0.98] transition-colors duration-150"
                >
                  +{remainingShots} layar
                </button>
              )}
            </div>
          )}
        </div>

        {/* Right Editorial Summary (5 cols) - Clean Scannable Hierarchy */}
        <div className="relative z-10 lg:col-span-5 p-5 sm:p-6 lg:p-7 flex flex-col justify-between min-w-0">
          <div className="space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--accent-text)] min-w-0">
                <span className="font-mono shrink-0">{indexLabel}</span>
                <span className="text-[var(--border-strong)] shrink-0" aria-hidden="true">/</span>
                <span className="truncate">{project.category}</span>
              </span>
              <span className="font-mono text-xs text-[var(--ink-muted)] shrink-0">
                {shots.length} layar · {project.year}
              </span>
            </div>

            <div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--ink-primary)] leading-snug">
                {project.name}
              </h3>
              <p className="mt-2 text-sm text-[var(--ink-secondary)] leading-relaxed line-clamp-2">
                {project.shortDescription}
              </p>
            </div>

            {/* Scannable Multi-Role Summary */}
            {roleLabels.length > 0 && (
              <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center gap-2 text-xs">
                <ShieldCheck
                  className="w-3.5 h-3.5 text-[var(--accent-text)] shrink-0"
                  aria-hidden="true"
                />
                <p className="text-[var(--ink-primary)] font-medium truncate">
                  {roleLabels.join(' · ')}
                </p>
              </div>
            )}

            <div className="flex flex-wrap gap-1.5">
              {project.stack.slice(0, 4).map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-md text-xs font-mono text-[var(--ink-tag)] bg-[var(--surface-band)] border border-[var(--border-subtle)]"
                >
                  {tech}
                </span>
              ))}
              {project.stack.length > 4 && (
                <span className="px-2 py-1 rounded-md text-xs font-mono text-[var(--ink-muted)]">
                  +{project.stack.length - 4}
                </span>
              )}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => onOpenModal(project, activeShotIdx)}
              className="group/btn inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-lg text-sm font-semibold bg-[var(--accent-primary)] text-[var(--accent-on-primary)] hover:bg-[var(--accent-primary-hover)] active:scale-[0.98] transition-all duration-150"
            >
              <span>Buka Studi Kasus</span>
              <ArrowUpRight
                className="w-4 h-4 transition-transform duration-150 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>

            {project.repoVisibility === 'private' && (
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--ink-muted)]">
                <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Private</span>
              </span>
            )}
          </div>
        </div>
      </SpotlightCard>
    </motion.div>
  );
}

/**
 * Named chapter segment button with live individual progress fill hairline.
 */
function ChapterSegmentButton({
  project,
  index,
  total,
  isActive,
  progressValue,
  useDesktopPin,
  mobileProgress,
  onClick,
}) {
  const step = 1 / Math.max(1, total);
  const start = index * step;
  const end = (index + 1) * step;
  const desktopSegmentScale = useTransform(progressValue, [start, end], [0, 1]);

  const mobileRatio = Math.min(1, Math.max(0, (mobileProgress - start) / step));
  const shortTitle = SHORT_CHAPTER_NAMES[project.id] || project.name;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={isActive ? 'step' : undefined}
      className="group text-left min-h-[44px] py-1.5 px-1 rounded-lg transition-opacity duration-150 active:scale-[0.99] min-w-0"
    >
      {/* Clean Open Segment Progress Hairline (No extra boxes) */}
      <div
        aria-hidden="true"
        className="h-[2.5px] w-full rounded-full bg-[var(--border-subtle)] overflow-hidden mb-2"
      >
        {useDesktopPin ? (
          <motion.div
            style={{ scaleX: desktopSegmentScale, transformOrigin: '0% 50%' }}
            className="h-full w-full bg-[var(--accent-primary)] rounded-full"
          />
        ) : (
          <div
            style={{ width: `${isActive ? Math.max(35, mobileRatio * 100) : mobileRatio * 100}%` }}
            className="h-full bg-[var(--accent-primary)] rounded-full transition-[width] duration-150"
          />
        )}
      </div>

      <div className="flex items-center gap-2 min-w-0">
        <span
          className={`font-mono text-[11px] font-semibold shrink-0 transition-colors ${
            isActive ? 'text-[var(--accent-text)]' : 'text-[var(--ink-muted)]'
          }`}
        >
          0{index + 1}
        </span>
        <span
          className={`text-xs truncate transition-colors ${
            isActive
              ? 'text-[var(--ink-primary)] font-semibold'
              : 'text-[var(--ink-muted)] group-hover:text-[var(--ink-primary)]'
          }`}
        >
          {shortTitle}
        </span>
      </div>
    </button>
  );
}

export function HomeHighlights({ onOpenTerminal }) {
  const { openProject } = useRouter();
  const { scrollToTarget } = useSmoothScroll();
  const { theme } = useTheme();
  const prefersReducedMotion = useReducedMotion();
  const [shotIndexMap, setShotIndexMap] = useState({});
  const [selectedRibbonTool, setSelectedRibbonTool] = useState({ name: 'Laravel', seq: 0 });
  const [activeCardIdx, setActiveCardIdx] = useState(0);
  const [maxTranslateX, setMaxTranslateX] = useState(0);
  const [mobileProgress, setMobileProgress] = useState(0);
  const [hoveredDirPath, setHoveredDirPath] = useState(null);
  const [isDesktopSticky, setIsDesktopSticky] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(min-width: 1024px) and (min-height: 680px)').matches
      : false
  );

  const runwayRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const directoryRef = useRef(null);

  const dirRawX = useMotionValue(0);
  const dirRawY = useMotionValue(0);
  const dirSmoothX = useSpring(dirRawX, { stiffness: 260, damping: 28, mass: 0.45 });
  const dirSmoothY = useSpring(dirRawY, { stiffness: 260, damping: 28, mass: 0.45 });
  const dirVelocityX = useVelocity(dirSmoothX);
  const dirRotate = useTransform(dirVelocityX, [-900, 0, 900], [-4.5, 0, 4.5]);
  const dirSmoothRotate = useSpring(dirRotate, { stiffness: 220, damping: 24 });

  const handleDirectoryPointerMove = (e) => {
    if (prefersReducedMotion || e.pointerType !== 'mouse' || !directoryRef.current) return;
    const rect = directoryRef.current.getBoundingClientRect();
    dirRawX.set(e.clientX - rect.left + 24);
    dirRawY.set(e.clientY - rect.top - 72);
  };

  const useDesktopHorizontalPin = isDesktopSticky && !prefersReducedMotion;

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px) and (min-height: 680px)');
    const handleChange = (e) => setIsDesktopSticky(e.matches);
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  // Measure exact horizontal scroll distance dynamically so Card 04 aligns pixel-perfectly on every screen width
  useEffect(() => {
    if (!useDesktopHorizontalPin) return;

    const measure = () => {
      const viewport = viewportRef.current;
      const track = trackRef.current;
      if (!viewport || !track) return;
      const distance = Math.max(0, track.scrollWidth - viewport.clientWidth);
      setMaxTranslateX(distance);
    };

    measure();
    const ro = new ResizeObserver(measure);
    if (viewportRef.current) ro.observe(viewportRef.current);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener('resize', measure, { passive: true });

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [useDesktopHorizontalPin]);

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 135,
    damping: 26,
    mass: 0.35,
    restDelta: 0.001,
  });

  const horizontalX = useTransform(smoothProgress, [0, 1], [0, -maxTranslateX]);

  // Tactile horizontal momentum micro-skew on fast scroll, settling smoothly back to 0 deg on stop
  const progressVelocity = useVelocity(smoothProgress);
  const rawSkew = useTransform(progressVelocity, [-1.5, 0, 1.5], [1.6, 0, -1.6]);
  const smoothSkewX = useSpring(rawSkew, { stiffness: 180, damping: 26, mass: 0.4 });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (!useDesktopHorizontalPin || PROJECTS.length <= 1) return;
    const clamped = Math.min(1, Math.max(0, latest));
    const idx = Math.round(clamped * (PROJECTS.length - 1));
    setActiveCardIdx((prev) => (prev === idx ? prev : idx));
  });

  const handleMobileTrackScroll = useCallback(() => {
    if (useDesktopHorizontalPin) return;
    const viewport = viewportRef.current;
    if (!viewport) return;
    const maxScroll = Math.max(1, viewport.scrollWidth - viewport.clientWidth);
    const ratio = Math.min(1, Math.max(0, viewport.scrollLeft / maxScroll));
    setMobileProgress(ratio);
    const idx = Math.round(ratio * (PROJECTS.length - 1));
    setActiveCardIdx((prev) => (prev === idx ? prev : idx));
  }, [useDesktopHorizontalPin]);

  const scrollToProjectIndex = useCallback(
    (targetIdx) => {
      const safeIdx = Math.max(0, Math.min(PROJECTS.length - 1, targetIdx));
      setActiveCardIdx(safeIdx);

      if (useDesktopHorizontalPin && runwayRef.current) {
        const rect = runwayRef.current.getBoundingClientRect();
        const runwayTop = rect.top + window.scrollY;
        const scrollableHeight = Math.max(1, runwayRef.current.offsetHeight - window.innerHeight);
        const targetScrollY =
          runwayTop + (safeIdx / Math.max(1, PROJECTS.length - 1)) * scrollableHeight;

        scrollToTarget(targetScrollY, { duration: 0.9 });
        return;
      }

      const viewport = viewportRef.current;
      const track = trackRef.current;
      if (!viewport || !track) return;
      const cardEl = track.children[safeIdx];
      if (!cardEl) return;

      const cardLeft = cardEl.offsetLeft - 16;
      viewport.scrollTo({
        left: Math.max(0, cardLeft),
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    },
    [useDesktopHorizontalPin, prefersReducedMotion, scrollToTarget]
  );

  const openModal = (project, initialShot = 0) => {
    openProject(project, initialShot);
  };

  const setProjectShot = (projectId, idx) => {
    setShotIndexMap((prev) => ({ ...prev, [projectId]: idx }));
  };

  const handleSelectRibbonTool = (toolName) => {
    setSelectedRibbonTool((prev) => ({ name: toolName, seq: prev.seq + 1 }));
    scrollToTarget('#home-explorer-section', { offset: -72, duration: 1.05 });
  };

  const activeCounterText = `${String(activeCardIdx + 1).padStart(2, '0')} / ${String(
    PROJECTS.length
  ).padStart(2, '0')}`;

  return (
    <>
      {/* Band 0: Clean Borderless Scroll-Driven Tool Logo Strip */}
      <ScrollKineticRibbon
        tools={ALL_TOOLS}
        onSelectTool={handleSelectRibbonTool}
      />

      {/* Band 1: Cinematic Horizontal Scroll Showcase (Desktop Sticky Runway / Mobile Touch Snap Carousel) */}
      <section
        id="home-projects-section"
        ref={runwayRef}
        aria-labelledby="home-projects-heading"
        className={`relative bg-[var(--surface-band)] border-b border-[var(--border-subtle)] transition-colors duration-200 ${
          useDesktopHorizontalPin ? 'lg:h-[325vh]' : 'py-16 sm:py-20'
        }`}
      >
        <div
          className={
            useDesktopHorizontalPin
              ? 'lg:sticky lg:top-0 lg:h-[100dvh] lg:flex lg:flex-col lg:justify-center lg:pt-[4.75rem] lg:pb-4 lg:overflow-hidden'
              : ''
          }
        >
          {/* Header & Controls */}
          <div className="max-w-7xl w-full mx-auto px-4 sm:px-8 mb-4 sm:mb-5">
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
              <div className="max-w-2xl">
                <div className="flex items-center gap-2.5 mb-2">
                  <span className="font-mono text-xs text-[var(--accent-text)] font-semibold">01</span>
                  <span className="h-px w-6 bg-[var(--accent-primary)]" aria-hidden="true" />
                  <span className="text-xs font-medium text-[var(--ink-secondary)]">
                    Karya Pilihan
                  </span>
                </div>

                <h2
                  id="home-projects-heading"
                  className="font-display text-[clamp(1.85rem,3.8vw,2.95rem)] font-extrabold text-[var(--ink-primary)] tracking-[-0.035em] leading-[1.04]"
                >
                  <MaskLine>
                    Empat Sistem{' '}
                    <span
                      style={{ fontFamily: 'var(--font-serif)' }}
                      className="italic font-normal text-[var(--accent-text)] tracking-normal"
                    >
                      Nyata
                    </span>{' '}
                    dari Nol.
                  </MaskLine>
                </h2>
              </div>

              <div className="flex flex-wrap items-center justify-between lg:justify-end gap-2.5">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-semibold text-[var(--accent-text)] px-3 py-2 rounded-lg bg-[var(--surface-card)] border border-[var(--border-subtle)] tabular-nums">
                    {activeCounterText}
                  </span>
                  {!useDesktopHorizontalPin && (
                    <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                      Geser kartu →
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => scrollToProjectIndex(activeCardIdx - 1)}
                    disabled={activeCardIdx === 0}
                    aria-label="Proyek sebelumnya"
                    className="w-11 h-11 rounded-lg bg-[var(--surface-card)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-[var(--ink-primary)] disabled:opacity-40 active:scale-95 flex items-center justify-center transition-all duration-150"
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => scrollToProjectIndex(activeCardIdx + 1)}
                    disabled={activeCardIdx === PROJECTS.length - 1}
                    aria-label="Proyek berikutnya"
                    className="w-11 h-11 rounded-lg bg-[var(--surface-card)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-[var(--ink-primary)] disabled:opacity-40 active:scale-95 flex items-center justify-center transition-all duration-150"
                  >
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                <RouteLink
                  to="/proyek"
                  className="group inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold bg-[var(--surface-card)] text-[var(--ink-primary)] border border-[var(--border-subtle)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-text)] editorial-card active:scale-[0.98] transition-all duration-150 shrink-0"
                >
                  <span>Semua Proyek</span>
                  <ArrowUpRight
                    className="w-4 h-4 text-[var(--accent-text)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </RouteLink>
              </div>
            </div>
          </div>

          {/* Horizontal Showcase Viewport */}
          <div
            ref={viewportRef}
            onScroll={handleMobileTrackScroll}
            className={
              useDesktopHorizontalPin
                ? 'w-full overflow-hidden py-2'
                : 'w-full overflow-x-auto snap-x snap-mandatory no-scrollbar scroll-px-4 sm:scroll-px-8 py-1'
            }
          >
            <motion.div
              ref={trackRef}
              style={
                useDesktopHorizontalPin
                  ? { x: horizontalX, skewX: smoothSkewX }
                  : undefined
              }
              className="flex items-stretch gap-5 sm:gap-7 lg:gap-9 w-max px-4 sm:px-8 lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))] will-change-transform"
            >
              {PROJECTS.map((project, idx) => (
                <HorizontalProjectCard
                  key={project.id}
                  project={project}
                  index={idx}
                  total={PROJECTS.length}
                  activeShotIdx={shotIndexMap[project.id] || 0}
                  onSelectShot={setProjectShot}
                  onOpenModal={openModal}
                  progressValue={smoothProgress}
                  enableDepth={useDesktopHorizontalPin}
                  prefersReducedMotion={prefersReducedMotion}
                  isActiveMobile={idx === activeCardIdx}
                />
              ))}
            </motion.div>
          </div>

          {/* 4-Chapter Interactive Progress Scrubber Bar */}
          <div className="max-w-7xl w-full mx-auto px-4 sm:px-8 mt-4 sm:mt-5">
            <div
              role="group"
              aria-label="Navigasi bab karya pilihan"
              className="grid grid-cols-2 sm:grid-cols-4 gap-2"
            >
              {PROJECTS.map((project, idx) => (
                <ChapterSegmentButton
                  key={`chapter-${project.id}`}
                  project={project}
                  index={idx}
                  total={PROJECTS.length}
                  isActive={idx === activeCardIdx}
                  progressValue={smoothProgress}
                  useDesktopPin={useDesktopHorizontalPin}
                  mobileProgress={mobileProgress}
                  onClick={() => scrollToProjectIndex(idx)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Band 2: Interactive Tech-to-Project Cross-Explorer Workbench */}
      <section
        id="home-explorer-section"
        aria-labelledby="home-explorer-heading"
        className="py-16 sm:py-20 lg:py-24 bg-[var(--surface-ground)] transition-colors duration-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="mb-9 sm:mb-11 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2.5 mb-3">
                <span className="font-mono text-xs text-[var(--accent-text)] font-semibold">02</span>
                <span className="h-px w-6 bg-[var(--accent-primary)]" aria-hidden="true" />
                <span className="text-xs font-medium text-[var(--ink-secondary)]">
                  Teknologi & Proyek
                </span>
              </div>
              <h2
                id="home-explorer-heading"
                className="font-display text-[clamp(1.85rem,3.8vw,3rem)] font-extrabold text-[var(--ink-primary)] tracking-[-0.035em] leading-[1.06]"
              >
                <MaskLine>
                  Pilih Teknologi, Lihat{' '}
                  <span
                    style={{ fontFamily: 'var(--font-serif)' }}
                    className="italic font-normal text-[var(--accent-text)] tracking-normal"
                  >
                    Buktinya
                  </span>
                </MaskLine>
              </h2>
            </div>
            <p className="text-sm text-[var(--ink-secondary)] max-w-md leading-relaxed">
              Klik salah satu dari {TOTAL_TECH_COUNT} teknologi di bawah untuk melihat peran, proyek nyata, dan tahap kerja yang memakainya.
            </p>
          </div>

          <Reveal>
            <TechExplorer
              defaultTool="Laravel"
              selectedToolRequest={selectedRibbonTool}
              onOpenProject={(project) => openModal(project, 0)}
            />
          </Reveal>
        </div>
      </section>

      {/* Band 3: Full-Bleed Inverted High-Contrast Studio Directory */}
      <section
        aria-labelledby="home-overview-heading"
        className="py-16 sm:py-20 lg:py-24 bg-[var(--surface-invert)] text-[var(--ink-on-invert)] border-t border-[var(--border-invert)] transition-colors duration-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <GsapScrollParallax fromY={20} toY={-12} className="mb-10 sm:mb-12 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2.5 mb-3">
                <span className="font-mono text-xs text-[var(--accent-on-invert)] font-semibold">03</span>
                <span className="h-px w-6 bg-[var(--accent-on-invert)]" aria-hidden="true" />
                <span className="text-xs font-medium text-[var(--ink-on-invert-secondary)]">
                  Jelajahi Lainnya
                </span>
              </div>
              <h2
                id="home-overview-heading"
                className="font-display text-[clamp(1.9rem,4vw,3.2rem)] font-extrabold text-[var(--ink-on-invert)] tracking-[-0.035em] leading-[1.06]"
              >
                <MaskLine>
                  Dari skema{' '}
                  <span
                    style={{ fontFamily: 'var(--font-serif)' }}
                    className="italic font-normal text-[var(--accent-on-invert)] tracking-normal"
                  >
                    basis data
                  </span>{' '}
                  hingga
                </MaskLine>
                <MaskLine delay={0.08}>antarmuka yang siap digunakan.</MaskLine>
              </h2>
            </div>

            {/* Interactive Quick-Jump Studio Index Strip */}
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {PROJECTS.map((project) => (
                <button
                  key={`quick-${project.id}`}
                  type="button"
                  onClick={() => openModal(project, 0)}
                  data-cursor="Buka Cepat ↗"
                  className="min-h-[44px] px-3.5 py-2 rounded-full font-mono text-xs bg-[var(--surface-invert-card)] text-[var(--ink-on-invert)] border border-[var(--border-invert)] hover:border-[var(--accent-on-invert)] hover:text-[var(--accent-on-invert)] active:scale-95 transition-all duration-150"
                >
                  {SHORT_CHAPTER_NAMES[project.id] || project.name}
                </button>
              ))}
              {onOpenTerminal && (
                <button
                  type="button"
                  onClick={onOpenTerminal}
                  data-cursor="Buka CLI"
                  className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full font-mono text-xs font-semibold bg-[var(--accent-primary)] text-[var(--accent-on-primary)] hover:bg-[var(--accent-primary-hover)] active:scale-95 transition-all duration-150"
                >
                  <Terminal className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>CLI Mode</span>
                </button>
              )}
            </div>
          </GsapScrollParallax>

          {/* Full-Width Inverted Hover-Sweep Directory Rows with GSAP Stagger & Floating Cursor Preview */}
          <div
            ref={directoryRef}
            onPointerMove={handleDirectoryPointerMove}
            onPointerLeave={() => setHoveredDirPath(null)}
            className="relative"
          >
            <GsapStaggerGroup
              y={22}
              stagger={0.08}
              ease="power3.out"
              className="divide-y divide-[var(--border-invert)] border-y border-[var(--border-invert)]"
            >
              {DIRECTORY_LINKS.map((item) => (
                <div key={item.to}>
                  <RouteLink
                    to={item.to}
                    data-cursor="Jelajahi ↗"
                    onPointerEnter={(e) => {
                      if (e.pointerType === 'mouse') setHoveredDirPath(item.to);
                    }}
                    className="group relative block py-6 sm:py-8 px-3 -mx-3 rounded-xl hover:bg-[var(--surface-invert-hover)] active:opacity-90 transition-colors duration-200"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-center">
                      <div className="md:col-span-5 flex items-baseline gap-4 min-w-0">
                        <span
                          style={{ fontFamily: 'var(--font-serif)' }}
                          className="italic text-2xl sm:text-3xl leading-none text-[var(--ink-on-invert-muted)] group-hover:text-[var(--accent-on-invert)] transition-colors shrink-0"
                        >
                          {item.code}
                        </span>
                        <span className="font-display text-xl sm:text-2xl font-bold text-[var(--ink-on-invert)] group-hover:text-[var(--accent-on-invert)] group-hover:translate-x-2 transition-all duration-200">
                          {item.title}
                        </span>
                      </div>

                      <p className="md:col-span-5 pl-8 md:pl-0 text-sm text-[var(--ink-on-invert-secondary)] leading-relaxed">
                        {item.summary}
                      </p>

                      <div className="md:col-span-2 pl-8 md:pl-0 flex items-center justify-between md:justify-end gap-3">
                        <span className="font-mono text-xs text-[var(--ink-on-invert-muted)]">
                          {item.meta}
                        </span>
                        <ArrowUpRight
                          className="w-4 h-4 text-[var(--ink-on-invert-muted)] group-hover:text-[var(--accent-on-invert)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-150 shrink-0"
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                  </RouteLink>
                </div>
              ))}
            </GsapStaggerGroup>

            {/* Floating Editorial Cursor Preview Card (Desktop Mouse Only, Zero Blur) */}
            {!prefersReducedMotion && (
              <AnimatePresence>
                {hoveredDirPath && (
                  <motion.div
                    aria-hidden="true"
                    style={{
                      x: dirSmoothX,
                      y: dirSmoothY,
                      rotate: dirSmoothRotate,
                      boxShadow: 'var(--dialog-shadow)',
                    }}
                    initial={{ opacity: 0, scale: 0.88 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.16, ease: 'easeOut' }}
                    className="pointer-events-none hidden lg:block absolute top-0 left-0 z-30 w-64 rounded-xl overflow-hidden bg-[var(--surface-elevated)] border border-[var(--border-strong)] text-[var(--ink-primary)] will-change-transform"
                  >
                    {hoveredDirPath === '/proyek' && (
                      <div>
                        <div className="aspect-[1024/486] bg-[var(--surface-ground)] overflow-hidden">
                          <img
                            src={PROJECTS[0].screenshot}
                            alt=""
                            width={PROJECTS[0].imageWidth}
                            height={PROJECTS[0].imageHeight}
                            className="w-full h-full object-cover block"
                          />
                        </div>
                        <div className="px-3.5 py-2.5 flex items-center justify-between gap-2 border-t border-[var(--border-subtle)]">
                          <span className="font-display text-xs font-bold text-[var(--ink-primary)] truncate">
                            4 Studi Kasus Nyata
                          </span>
                          <span className="font-mono text-[11px] text-[var(--accent-text)] shrink-0">
                            {TOTAL_SCREENSHOTS} layar
                          </span>
                        </div>
                      </div>
                    )}

                    {hoveredDirPath === '/tentang' && (
                      <div className="p-3.5 space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[11px] text-[var(--accent-text)] font-semibold">
                            Stack & Alur
                          </span>
                          <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                            {TOTAL_TECH_COUNT} tools
                          </span>
                        </div>
                        <div className="grid grid-cols-4 gap-2">
                          {['laravel', 'react', 'php', 'mysql'].map((iconKey) => (
                            <span
                              key={iconKey}
                              className="h-10 rounded-lg bg-[var(--surface-band)] border border-[var(--border-subtle)] flex items-center justify-center"
                            >
                              <TechIcon
                                name={iconKey}
                                colored
                                theme={theme}
                                className="w-5 h-5"
                              />
                            </span>
                          ))}
                        </div>
                        <p className="text-[11px] text-[var(--ink-secondary)] leading-snug">
                          7 tahap pengerjaan dari skema database hingga rilis produksi.
                        </p>
                      </div>
                    )}

                    {hoveredDirPath === '/kontak' && (
                      <div className="p-3.5 space-y-2">
                        <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[var(--status-success)]">
                          <span className="inline-block w-2 h-2 rounded-full bg-[var(--status-success)]" />
                          <span>Siap Magang & Kolaborasi</span>
                        </div>
                        <p className="font-display text-xs font-bold text-[var(--ink-primary)]">
                          {PROFILE.links.email}
                        </p>
                        <p className="font-mono text-[11px] text-[var(--ink-muted)]">
                          Email · WhatsApp · Lamongan (WIB)
                        </p>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
