import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  Check,
  Copy,
  Mail,
  MapPin,
  Pause,
  Play,
} from 'lucide-react';
import { toast } from 'sonner';
import { RouteLink } from '../context/RouterContext';
import { useSmoothScroll } from '../context/useSmoothScroll';
import { useTheme } from '../context/useTheme';
import { ACCENT_PALETTES } from '../data/accentPalettes';
import { PROFILE, PROJECTS } from '../data/portfolioData';
import { GsapStaggerGroup } from './GsapEffects';
const HeroOrb3D = lazy(() =>
  import('./HeroOrb3D').then((m) => ({ default: m.HeroOrb3D }))
);
import {
  CountUpStat,
  HairlineDraw,
  MagneticAction,
  MaskLine,
  ScrambleText,
} from './MotionPrimitives';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { VantaBackdrop } from './VantaBackdrop';

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

function formatWibTime() {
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

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollToTarget } = useSmoothScroll();
  const { theme, accent, setAccent } = useTheme();
  const sectionRef = useRef(null);
  const [wibTime, setWibTime] = useState(formatWibTime);
  const [copied, setCopied] = useState(false);
  const [vantaPaused, setVantaPaused] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const headingParallaxY = useTransform(scrollYProgress, [0, 1], [0, -18]);
  const portraitParallaxY = useTransform(scrollYProgress, [0, 1], [0, -34]);
  const signatureParallaxY = useTransform(scrollYProgress, [0, 1], [0, -10]);
  const ambientDriftX = useTransform(scrollYProgress, [0, 1], ['0%', '-12%']);

  const rawPointerX = useMotionValue(0);
  const rawPointerY = useMotionValue(0);
  const smoothPointerX = useSpring(rawPointerX, { stiffness: 160, damping: 24, mass: 0.6 });
  const smoothPointerY = useSpring(rawPointerY, { stiffness: 160, damping: 24, mass: 0.6 });
  const photoShiftX = useTransform(smoothPointerX, [-0.5, 0.5], [-6, 6]);
  const photoShiftY = useTransform(smoothPointerY, [-0.5, 0.5], [-4, 4]);
  const orbitShiftX = useTransform(smoothPointerX, [-0.5, 0.5], [10, -10]);
  const orbitShiftY = useTransform(smoothPointerY, [-0.5, 0.5], [6, -6]);
  const barShiftX = useTransform(smoothPointerX, [-0.5, 0.5], [8, -8]);
  const barShiftY = useTransform(smoothPointerY, [-0.5, 0.5], [4, -4]);

  const handlePortraitPointerMove = (e) => {
    if (prefersReducedMotion || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    rawPointerX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawPointerY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePortraitPointerLeave = () => {
    rawPointerX.set(0);
    rawPointerY.set(0);
  };

  useEffect(() => {
    const timer = window.setInterval(() => {
      setWibTime(formatWibTime());
    }, 30000);
    return () => window.clearInterval(timer);
  }, []);

  const handleCopyEmail = async () => {
    try {
      if (!navigator.clipboard || typeof navigator.clipboard.writeText !== 'function') {
        throw new Error('Clipboard API tidak tersedia');
      }
      await navigator.clipboard.writeText(PROFILE.links.email);
      setCopied(true);
      toast.success('Alamat email disalin', {
        description: PROFILE.links.email,
      });
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      toast.error('Gagal menyalin otomatis', {
        description: `Salin manual: ${PROFILE.links.email}`,
      });
    }
  };

  const riseProps = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.34, delay, ease: EASE_EDITORIAL },
        };

  return (
    <section
      ref={sectionRef}
      id="top"
      aria-label="Perkenalan"
      className="relative overflow-hidden pt-[4.5rem] pb-10 sm:pt-24 sm:pb-16 lg:pt-28 lg:pb-18 bg-[var(--surface-ground)] transition-colors duration-200"
    >
      {/* Interactive 3D WebGL Vanta.NET Backdrop (Lazy-Loaded, Dual-Theme, Pausable) */}
      <VantaBackdrop paused={vantaPaused} />

      {/* Subtle Scroll-Drifting Architectural Typography Watermark */}
      <motion.div
        aria-hidden="true"
        style={prefersReducedMotion ? undefined : { x: ambientDriftX }}
        className="pointer-events-none select-none hidden md:block absolute bottom-2 left-0 z-[1] whitespace-nowrap will-change-transform"
      >
        <span className="font-display text-[clamp(4.5rem,12vw,10.5rem)] font-extrabold tracking-[-0.05em] leading-none text-[var(--ink-primary)] opacity-[0.035]">
          FULL STACK · WEB SYSTEMS · LAMONGAN
        </span>
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8">
        {/* Top Compact Architectural Metadata Bar (Single crisp row on mobile & desktop) */}
        <div className="pb-2.5 sm:pb-3.5 flex items-center justify-between gap-2 text-xs">
          <div className="hidden sm:flex items-center gap-2.5 min-w-0">
            <span className="font-mono text-[var(--accent-text)] font-semibold shrink-0">00</span>
            <span className="h-px w-6 bg-[var(--accent-primary)] shrink-0" aria-hidden="true" />
            <span className="font-medium text-[var(--ink-secondary)] truncate">
              <ScrambleText text={PROFILE.role} />
            </span>
          </div>

          <div className="flex w-full sm:w-auto items-center justify-between sm:justify-end gap-2 shrink-0">
            <div className="inline-flex items-center gap-1.5 font-mono text-[11px] sm:text-xs text-[var(--ink-muted)] shrink-0">
              <MapPin className="w-3.5 h-3.5 shrink-0 text-[var(--accent-text)]" aria-hidden="true" />
              <span>Lamongan</span>
              <span className="text-[var(--border-strong)]" aria-hidden="true">·</span>
              <span className="text-[var(--ink-secondary)]">{wibTime} WIB</span>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              {/* Above-the-Fold Live Studio Accent Swatches with clear label */}
              <div
                role="group"
                aria-label="Ganti warna aksen studio"
                className="inline-flex items-center shrink-0"
              >
                <span className="hidden md:inline font-mono text-[11px] text-[var(--ink-muted)] mr-1.5">
                  Aksen
                </span>
                {ACCENT_PALETTES.map((swatch) => {
                  const isSelected = accent === swatch.id;
                  const dotColor = theme === 'light' ? swatch.swatchLight : swatch.swatchDark;
                  return (
                    <button
                      key={swatch.id}
                      type="button"
                      aria-label={swatch.label}
                      aria-pressed={isSelected}
                      title={swatch.label}
                      onClick={() => setAccent(swatch.id)}
                      className="inline-flex items-center justify-center w-11 h-11 -mx-2.5 sm:-mx-2 first:ml-0 last:mr-0 rounded-full active:scale-90 transition-transform"
                    >
                      <span
                        style={{ backgroundColor: dotColor }}
                        className={`w-2.5 h-2.5 rounded-full transition-all duration-150 ${
                          isSelected
                            ? 'ring-2 ring-offset-2 ring-offset-[var(--surface-ground)] ring-[var(--ink-primary)] scale-110'
                            : 'opacity-65 hover:opacity-100'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              {!prefersReducedMotion && (
                <button
                  type="button"
                  onClick={() => setVantaPaused((prev) => !prev)}
                  aria-pressed={vantaPaused}
                  aria-label={vantaPaused ? 'Aktifkan latar belakang 3D Vanta' : 'Jeda latar belakang 3D Vanta'}
                  title={vantaPaused ? 'Aktifkan latar 3D' : 'Jeda latar 3D'}
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-2 rounded-lg font-mono text-[11px] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-band)]/70 active:scale-95 transition-all duration-150 shrink-0"
                >
                  {vantaPaused ? (
                    <>
                      <Play className="w-3 h-3 text-[var(--accent-text)]" aria-hidden="true" />
                      <span className="hidden sm:inline">3D Jeda</span>
                    </>
                  ) : (
                    <>
                      <Pause className="w-3 h-3 text-[var(--accent-text)]" aria-hidden="true" />
                      <span className="hidden sm:inline">3D Aktif</span>
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Drawing Architectural Divider */}
        <HairlineDraw onMount />

        {/* First-Impression Personal Stage: Centered Editorial Mobile (< lg) & Asymmetric 2-Col Desktop (lg+) */}
        <div className="pt-4 sm:pt-8 lg:pt-10 grid grid-cols-1 lg:grid-cols-12 lg:grid-rows-[auto_1fr] gap-y-4 sm:gap-y-6 lg:gap-x-10 items-start">
          {/* Block 1: Monumental Name as Primary H1 Focal Point with Multi-Plane Scroll Drift */}
          <motion.div
            style={prefersReducedMotion ? undefined : { y: headingParallaxY }}
            className="lg:col-span-7 lg:col-start-1 lg:row-start-1 lg:self-end text-center lg:text-left min-w-0 will-change-transform"
          >
            <h1 className="font-display text-[clamp(2.05rem,8.8vw,3.8rem)] lg:text-[clamp(3.15rem,5.4vw,5.35rem)] font-extrabold text-[var(--ink-primary)] leading-[0.98] tracking-[-0.04em]">
              <MaskLine onMount delay={0.02}>
                Mohammad{' '}
                <span
                  style={{ fontFamily: 'var(--font-serif)' }}
                  className="italic font-normal text-[var(--accent-text)] tracking-normal"
                >
                  Ammar
                </span>
              </MaskLine>
              <MaskLine onMount delay={0.1}>
                Nasywa Rizqi.
              </MaskLine>
            </h1>
          </motion.div>

          {/* Block 2: Frameless Portrait Stage with Front & Back 3D Orbital Rings + Soft Backlight */}
          <div
            onPointerMove={handlePortraitPointerMove}
            onPointerLeave={handlePortraitPointerLeave}
            className="relative lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:row-span-2 lg:self-center flex flex-col items-center w-full max-w-[360px] sm:max-w-[420px] lg:max-w-none mx-auto"
          >
            {/* Layer 0 (z-0): Soft Frameless Studio Backlight Behind Shoulders */}
            <div
              aria-hidden="true"
              className="portrait-studio-spotlight pointer-events-none absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2 z-0 w-[290px] h-[290px] sm:w-[400px] sm:h-[400px] lg:w-[500px] lg:h-[500px]"
            />

            {/* Layer 1 (z-[2]): Sculptural 3D Geometric Halo Behind Portrait */}
            <div className="pointer-events-none absolute inset-0 z-[2]">
              <Suspense fallback={null}>
                <HeroOrb3D paused={vantaPaused} />
              </Suspense>
            </div>

            {/* Layer 2 (z-[4]): Back Half of Dual Orbital Rings (Passes BEHIND Torso & Shoulders) */}
            <motion.svg
              aria-hidden="true"
              viewBox="0 0 460 220"
              fill="none"
              style={
                prefersReducedMotion
                  ? undefined
                  : { x: orbitShiftX, y: orbitShiftY }
              }
              className="pointer-events-none absolute left-1/2 top-[51%] sm:top-[53%] -translate-x-1/2 -translate-y-1/2 z-[4] w-[310px] min-[400px]:w-[340px] sm:w-[430px] lg:w-[510px] xl:w-[550px] max-w-[96vw] h-auto overflow-visible will-change-transform"
            >
              {/* Primary Accent Orbit - Back Arc */}
              <g transform="rotate(-13 230 110)">
                <path
                  d="M 30 110 A 200 52 0 0 1 430 110"
                  stroke="var(--accent-primary)"
                  strokeWidth="1.25"
                  strokeOpacity="0.38"
                />
                <path
                  d="M 30 110 A 200 52 0 0 1 430 110"
                  pathLength="100"
                  stroke="var(--accent-primary)"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeDasharray="12 220"
                  data-paused={vantaPaused ? 'true' : 'false'}
                  className="portrait-orbit-pulse-back"
                />
              </g>

              {/* Secondary Counter-Tilted Hairline Orbit - Back Arc */}
              <g transform="rotate(11 230 110)">
                <path
                  d="M 18 110 A 212 44 0 0 1 442 110"
                  stroke="var(--ink-secondary)"
                  strokeWidth="1"
                  strokeOpacity="0.28"
                  strokeDasharray="4 6"
                />
              </g>
            </motion.svg>

            {/* Layer 3 (z-10): Frameless Cutout Portrait */}
            <motion.div
              style={
                prefersReducedMotion
                  ? undefined
                  : { y: portraitParallaxY, x: photoShiftX }
              }
              className="relative z-10 w-full flex justify-center items-end will-change-transform"
            >
              <motion.img
                style={prefersReducedMotion ? undefined : { y: photoShiftY }}
                src={PROFILE.photo}
                alt={PROFILE.photoAlt}
                width={PROFILE.photoWidth}
                height={PROFILE.photoHeight}
                fetchPriority="high"
                decoding="async"
                className="portrait-cutout relative z-10 h-[250px] min-[400px]:h-[280px] sm:h-[372px] lg:h-[492px] xl:h-[542px] w-auto object-contain object-bottom select-none pointer-events-none block"
              />
            </motion.div>

            {/* Layer 4 (z-[15]): Front Half of Dual Orbital Rings (Sweeps IN FRONT OF Torso) */}
            <motion.svg
              aria-hidden="true"
              viewBox="0 0 460 220"
              fill="none"
              style={
                prefersReducedMotion
                  ? undefined
                  : { x: orbitShiftX, y: orbitShiftY }
              }
              className="pointer-events-none absolute left-1/2 top-[51%] sm:top-[53%] -translate-x-1/2 -translate-y-1/2 z-[15] w-[310px] min-[400px]:w-[340px] sm:w-[430px] lg:w-[510px] xl:w-[550px] max-w-[96vw] h-auto overflow-visible will-change-transform"
            >
              <defs>
                <linearGradient id="hero-orbit-front-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="var(--accent-primary)" stopOpacity="0.45" />
                  <stop offset="50%" stopColor="var(--accent-primary)" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="var(--accent-primary)" stopOpacity="0.45" />
                </linearGradient>
              </defs>

              {/* Primary Accent Orbit - Front Arc */}
              <g transform="rotate(-13 230 110)">
                <path
                  d="M 430 110 A 200 52 0 0 1 30 110"
                  stroke="url(#hero-orbit-front-grad)"
                  strokeWidth="1.75"
                />
                <path
                  d="M 430 110 A 200 52 0 0 1 30 110"
                  pathLength="100"
                  stroke="var(--accent-primary)"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  strokeDasharray="12 220"
                  data-paused={vantaPaused ? 'true' : 'false'}
                  className="portrait-orbit-pulse-front"
                />
              </g>

              {/* Secondary Counter-Tilted Hairline Orbit - Front Arc */}
              <g transform="rotate(11 230 110)">
                <path
                  d="M 442 110 A 212 44 0 0 1 18 110"
                  stroke="var(--ink-secondary)"
                  strokeWidth="1.15"
                  strokeOpacity="0.52"
                />
              </g>
            </motion.svg>

            {/* Layer 5 (z-20): Slim Anchored Liquid Glass Signature Bar (Focal Liquid Glass Surface #2, R-10) */}
            <motion.div
              style={
                prefersReducedMotion
                  ? undefined
                  : { y: signatureParallaxY, x: barShiftX }
              }
              className="relative z-20 -mt-3 w-full max-w-[420px] will-change-transform"
            >
              <motion.div
                style={prefersReducedMotion ? undefined : { y: barShiftY }}
                className="liquid-glass-frame rounded-2xl px-3.5 py-2.5 sm:px-4 sm:py-3.5 flex items-center justify-between gap-3 transition-colors duration-200"
              >
                <div className="min-w-0">
                  <p className="font-display text-xs sm:text-sm font-bold text-[var(--ink-primary)] leading-snug truncate">
                    {PROFILE.universityShort}
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] sm:text-xs text-[var(--ink-secondary)] truncate">
                    {PROFILE.major} · {PROFILE.semester}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-semibold text-[var(--ink-primary)] shrink-0">
                  <span
                    className="inline-block rounded-full h-2 w-2 bg-[var(--status-success)]"
                    aria-hidden="true"
                  />
                  <span>Siap Magang</span>
                </span>
              </motion.div>
            </motion.div>
          </div>

          {/* Block 3: Concise Personal Statement, Actions & Verifiable Facts */}
          <div className="lg:col-span-7 lg:col-start-1 lg:row-start-2 lg:self-start text-center lg:text-left min-w-0">
            {/* Calm, Scannable Core Discipline Line (Zero distracting moving text) */}
            <motion.p
              {...riseProps(0.11)}
              className="mb-2.5 font-mono text-xs text-[var(--accent-text)] font-medium tracking-tight"
            >
              {PROFILE.role}
            </motion.p>

            <motion.p
              {...riseProps(0.14)}
              className="mx-auto lg:mx-0 text-[var(--ink-secondary)] text-sm sm:text-base lg:text-[1.05rem] leading-relaxed max-w-xl"
            >
              Mahasiswa <span className="text-[var(--ink-primary)] font-medium">S1 {PROFILE.major} ({PROFILE.semester})</span> di {PROFILE.universityShort}. Saya membangun aplikasi web dari tampilan depan sampai database, mulai dari sistem akademik multi-peran hingga portal organisasi yang langsung dipakai.
            </motion.p>

            {/* Primary & Secondary CTAs (Side-by-side 2-col on mobile, inline on desktop) */}
            <motion.div
              {...riseProps(0.2)}
              className="mt-5 sm:mt-7 flex flex-col lg:flex-row lg:flex-wrap lg:items-center gap-3"
            >
              <div className="grid grid-cols-2 sm:flex sm:flex-wrap sm:items-center sm:justify-center lg:justify-start gap-2.5">
                <MagneticAction className="w-full sm:w-auto">
                  <RouteLink
                    to="/proyek"
                    className="group w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-1.5 sm:gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl sm:rounded-lg text-xs sm:text-sm font-semibold bg-[var(--accent-primary)] text-[var(--accent-on-primary)] hover:bg-[var(--accent-primary-hover)] active:scale-[0.98] transition-all duration-150"
                  >
                    <span className="sm:hidden">Lihat Proyek</span>
                    <span className="hidden sm:inline">Lihat {PROJECTS.length} Studi Kasus</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </RouteLink>
                </MagneticAction>
                <RouteLink
                  to="/kontak"
                  className="min-h-[46px] inline-flex items-center justify-center gap-1.5 sm:gap-2 px-4 py-2.5 sm:py-3 rounded-xl sm:rounded-lg text-xs sm:text-sm font-semibold bg-[var(--surface-band)] sm:bg-transparent text-[var(--ink-primary)] hover:text-[var(--accent-text)] hover:bg-[var(--surface-band)]/70 active:scale-[0.98] transition-all duration-150"
                >
                  <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 text-[var(--accent-text)]" aria-hidden="true" />
                  <span>Hubungi Saya</span>
                </RouteLink>
              </div>

              {/* Quick External & Copy Links (Clean borderless ghost actions) */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-0.5 lg:ml-1">
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Profil GitHub"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-full text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-band)]/70 active:scale-95 transition-all duration-150"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Profil LinkedIn"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-full text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-band)]/70 active:scale-95 transition-all duration-150"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={`Salin alamat email ${PROFILE.links.email}`}
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-2.5 rounded-full text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-band)]/70 active:scale-95 transition-all duration-150"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[var(--status-success)]" aria-hidden="true" />
                      <span className="text-[var(--status-success)] font-semibold">Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Salin Email</span>
                    </>
                  )}
                </button>
              </div>
            </motion.div>

            {/* Compact Verifiable Fact Strip (GSAP Stagger Entrance) */}
            <GsapStaggerGroup
              as="dl"
              onMount
              delay={0.28}
              y={14}
              stagger={0.08}
              aria-label="Ringkasan Fakta Portofolio"
              className="mt-5 sm:mt-8 pt-4 sm:pt-5 mx-auto lg:mx-0 border-t border-[var(--border-subtle)] grid grid-cols-3 gap-3 sm:gap-6 max-w-xl"
            >
              <div className="min-w-0">
                <dt className="font-mono text-[11px] text-[var(--ink-muted)]">Proyek Nyata</dt>
                <dd className="mt-1 font-display text-base sm:text-xl font-bold text-[var(--ink-primary)] tracking-tight leading-snug">
                  <CountUpStat value={PROJECTS.length} padZero />
                </dd>
              </div>
              <div className="min-w-0">
                <dt className="font-mono text-[11px] text-[var(--ink-muted)]">Fokus</dt>
                <dd className="mt-1 font-display text-sm sm:text-lg font-bold text-[var(--ink-primary)] tracking-tight leading-snug">
                  Full Stack
                </dd>
              </div>
              <div className="min-w-0">
                <dt className="font-mono text-[11px] text-[var(--ink-muted)]">Ketersediaan</dt>
                <dd className="mt-1 font-display text-sm sm:text-lg font-bold text-[var(--ink-primary)] tracking-tight leading-snug">
                  Magang &amp; Proyek
                </dd>
              </div>
            </GsapStaggerGroup>

            {/* Editorial Scroll Cue (Desktop) */}
            <div className="hidden lg:flex items-center mt-6">
              <button
                type="button"
                onClick={() => scrollToTarget('#home-projects-section', { offset: -20, duration: 1.05 })}
                className="group inline-flex items-center gap-2.5 min-h-[44px] pr-3 rounded-lg font-mono text-xs text-[var(--ink-muted)] hover:text-[var(--accent-text)] transition-colors"
              >
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-full border border-[var(--border-subtle)] group-hover:border-[var(--accent-primary)] transition-colors">
                  <ArrowDown
                    className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </span>
                <span>Gulir untuk jelajahi karya pilihan</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
