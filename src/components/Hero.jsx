import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowRight,
  Check,
  Copy,
  Mail,
  MapPin,
} from 'lucide-react';
import { toast } from 'sonner';
import { RouteLink } from '../context/RouterContext';
import { PROFILE, PROJECTS, TECH_STACK } from '../data/portfolioData';
import { CountUpStat, HairlineDraw, MagneticAction, MaskLine } from './MotionPrimitives';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];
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
  const sectionRef = useRef(null);
  const [wibTime, setWibTime] = useState(formatWibTime);
  const [copied, setCopied] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const portraitParallaxY = useTransform(scrollYProgress, [0, 1], [0, -30]);
  const signatureParallaxY = useTransform(scrollYProgress, [0, 1], [0, -10]);

  const rawPointerX = useMotionValue(0);
  const rawPointerY = useMotionValue(0);
  const smoothPointerX = useSpring(rawPointerX, { stiffness: 160, damping: 24, mass: 0.6 });
  const smoothPointerY = useSpring(rawPointerY, { stiffness: 160, damping: 24, mass: 0.6 });
  const photoShiftX = useTransform(smoothPointerX, [-0.5, 0.5], [-6, 6]);
  const photoShiftY = useTransform(smoothPointerY, [-0.5, 0.5], [-5, 5]);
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
      className="relative pt-20 pb-12 sm:pt-24 sm:pb-16 lg:pt-28 lg:pb-18 bg-[var(--surface-ground)] transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Top Compact Architectural Metadata Bar */}
        <div className="pb-3.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 text-xs">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="font-mono text-[var(--accent-text)] font-semibold shrink-0">00</span>
            <span className="h-px w-6 bg-[var(--accent-primary)] shrink-0" aria-hidden="true" />
            <span className="font-medium text-[var(--ink-secondary)] truncate">
              {PROFILE.role}
            </span>
          </div>

          <div className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--ink-muted)] shrink-0">
            <MapPin className="w-3.5 h-3.5 shrink-0 text-[var(--accent-text)]" aria-hidden="true" />
            <span>Lamongan, ID</span>
            <span className="text-[var(--border-strong)]" aria-hidden="true">·</span>
            <span className="text-[var(--ink-secondary)]">{wibTime} WIB</span>
          </div>
        </div>

        {/* Drawing Architectural Divider */}
        <HairlineDraw onMount />

        {/* First-Impression Personal Stage: Single DOM for Mobile (Name -> Photo -> Actions) & Desktop (Left Name+Actions / Right Tall Cutout Photo) */}
        <div className="pt-6 sm:pt-8 lg:pt-10 grid grid-cols-1 lg:grid-cols-12 lg:grid-rows-[auto_1fr] gap-y-6 lg:gap-y-6 lg:gap-x-10 items-start">
          {/* Block 1: Monumental Name as Primary H1 Focal Point */}
          <div className="lg:col-span-7 lg:col-start-1 lg:row-start-1 lg:self-end min-w-0">
            <h1 className="font-display text-[clamp(2.5rem,9vw,5.4rem)] lg:text-[clamp(3.15rem,5.4vw,5.35rem)] font-extrabold text-[var(--ink-primary)] leading-[0.97] tracking-[-0.04em]">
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

          {/* Block 2: Prominent Transparent Cutout Portrait with 2-Layer Scroll & Pointer Depth */}
          <div
            onPointerMove={handlePortraitPointerMove}
            onPointerLeave={handlePortraitPointerLeave}
            className="lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:row-span-2 lg:self-center flex flex-col items-center w-full max-w-[350px] sm:max-w-[400px] lg:max-w-none mx-auto"
          >
            <motion.div
              style={
                prefersReducedMotion
                  ? undefined
                  : { y: portraitParallaxY, x: photoShiftX }
              }
              className="relative w-full flex justify-center items-end will-change-transform"
            >
              <motion.img
                style={prefersReducedMotion ? undefined : { y: photoShiftY }}
                src={PROFILE.photo}
                alt={PROFILE.photoAlt}
                width={PROFILE.photoWidth}
                height={PROFILE.photoHeight}
                fetchPriority="high"
                decoding="async"
                className="portrait-cutout relative z-10 h-[300px] min-[400px]:h-[335px] sm:h-[395px] lg:h-[490px] xl:h-[540px] w-auto object-contain object-bottom select-none pointer-events-none block"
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
                className="liquid-glass-frame rounded-2xl px-4 py-3 sm:py-3.5 flex items-center justify-between gap-3 transition-colors duration-200"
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
            <motion.p
              {...riseProps(0.14)}
              className="text-[var(--ink-secondary)] text-sm sm:text-base lg:text-[1.05rem] leading-relaxed max-w-xl"
            >
              Mahasiswa <span className="text-[var(--ink-primary)] font-medium">S1 {PROFILE.major} ({PROFILE.semester})</span> di {PROFILE.universityShort}. Saya membangun aplikasi web dari tampilan depan sampai database, mulai dari sistem akademik multi-peran hingga portal organisasi yang langsung dipakai.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              {...riseProps(0.2)}
              className="mt-6 sm:mt-7 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3"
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

            {/* Compact Verifiable Fact Strip */}
            <motion.dl
              {...riseProps(0.26)}
              aria-label="Ringkasan Fakta Portofolio"
              className="mt-7 sm:mt-8 pt-5 border-t border-[var(--border-subtle)] grid grid-cols-3 gap-4 max-w-lg"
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
            </motion.dl>
          </div>
        </div>
      </div>
    </section>
  );
}
