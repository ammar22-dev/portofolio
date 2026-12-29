import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Lock,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { RouteLink } from '../context/RouterContext';
import { useRouter } from '../context/useRouter';
import { useSmoothScroll } from '../context/useSmoothScroll';
import { useTheme } from '../context/useTheme';
import { PROCESS_STEPS, PROFILE, PROJECTS, TECH_STACK } from '../data/portfolioData';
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
const TOTAL_SCHEMA_TABLES = PROJECTS.reduce(
  (sum, project) => sum + (project.schemaEntities?.length || 0),
  0
);
const MAX_INLINE_SHOTS = 3;

const SHORT_CHAPTER_NAMES = {
  'siakad-sman3-lamongan': 'SIAKAD SMAN 3',
  'sarpras-peminjaman-sekolah': 'Sarpras Sekolah',
  'smagapala-web-cms': 'SMAGAPALA CMS',
  'kelas-teknologi-informasi': 'Portal Kelas TI',
};

const PEEK_CHAPTERS = [
  {
    id: '/proyek',
    code: '01',
    shortLabel: 'Proyek',
    to: '/proyek',
    title: 'Arsip Studi Kasus',
    hook: 'Bandingkan layar Admin vs Siswa & bedah relasi database',
    meta: `${PROJECTS.length} Aplikasi · ${TOTAL_SCREENSHOTS} Layar · ${TOTAL_SCHEMA_TABLES} Tabel`,
    ctaLabel: 'Buka Halaman Proyek',
  },
  {
    id: '/tentang',
    code: '02',
    shortLabel: 'Tentang',
    to: '/tentang',
    title: 'Profil & 7 Tahap Kerja',
    hook: 'Cerita di balik layar, peta 3D Lamongan & alur pengerjaan',
    meta: `${PROFILE.major} · ${PROCESS_STEPS.length} Tahap`,
    ctaLabel: 'Buka Halaman Tentang',
  },
  {
    id: '/kontak',
    code: '03',
    shortLabel: 'Kontak',
    to: '/kontak',
    title: 'Kontak & Magang',
    hook: 'Kirim pesan langsung ke inbox atau diskusi peluang kolaborasi',
    meta: 'Form Otomatis · WhatsApp · WIB',
    ctaLabel: 'Buka Halaman Kontak',
  },
  {
    id: 'cli',
    code: '04',
    shortLabel: 'Mode CLI',
    to: null,
    title: 'Terminal Interaktif',
    hook: 'Jelajahi proyek, skema MySQL, dan profil lewat perintah Unix',
    meta: 'ls · mysql siakad · neofetch',
    ctaLabel: 'Jalankan Mode CLI',
  },
];

const INNER_SHOT_SIAKAD_GURU =
  PROJECTS[0]?.screenshots?.[1]?.src || PROJECTS[0]?.screenshot;
const INNER_SHOT_SMAGAPALA_ADMIN =
  PROJECTS[2]?.screenshots?.[6]?.src || PROJECTS[2]?.screenshot;
const INNER_SHOT_KELAS_ADMIN =
  PROJECTS[3]?.screenshots?.[7]?.src || PROJECTS[3]?.screenshot;

function formatCurrentWibTime() {
  try {
    return new Intl.DateTimeFormat('id-ID', {
      timeZone: 'Asia/Jakarta',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return 'WIB';
  }
}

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
      className={`w-[86vw] sm:w-[82vw] md:w-[76vw] lg:w-[min(78vw,980px)] shrink-0 snap-center will-change-transform transition-opacity duration-300 ${
        !enableDepth && !isActiveMobile ? 'opacity-80' : 'opacity-100'
      }`}
    >
      <SpotlightCard
        as="article"
        tilt
        className="group relative h-full bg-[var(--surface-card)]/90 border-t border-[var(--border-subtle)] hover:border-[var(--accent-primary)]/60 rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 transition-colors duration-200"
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

        {/* Left Media Stage (7 cols - open canvas, no nested box border) */}
        <div className="lg:col-span-7 p-4 sm:p-5 lg:p-6 flex flex-col justify-between gap-3">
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

          {/* Inline Screen Switcher Controls (Clean open underline tabs, zero boxes) */}
          {shots.length > 1 && (
            <div
              role="group"
              aria-label={`Ganti layar pratinjau ${project.name}`}
              className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-[var(--border-subtle)]/70 pt-1"
            >
              {visibleShots.map((shot, sIdx) => {
                const isCurrent = sIdx === activeShotIdx;
                return (
                  <button
                    key={shot.label}
                    type="button"
                    aria-pressed={isCurrent}
                    onClick={() => onSelectShot(project.id, sIdx)}
                    className={`relative min-h-[44px] py-1.5 text-xs font-medium transition-colors duration-150 ${
                      isCurrent
                        ? 'text-[var(--ink-primary)] font-semibold'
                        : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    {shot.label}
                    {isCurrent && (
                      <motion.span
                        layoutId={`home-shot-${project.id}`}
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-[2px] bg-[var(--accent-primary)] rounded-full"
                      />
                    )}
                  </button>
                );
              })}
              {remainingShots > 0 && (
                <button
                  type="button"
                  onClick={() => onOpenModal(project, MAX_INLINE_SHOTS)}
                  aria-label={`Lihat ${remainingShots} tampilan lainnya untuk ${project.name}`}
                  className="min-h-[44px] py-1.5 text-xs font-mono text-[var(--accent-text)] hover:underline transition-colors duration-150"
                >
                  +{remainingShots} layar
                </button>
              )}
            </div>
          )}
        </div>

        {/* Right Editorial Summary (5 cols) - Clean Open Typography */}
        <div className="relative z-10 lg:col-span-5 p-4 pt-1 sm:p-6 lg:py-7 lg:pr-7 lg:pl-2 flex flex-col justify-between min-w-0">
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
              <div className="pt-3 border-t border-[var(--border-subtle)]/70 flex items-center gap-2 text-xs">
                <ShieldCheck
                  className="w-3.5 h-3.5 text-[var(--accent-text)] shrink-0"
                  aria-hidden="true"
                />
                <p className="text-[var(--ink-primary)] font-medium truncate">
                  {roleLabels.join(' · ')}
                </p>
              </div>
            )}

            <p className="font-mono text-xs text-[var(--ink-muted)] leading-relaxed">
              {project.stack.slice(0, 4).join(' · ')}
              {project.stack.length > 4 ? ` · +${project.stack.length - 4}` : ''}
            </p>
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
          className={`hidden sm:inline text-xs truncate transition-colors ${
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
  const [activePeekId, setActivePeekId] = useState('/proyek');
  const [peekWibTime, setPeekWibTime] = useState(formatCurrentWibTime);
  const [isDesktopSticky, setIsDesktopSticky] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(min-width: 1024px) and (min-height: 680px)').matches
      : false
  );

  const runwayRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setPeekWibTime(formatCurrentWibTime());
    }, 30000);
    return () => window.clearInterval(timer);
  }, []);

  const activePeekChapter =
    PEEK_CHAPTERS.find((chapter) => chapter.id === activePeekId) || PEEK_CHAPTERS[0];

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
          useDesktopHorizontalPin ? 'lg:h-[325vh]' : 'py-12 sm:py-20'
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
                <p className="mt-2 text-xs sm:text-sm text-[var(--ink-secondary)]">
                  {useDesktopHorizontalPin
                    ? 'Gulir ke bawah atau klik bab di bawah untuk berpindah antar proyek.'
                    : 'Geser kartu ke samping lalu ketuk proyek untuk melihat studi kasus lengkap.'}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between lg:justify-end gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-xs font-semibold text-[var(--accent-text)] tabular-nums">
                    {activeCounterText}
                  </span>
                  {!useDesktopHorizontalPin && (
                    <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                      Geser kartu →
                    </span>
                  )}
                </div>

                <div className="hidden sm:flex items-center gap-0.5">
                  <button
                    type="button"
                    onClick={() => scrollToProjectIndex(activeCardIdx - 1)}
                    disabled={activeCardIdx === 0}
                    aria-label="Proyek sebelumnya"
                    className="w-11 h-11 rounded-full hover:bg-[var(--surface-card)] text-[var(--ink-primary)] disabled:opacity-35 active:scale-95 flex items-center justify-center transition-all duration-150"
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => scrollToProjectIndex(activeCardIdx + 1)}
                    disabled={activeCardIdx === PROJECTS.length - 1}
                    aria-label="Proyek berikutnya"
                    className="w-11 h-11 rounded-full hover:bg-[var(--surface-card)] text-[var(--ink-primary)] disabled:opacity-35 active:scale-95 flex items-center justify-center transition-all duration-150"
                  >
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                <RouteLink
                  to="/proyek"
                  className="group inline-flex items-center justify-center gap-1.5 min-h-[44px] px-2 text-xs sm:text-sm font-semibold text-[var(--ink-primary)] hover:text-[var(--accent-text)] transition-colors duration-150 shrink-0"
                >
                  <span className="underline-offset-4 group-hover:underline">Semua Proyek</span>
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

          {/* 4-Chapter Interactive Progress Scrubber Bar (Single-row 4-col hairline on mobile & desktop) */}
          <div className="max-w-7xl w-full mx-auto px-4 sm:px-8 mt-4 sm:mt-5">
            <div
              role="group"
              aria-label="Navigasi bab karya pilihan"
              className="grid grid-cols-4 gap-2"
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

            {/* Subtle Editorial Curiosity Bridge to /proyek */}
            <div className="mt-4 pt-3 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs">
              <p className="text-[var(--ink-secondary)] leading-relaxed">
                Baru mengintip 4 sampul utama dari{' '}
                <span className="font-mono font-semibold text-[var(--ink-primary)]">
                  {TOTAL_SCREENSHOTS} layar
                </span>
                . Mode Deck/Grid, bandingkan peran, dan {TOTAL_SCHEMA_TABLES} tabel MySQL tersedia di halaman Proyek.
              </p>
              <RouteLink
                to="/proyek"
                className="group inline-flex items-center gap-1.5 min-h-[44px] font-semibold text-[var(--accent-text)] hover:underline underline-offset-4 shrink-0"
              >
                <span>Buka Arsip Proyek</span>
                <ArrowUpRight
                  className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </RouteLink>
            </div>
          </div>
        </div>
      </section>

      {/* Band 2: Interactive Tech-to-Project Cross-Explorer Workbench */}
      <section
        id="home-explorer-section"
        aria-labelledby="home-explorer-heading"
        className="py-12 sm:py-20 lg:py-24 bg-[var(--surface-ground)] transition-colors duration-200"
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

          {/* Editorial Bridge from TechExplorer to /tentang */}
          <div className="mt-8 pt-5 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs sm:text-sm">
            <p className="text-[var(--ink-secondary)] leading-relaxed">
              Ingin melihat bagaimana {TOTAL_TECH_COUNT} perangkat ini dirangkai dari perancangan tabel hingga rilis produksi?
            </p>
            <RouteLink
              to="/tentang"
              className="group inline-flex items-center gap-1.5 min-h-[44px] font-semibold text-[var(--accent-text)] hover:underline underline-offset-4 shrink-0"
            >
              <span>Baca Profil &amp; 7 Tahap Kerja</span>
              <ArrowUpRight
                className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </RouteLink>
          </div>
        </div>
      </section>

      {/* Band 3: Full-Bleed Inverted Interactive "Intip Halaman Lainnya" Stage */}
      <section
        aria-labelledby="home-overview-heading"
        className="py-12 sm:py-20 lg:py-24 bg-[var(--surface-invert)] text-[var(--ink-on-invert)] border-t border-[var(--border-invert)] transition-colors duration-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <GsapScrollParallax fromY={20} toY={-12} className="mb-9 sm:mb-12 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2.5 mb-3">
                <span className="font-mono text-xs text-[var(--accent-on-invert)] font-semibold">03</span>
                <span className="h-px w-6 bg-[var(--accent-on-invert)]" aria-hidden="true" />
                <span className="text-xs font-medium text-[var(--ink-on-invert-secondary)]">
                  Di Balik Halaman Lain
                </span>
              </div>
              <h2
                id="home-overview-heading"
                className="font-display text-[clamp(1.9rem,4vw,3.2rem)] font-extrabold text-[var(--ink-on-invert)] tracking-[-0.035em] leading-[1.06]"
              >
                <MaskLine>
                  Bukan cuma{' '}
                  <span
                    style={{ fontFamily: 'var(--font-serif)' }}
                    className="italic font-normal text-[var(--accent-on-invert)] tracking-normal"
                  >
                    beranda,
                  </span>
                </MaskLine>
                <MaskLine delay={0.08}>intip isi menu lainnya.</MaskLine>
              </h2>
            </div>

            <p className="text-sm text-[var(--ink-on-invert-secondary)] max-w-sm leading-relaxed">
              Arahkan kursor atau pilih salah satu bab untuk melihat pratinjau langsung sebelum membukanya.
            </p>
          </GsapScrollParallax>

          {/* Mobile Quick Chapter Switcher (< lg) so touch visitors can peek all 4 stages cleanly */}
          <div
            role="tablist"
            aria-label="Pilih pratinjau halaman"
            className="lg:hidden mb-5 flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1"
          >
            {PEEK_CHAPTERS.map((chapter) => {
              const isSelected = activePeekId === chapter.id;
              return (
                <button
                  key={`mobile-peek-${chapter.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActivePeekId(chapter.id)}
                  className={`relative isolate min-h-[44px] px-3.5 rounded-full text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                    isSelected
                      ? 'text-[var(--ink-on-invert)] font-semibold'
                      : 'text-[var(--ink-on-invert-muted)] hover:text-[var(--ink-on-invert)]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="home-peek-mobile-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      aria-hidden="true"
                      className="absolute inset-0 z-0 rounded-full bg-[var(--surface-invert-hover)] border border-[var(--border-invert)]"
                    />
                  )}
                  <span className="relative z-10 font-mono text-[11px] text-[var(--accent-on-invert)] mr-1.5">
                    {chapter.code}
                  </span>
                  <span className="relative z-10">{chapter.shortLabel}</span>
                </button>
              );
            })}
          </div>

          {/* 12-Column Asymmetric Interactive Split Stage */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-start">
            {/* Left (7 cols on desktop): Full-Width Editorial Chapter List */}
            <GsapStaggerGroup
              y={22}
              stagger={0.07}
              ease="power3.out"
              className="hidden lg:block lg:col-span-7 divide-y divide-[var(--border-invert)] border-y border-[var(--border-invert)]"
            >
              {PEEK_CHAPTERS.map((chapter) => {
                const isActive = activePeekId === chapter.id;
                const sharedClassName = `group relative w-full text-left block py-6 px-4 -mx-4 rounded-xl transition-colors duration-200 ${
                  isActive
                    ? 'bg-[var(--surface-invert-hover)]'
                    : 'hover:bg-[var(--surface-invert-hover)]/60'
                }`;

                const rowContent = (
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-baseline gap-4 min-w-0">
                      <span
                        style={{ fontFamily: 'var(--font-serif)' }}
                        className={`italic text-2xl sm:text-3xl leading-none transition-colors shrink-0 ${
                          isActive
                            ? 'text-[var(--accent-on-invert)]'
                            : 'text-[var(--ink-on-invert-muted)] group-hover:text-[var(--accent-on-invert)]'
                        }`}
                      >
                        {chapter.code}
                      </span>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                          <span
                            className={`font-display text-xl sm:text-2xl font-bold transition-all duration-200 ${
                              isActive
                                ? 'text-[var(--accent-on-invert)] translate-x-1'
                                : 'text-[var(--ink-on-invert)] group-hover:text-[var(--accent-on-invert)] group-hover:translate-x-1'
                            }`}
                          >
                            {chapter.title}
                          </span>
                          <span className="font-mono text-[11px] text-[var(--ink-on-invert-muted)]">
                            {chapter.meta}
                          </span>
                        </div>
                        <p className="mt-1.5 text-sm text-[var(--ink-on-invert-secondary)] leading-relaxed">
                          {chapter.hook}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`mt-1 inline-flex items-center justify-center w-9 h-9 rounded-full border transition-all duration-200 shrink-0 ${
                        isActive
                          ? 'border-[var(--accent-on-invert)] text-[var(--accent-on-invert)]'
                          : 'border-[var(--border-invert)] text-[var(--ink-on-invert-muted)] group-hover:border-[var(--accent-on-invert)] group-hover:text-[var(--accent-on-invert)]'
                      }`}
                    >
                      {chapter.id === 'cli' ? (
                        <Terminal className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <ArrowUpRight
                          className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      )}
                    </span>
                  </div>
                );

                return (
                  <div key={chapter.id}>
                    {chapter.to ? (
                      <RouteLink
                        to={chapter.to}
                        data-cursor={`${chapter.shortLabel} ↗`}
                        onPointerEnter={() => setActivePeekId(chapter.id)}
                        onFocus={() => setActivePeekId(chapter.id)}
                        className={sharedClassName}
                      >
                        {rowContent}
                      </RouteLink>
                    ) : (
                      <button
                        type="button"
                        data-cursor="Buka CLI ↗"
                        onPointerEnter={() => setActivePeekId(chapter.id)}
                        onFocus={() => setActivePeekId(chapter.id)}
                        onClick={() => onOpenTerminal?.()}
                        className={sharedClassName}
                      >
                        {rowContent}
                      </button>
                    )}
                  </div>
                );
              })}
            </GsapStaggerGroup>

            {/* Right (5 cols on desktop, full width on mobile): Live Real-Content Visual Peek Stage */}
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <div className="rounded-2xl border border-[var(--border-invert)] bg-[var(--surface-invert-card)] overflow-hidden">
                {/* Stage Header Bar */}
                <div className="px-4 sm:px-5 py-3 border-b border-[var(--border-invert)] flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-[var(--accent-on-invert)] font-semibold">
                    PRATINJAU {activePeekChapter.code} · {activePeekChapter.shortLabel.toUpperCase()}
                  </span>
                  <span className="font-mono text-[11px] text-[var(--ink-on-invert-muted)] truncate">
                    {activePeekChapter.to || 'Ctrl + `'}
                  </span>
                </div>

                {/* Live Animated Preview Body (Real Screenshots, Real Data, Zero Fake Skeletons) */}
                <div className="p-4 sm:p-5">
                  <AnimatePresence mode="wait">
                    {activePeekId === '/proyek' && (
                      <motion.div
                        key="peek-proyek"
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                        className="space-y-4"
                      >
                        {/* Fanned Real Inner Screens (Not Shown as Main Covers on Home) */}
                        <div className="relative pt-3 pb-1">
                          <div className="grid grid-cols-2 gap-2.5 mb-2.5">
                            <div className="rounded-lg overflow-hidden border border-[var(--border-invert)] aspect-[1024/486] opacity-80">
                              <img
                                src={INNER_SHOT_SMAGAPALA_ADMIN}
                                alt="Cuplikan Admin CMS SMAGAPALA"
                                width={1024}
                                height={486}
                                loading="lazy"
                                className="w-full h-full object-cover block"
                              />
                            </div>
                            <div className="rounded-lg overflow-hidden border border-[var(--border-invert)] aspect-[1024/486] opacity-80">
                              <img
                                src={INNER_SHOT_KELAS_ADMIN}
                                alt="Cuplikan Panel Admin Kelas TI"
                                width={1024}
                                height={486}
                                loading="lazy"
                                className="w-full h-full object-cover block"
                              />
                            </div>
                          </div>
                          <div className="rounded-xl overflow-hidden border border-[var(--border-invert)] aspect-[1024/486]">
                            <img
                              src={INNER_SHOT_SIAKAD_GURU}
                              alt="Cuplikan Portal Guru SIAKAD SMAN 3 Lamongan"
                              width={1024}
                              height={486}
                              loading="lazy"
                              className="w-full h-full object-cover block"
                            />
                          </div>
                        </div>

                        <div>
                          <p className="font-display text-base sm:text-lg font-bold text-[var(--ink-on-invert)]">
                            {TOTAL_SCREENSHOTS} Layar &amp; Bandingkan Peran
                          </p>
                          <p className="mt-1 text-xs sm:text-sm text-[var(--ink-on-invert-secondary)] leading-relaxed">
                            Intip portal Guru, Admin CMS, mode Deck atau Grid, serta peta relasi {TOTAL_SCHEMA_TABLES} tabel MySQL di setiap studi kasus.
                          </p>
                          <p className="mt-2.5 font-mono text-[11px] text-[var(--ink-on-invert-muted)]">
                            tahun_ajaran → jadwal_pelajaran → presensi &amp; nilai
                          </p>
                        </div>
                      </motion.div>
                    )}

                    {activePeekId === '/tentang' && (
                      <motion.div
                        key="peek-tentang"
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                        className="space-y-4"
                      >
                        <div className="flex items-center gap-3.5 pb-4 border-b border-[var(--border-invert)]">
                          <div className="relative w-14 h-16 shrink-0 flex items-end justify-center">
                            <div
                              aria-hidden="true"
                              className="portrait-studio-spotlight pointer-events-none absolute -inset-2 z-0"
                            />
                            <img
                              src={PROFILE.photo}
                              alt={PROFILE.name}
                              width={PROFILE.photoWidth}
                              height={PROFILE.photoHeight}
                              loading="lazy"
                              className="portrait-cutout relative z-10 w-full h-full object-cover object-top block"
                            />
                          </div>
                          <div className="min-w-0">
                            <p className="font-display text-sm sm:text-base font-bold text-[var(--ink-on-invert)] truncate">
                              {PROFILE.name}
                            </p>
                            <p className="font-mono text-[11px] text-[var(--ink-on-invert-muted)] truncate">
                              {PROFILE.universityShort} · {PROFILE.semester}
                            </p>
                          </div>
                        </div>

                        <div className="grid grid-cols-4 gap-2">
                          {[
                            { icon: 'laravel', label: 'Laravel' },
                            { icon: 'react', label: 'React' },
                            { icon: 'php', label: 'PHP' },
                            { icon: 'mysql', label: 'MySQL' },
                          ].map((tool) => (
                            <div
                              key={tool.icon}
                              className="py-2.5 px-2 rounded-lg bg-[var(--surface-invert)] border border-[var(--border-invert)] flex flex-col items-center gap-1.5"
                            >
                              <TechIcon
                                name={tool.icon}
                                colored
                                theme={theme === 'dark' ? 'light' : 'dark'}
                                className="w-5 h-5"
                              />
                              <span className="font-mono text-[10px] text-[var(--ink-on-invert-muted)]">
                                {tool.label}
                              </span>
                            </div>
                          ))}
                        </div>

                        <div>
                          <p className="font-mono text-[11px] text-[var(--accent-on-invert)] mb-2">
                            ALUR PENGERJAAN ({PROCESS_STEPS.length} TAHAP)
                          </p>
                          <ol className="space-y-1.5 text-xs text-[var(--ink-on-invert-secondary)]">
                            {PROCESS_STEPS.slice(0, 4).map((step) => (
                              <li key={step.step} className="flex items-center gap-2">
                                <span className="font-mono text-[11px] text-[var(--ink-on-invert-muted)]">
                                  {step.step}
                                </span>
                                <span className="truncate">{step.title}</span>
                              </li>
                            ))}
                            <li className="font-mono text-[11px] text-[var(--ink-on-invert-muted)]">
                              + {PROCESS_STEPS.length - 4} tahap lainnya hingga rilis produksi &amp; peta 3D Lamongan
                            </li>
                          </ol>
                        </div>
                      </motion.div>
                    )}

                    {activePeekId === '/kontak' && (
                      <motion.div
                        key="peek-kontak"
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                        className="space-y-4"
                      >
                        <div className="p-3.5 rounded-xl bg-[var(--surface-invert)] border border-[var(--border-invert)] space-y-2.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold text-[var(--accent-on-invert)]">
                              <span className="inline-block w-2 h-2 rounded-full bg-[var(--accent-on-invert)]" />
                              <span>Siap Magang &amp; Kolaborasi</span>
                            </span>
                            <span className="font-mono text-[11px] text-[var(--ink-on-invert-muted)]">
                              {peekWibTime} WIB
                            </span>
                          </div>
                          <p className="font-display text-sm sm:text-base font-bold text-[var(--ink-on-invert)] break-all">
                            {PROFILE.links.email}
                          </p>
                          <p className="font-mono text-[11px] text-[var(--ink-on-invert-muted)]">
                            {PROFILE.location}
                          </p>
                        </div>

                        <div>
                          <p className="font-display text-base font-bold text-[var(--ink-on-invert)]">
                            Kirim Pesan Langsung ke Inbox
                          </p>
                          <p className="mt-1 text-xs sm:text-sm text-[var(--ink-on-invert-secondary)] leading-relaxed">
                            Tersedia formulir kirim pesan otomatis tanpa perlu buka aplikasi email, ditambah tautan langsung WhatsApp, GitHub, dan LinkedIn.
                          </p>
                        </div>
                      </motion.div>
                    )}

                    {activePeekId === 'cli' && (
                      <motion.div
                        key="peek-cli"
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                        className="space-y-4"
                      >
                        <div className="rounded-xl bg-[#0b0e14] text-[#e6edf3] border border-[var(--border-invert)] p-3.5 font-mono text-[11px] leading-relaxed overflow-x-auto">
                          <div className="flex items-center gap-1.5 mb-2.5 pb-2 border-b border-white/10">
                            <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" aria-hidden="true" />
                            <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" aria-hidden="true" />
                            <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" aria-hidden="true" />
                            <span className="ml-2 text-[10px] text-white/50">zsh · ammar@portfolio</span>
                          </div>
                          <p>
                            <span className="text-[#34d399]">ammar@portfolio</span>{' '}
                            <span className="text-white/50">~ %</span> mysql siakad
                          </p>
                          <p className="text-white/70 mt-1">
                            +------------------+--------+
                          </p>
                          <p className="text-white/85">
                            | tabel            | relasi |
                          </p>
                          <p className="text-white/70">
                            +------------------+--------+
                          </p>
                          <p className="text-white/85">
                            | tahun_ajaran     | 1:N    |
                          </p>
                          <p className="text-white/85">
                            | jadwal_pelajaran | 1:N    |
                          </p>
                          <p className="text-white/70">
                            +------------------+--------+
                          </p>
                          <p className="mt-1.5">
                            <span className="text-[#34d399]">ammar@portfolio</span>{' '}
                            <span className="text-white/50">~ %</span>{' '}
                            <span className="inline-block w-1.5 h-3.5 bg-[#34d399] align-middle animate-pulse" aria-hidden="true" />
                          </p>
                        </div>

                        <div>
                          <p className="font-display text-base font-bold text-[var(--ink-on-invert)]">
                            Mode Terminal Interaktif
                          </p>
                          <p className="mt-1 text-xs sm:text-sm text-[var(--ink-on-invert-secondary)] leading-relaxed">
                            Coba perintah seperti <code className="font-mono text-[var(--accent-on-invert)]">ls</code>,{' '}
                            <code className="font-mono text-[var(--accent-on-invert)]">neofetch</code>,{' '}
                            <code className="font-mono text-[var(--accent-on-invert)]">mysql siakad</code>, atau{' '}
                            <code className="font-mono text-[var(--accent-on-invert)]">cat README.md</code> langsung di browser.
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Action Footer inside the Live Peek Stage */}
                  <div className="mt-5 pt-4 border-t border-[var(--border-invert)] flex items-center justify-between gap-3">
                    {activePeekChapter.to ? (
                      <RouteLink
                        to={activePeekChapter.to}
                        className="group w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-[var(--accent-on-invert)] text-[var(--surface-invert)] hover:opacity-90 active:scale-[0.98] transition-all duration-150"
                      >
                        <span>{activePeekChapter.ctaLabel}</span>
                        <ArrowUpRight
                          className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </RouteLink>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onOpenTerminal?.()}
                        className="group w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-[var(--accent-on-invert)] text-[var(--surface-invert)] hover:opacity-90 active:scale-[0.98] transition-all duration-150"
                      >
                        <Terminal className="w-4 h-4" aria-hidden="true" />
                        <span>{activePeekChapter.ctaLabel}</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
