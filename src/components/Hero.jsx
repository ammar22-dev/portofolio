import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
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
import { PROFILE, PROJECTS, TECH_STACK } from '../data/portfolioData';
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
const HERO_ACCENT_SWATCHES = [
  { id: 'emerald', label: 'Aksen Emerald / Cobalt', dark: '#2ED39A', light: '#1D52CC' },
  { id: 'amber', label: 'Aksen Amber / Terracotta', dark: '#F5B041', light: '#9A3412' },
  { id: 'cyan', label: 'Aksen Cyan / Teal', dark: '#38BDF8', light: '#0F766E' },
];
const SPECIALTY_LINES = [
  'Sistem Akademik Multi-Peran (Admin · Guru · Siswa)',
  'Portal Organisasi & CMS Manajemen Konten',
  'Dashboard Inventaris & Peminjaman Real-Time',
  'Arsitektur End-to-End Laravel · React · MySQL',
];
const TOTAL_SCREENSHOTS = PROJECTS.reduce(
  (sum, project) => sum + (project.screenshots?.length || 1),
  0
);
const TOTAL_TECH_COUNT = TECH_STACK.reduce((sum, group) => sum + group.items.length, 0);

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
  const [specialtyIdx, setSpecialtyIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const portraitParallaxY = useTransform(scrollYProgress, [0, 1], [0, -30]);
  const signatureParallaxY = useTransform(scrollYProgress, [0, 1], [0, -10]);
  const ambientDriftX = useTransform(scrollYProgress, [0, 1], ['0%', '-12%']);

  const rawPointerX = useMotionValue(0);
  const rawPointerY = useMotionValue(0);
  const smoothPointerX = useSpring(rawPointerX, { stiffness: 160, damping: 24, mass: 0.6 });
  const smoothPointerY = useSpring(rawPointerY, { stiffness: 160, damping: 24, mass: 0.6 });
  const photoShiftX = useTransform(smoothPointerX, [-0.5, 0.5], [-6, 6]);
  const photoShiftY = useTransform(smoothPointerY, [-0.5, 0.5], [-5, 5]);
  const barShiftX = useTransform(smoothPointerX, [-0.5, 0.5], [8, -8]);
  const barShiftY = useTransform(smoothPointerY, [-0.5, 0.5], [4, -4]);
  const tagLeftX = useTransform(smoothPointerX, [-0.5, 0.5], [-12, 12]);
  const tagLeftY = useTransform(smoothPointerY, [-0.5, 0.5], [-8, 8]);
  const tagRightX = useTransform(smoothPointerX, [-0.5, 0.5], [12, -12]);
  const tagRightY = useTransform(smoothPointerY, [-0.5, 0.5], [8, -8]);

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

  useEffect(() => {
    if (prefersReducedMotion || vantaPaused) return undefined;
    const ticker = window.setInterval(() => {
      setSpecialtyIdx((prev) => (prev + 1) % SPECIALTY_LINES.length);
    }, 3400);
    return () => window.clearInterval(ticker);
  }, [prefersReducedMotion, vantaPaused]);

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
        {/* Top Compact Architectural Metadata Bar */}
        <div className="pb-3.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 text-xs">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="font-mono text-[var(--accent-text)] font-semibold shrink-0">00</span>
            <span className="h-px w-6 bg-[var(--accent-primary)] shrink-0" aria-hidden="true" />
            <span className="font-medium text-[var(--ink-secondary)] truncate">
              <ScrambleText text={PROFILE.role} />
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--ink-muted)] shrink-0">
              <MapPin className="w-3.5 h-3.5 shrink-0 text-[var(--accent-text)]" aria-hidden="true" />
              <span>Lamongan, ID</span>
              <span className="text-[var(--border-strong)]" aria-hidden="true">·</span>
              <span className="text-[var(--ink-secondary)]">{wibTime} WIB</span>
            </div>

            {/* Above-the-Fold Live Studio Accent Swatches (Transforms 3D Waves + Orb + UI instantly) */}
            <div
              role="group"
              aria-label="Ganti warna aksen studio"
              className="hidden sm:inline-flex items-center px-1 rounded-full bg-[var(--surface-card)]/90 border border-[var(--border-subtle)] shrink-0"
            >
              {HERO_ACCENT_SWATCHES.map((swatch) => {
                const isSelected = accent === swatch.id;
                const dotColor = theme === 'light' ? swatch.light : swatch.dark;
                return (
                  <button
                    key={swatch.id}
                    type="button"
                    aria-label={swatch.label}
                    aria-pressed={isSelected}
                    title={swatch.label}
                    onClick={() => setAccent(swatch.id)}
                    className="inline-flex items-center justify-center w-11 h-11 -mx-1.5 first:ml-0 last:mr-0 rounded-full active:scale-90 transition-transform"
                  >
                    <span
                      style={{ backgroundColor: dotColor }}
                      className={`w-2.5 h-2.5 rounded-full transition-all duration-150 ${
                        isSelected
                          ? 'ring-2 ring-offset-2 ring-offset-[var(--surface-card)] ring-[var(--ink-primary)] scale-110'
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
                className="inline-flex items-center gap-1.5 min-h-[44px] px-2.5 rounded-lg font-mono text-[11px] bg-[var(--surface-card)]/90 border border-[var(--border-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:border-[var(--border-strong)] active:scale-95 transition-all duration-150 shrink-0"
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

        {/* Drawing Architectural Divider */}
        <HairlineDraw onMount />

        {/* First-Impression Personal Stage: Single DOM for Mobile (Name -> Photo -> Actions) & Desktop (Left Name+Actions / Right Tall Cutout Photo) */}
        <div className="pt-4 sm:pt-8 lg:pt-10 grid grid-cols-1 lg:grid-cols-12 lg:grid-rows-[auto_1fr] gap-y-4 sm:gap-y-6 lg:gap-x-10 items-start">
          {/* Block 1: Monumental Name as Primary H1 Focal Point */}
          <div className="lg:col-span-7 lg:col-start-1 lg:row-start-1 lg:self-end min-w-0">
            <h1 className="font-display text-[clamp(2.25rem,8.4vw,5.4rem)] lg:text-[clamp(3.15rem,5.4vw,5.35rem)] font-extrabold text-[var(--ink-primary)] leading-[0.97] tracking-[-0.04em]">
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
          </div>

          {/* Block 2: Prominent Transparent Cutout Portrait with 3-Layer Depth (3D Orb -> Cutout Photo -> Liquid Glass Bar) */}
          <div
            onPointerMove={handlePortraitPointerMove}
            onPointerLeave={handlePortraitPointerLeave}
            className="relative lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:row-span-2 lg:self-center flex flex-col items-center w-full max-w-[350px] sm:max-w-[400px] lg:max-w-none mx-auto"
          >
            {/* Layer 0 (z-0): Sculptural 3D Geometric Halo behind the Cutout Portrait */}
            <Suspense fallback={null}>
              <HeroOrb3D paused={vantaPaused} />
            </Suspense>

            {/* Layer 1.5 (z-15): Spatial Counter-Parallax Architectural Tags (Desktop Only, Zero Blur) */}
            <motion.div
              aria-hidden="true"
              style={prefersReducedMotion ? undefined : { x: tagLeftX, y: tagLeftY }}
              className="pointer-events-none select-none hidden lg:flex items-center gap-2 absolute top-14 -left-2 z-[15] px-3 py-1.5 rounded-full bg-[var(--surface-elevated)] border border-[var(--border-subtle)] editorial-card font-mono text-[11px] text-[var(--ink-primary)] will-change-transform"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-primary)]" />
              <span>Laravel · React · MySQL</span>
            </motion.div>

            <motion.div
              aria-hidden="true"
              style={prefersReducedMotion ? undefined : { x: tagRightX, y: tagRightY }}
              className="pointer-events-none select-none hidden xl:flex items-center gap-2 absolute top-40 -right-3 z-[15] px-3 py-1.5 rounded-full bg-[var(--surface-elevated)] border border-[var(--border-subtle)] editorial-card font-mono text-[11px] text-[var(--ink-secondary)] will-change-transform"
            >
              <span className="text-[var(--accent-text)] font-semibold">RBAC</span>
              <span>Multi-Peran</span>
            </motion.div>

            {/* Layer 1 (z-10): Cutout Portrait */}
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
                className="portrait-cutout relative z-10 h-[235px] min-[400px]:h-[265px] sm:h-[360px] lg:h-[490px] xl:h-[540px] w-auto object-contain object-bottom select-none pointer-events-none block"
              />
            </motion.div>

            {/* Slim Anchored Liquid Glass Signature Bar (Focal Liquid Glass Surface #2, R-10) */}
            <motion.div
              style={
                prefersReducedMotion
                  ? undefined
                  : { y: signatureParallaxY, x: barShiftX }
              }
              className="relative z-20 -mt-1 w-full max-w-[420px] will-change-transform"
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
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[var(--surface-card)]/90 border border-[var(--border-subtle)] text-[11px] sm:text-xs font-semibold text-[var(--ink-primary)] shrink-0">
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
          <div className="lg:col-span-7 lg:col-start-1 lg:row-start-2 lg:self-start min-w-0">
            {/* Kinetic Masked Specialty Ticker (Pauses with 3D Jeda / Reduced Motion) */}
            <div className="mb-3 flex items-center gap-2.5 min-h-[24px] overflow-hidden">
              <span
                className="font-mono text-[11px] font-semibold text-[var(--accent-text)] shrink-0"
                aria-hidden="true"
              >
                0{specialtyIdx + 1}
              </span>
              <span className="h-px w-4 bg-[var(--border-strong)] shrink-0" aria-hidden="true" />
              <div className="relative h-5 flex-1 overflow-hidden">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={SPECIALTY_LINES[specialtyIdx]}
                    initial={prefersReducedMotion ? false : { y: '100%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    exit={prefersReducedMotion ? undefined : { y: '-100%', opacity: 0 }}
                    transition={{ duration: 0.32, ease: EASE_EDITORIAL }}
                    className="block font-mono text-xs text-[var(--ink-primary)] truncate"
                  >
                    {SPECIALTY_LINES[specialtyIdx]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>

            <motion.p
              {...riseProps(0.14)}
              className="text-[var(--ink-secondary)] text-sm sm:text-base lg:text-[1.05rem] leading-relaxed max-w-xl"
            >
              Mahasiswa <span className="text-[var(--ink-primary)] font-medium">S1 {PROFILE.major} ({PROFILE.semester})</span> di {PROFILE.universityShort}. Saya membangun aplikasi web dari tampilan depan sampai database, mulai dari sistem akademik multi-peran hingga portal organisasi yang langsung dipakai.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              {...riseProps(0.2)}
              className="mt-4 sm:mt-7 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2.5 sm:gap-3"
            >
              <MagneticAction className="w-full sm:w-auto">
                <RouteLink
                  to="/proyek"
                  className="group w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold bg-[var(--accent-primary)] text-[var(--accent-on-primary)] hover:bg-[var(--accent-primary-hover)] active:scale-[0.99] transition-all duration-150"
                >
                  <span>Lihat {PROJECTS.length} Studi Kasus</span>
                  <ArrowRight
                    className="w-4 h-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </RouteLink>
              </MagneticAction>
              <RouteLink
                to="/kontak"
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold bg-[var(--surface-card)] text-[var(--ink-primary)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-hover)] editorial-card active:scale-[0.99] transition-all duration-150"
              >
                <Mail className="w-4 h-4 shrink-0 text-[var(--ink-secondary)]" aria-hidden="true" />
                <span>Hubungi Saya</span>
              </RouteLink>

              {/* Quick External & Copy Links */}
              <div className="flex flex-wrap items-center gap-1.5 sm:ml-1">
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Profil GitHub"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[var(--surface-card)] border border-[var(--border-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:border-[var(--border-strong)] active:scale-95 transition-all duration-150"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Profil LinkedIn"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[var(--surface-card)] border border-[var(--border-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:border-[var(--border-strong)] active:scale-95 transition-all duration-150"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={`Salin alamat email ${PROFILE.links.email}`}
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-3 rounded-lg text-xs font-medium bg-[var(--surface-card)] border border-[var(--border-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:border-[var(--border-strong)] active:scale-95 transition-all duration-150"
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
              className="mt-5 sm:mt-8 pt-4 sm:pt-5 border-t border-[var(--border-subtle)] grid grid-cols-3 gap-4 max-w-lg"
            >
              <div>
                <dt className="font-mono text-[11px] text-[var(--ink-muted)]">Proyek Nyata</dt>
                <dd className="mt-1 font-display text-xl sm:text-2xl font-bold text-[var(--ink-primary)] leading-none">
                  <CountUpStat value={PROJECTS.length} padZero />
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] text-[var(--ink-muted)]">Layar UI</dt>
                <dd className="mt-1 font-display text-xl sm:text-2xl font-bold text-[var(--ink-primary)] leading-none">
                  <CountUpStat value={TOTAL_SCREENSHOTS} />
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] text-[var(--ink-muted)]">Teknologi</dt>
                <dd className="mt-1 font-display text-xl sm:text-2xl font-bold text-[var(--ink-primary)] leading-none">
                  <CountUpStat value={TOTAL_TECH_COUNT} />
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
