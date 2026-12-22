import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Mail,
  MapPin,
} from 'lucide-react';
import { RouteLink } from '../context/RouterContext';
import { PROFILE, PROJECTS } from '../data/portfolioData';
import { MagneticAction, SpotlightCard, TiltFrame } from './MotionPrimitives';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

const SPEC_LEDGER = [
  {
    code: '01',
    label: 'Perguruan Tinggi',
    value: PROFILE.universityShort,
    detail: PROFILE.studentStatus,
  },
  {
    code: '02',
    label: 'Program Studi',
    value: PROFILE.major,
    detail: PROFILE.semester,
  },
  {
    code: '03',
    label: 'Fokus Utama',
    value: PROFILE.focus,
    detail: 'Antarmuka hingga Basis Data',
  },
  {
    code: '04',
    label: 'Domisili',
    value: 'Lamongan, Jawa Timur',
    detail: 'Remote · Hybrid · On-site',
  },
];

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  const riseProps = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 10 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.28, delay, ease: EASE_EDITORIAL },
        };

  return (
    <section
      id="top"
      aria-label="Perkenalan"
      className="relative pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-18 border-b border-[var(--border-subtle)] bg-[var(--surface-ground)] transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Main Editorial Split: Copy & Primary Actions (left 7) + Liquid Glass Portrait (right 5) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-9 md:gap-8 lg:gap-12 items-center">
          {/* Left Column: Crisp Reading Flow (Identity -> Headline -> Description -> CTAs) */}
          <div className="md:col-span-7 flex flex-col min-w-0">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 mb-4">
              <motion.span
                initial={prefersReducedMotion ? false : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
                style={{ transformOrigin: '0% 50%' }}
                className="h-px w-7 bg-[var(--accent-primary)]"
                aria-hidden="true"
              />
              <span className="text-xs font-medium text-[var(--ink-secondary)]">
                {PROFILE.role}
              </span>
              <span className="text-[var(--border-strong)]" aria-hidden="true">/</span>
              <span className="inline-flex items-center gap-1.5 text-xs text-[var(--ink-muted)]">
                <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Lamongan, Indonesia</span>
              </span>
            </div>

            <p className="font-display text-base sm:text-lg font-medium text-[var(--ink-secondary)] tracking-tight">
              {PROFILE.name}
            </p>

            {/* Primary Fluid Headline (immediately visible for crisp LCP) */}
            <h1 className="mt-2 font-display text-[clamp(1.95rem,4.2vw,3.2rem)] font-bold text-[var(--ink-primary)] leading-[1.08] tracking-tight max-w-2xl">
              {PROFILE.headline}
            </h1>

            <motion.p
              {...riseProps(0.05)}
              className="mt-5 text-[var(--ink-secondary)] text-sm sm:text-base leading-relaxed max-w-xl"
            >
              {PROFILE.description}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              {...riseProps(0.1)}
              className="mt-7 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3"
            >
              <MagneticAction className="w-full sm:w-auto">
                <RouteLink
                  to="/proyek"
                  className="group w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 rounded-lg text-sm font-semibold bg-[var(--accent-primary)] text-[var(--accent-on-primary)] hover:bg-[var(--accent-primary-hover)] active:scale-[0.99] transition-all duration-150"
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
                className="min-h-[46px] inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 rounded-lg text-sm font-semibold bg-[var(--surface-card)] text-[var(--ink-primary)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-hover)] editorial-card active:scale-[0.99] transition-all duration-150"
              >
                <Mail className="w-4 h-4 shrink-0 text-[var(--ink-secondary)]" aria-hidden="true" />
                <span>Hubungi Saya</span>
              </RouteLink>
            </motion.div>

            {/* Quiet External Profile Row */}
            <motion.div
              {...riseProps(0.15)}
              className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 -ml-2"
            >
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[44px] px-2.5 rounded-lg text-sm text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] active:bg-[var(--surface-band)] transition-colors duration-150"
              >
                <GithubIcon className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <span className="text-[var(--border-strong)]" aria-hidden="true">·</span>
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[44px] px-2.5 rounded-lg text-sm text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] active:bg-[var(--surface-band)] transition-colors duration-150"
              >
                <LinkedinIcon className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
            </motion.div>
          </div>

          {/* Right Column: Focal Liquid Glass Surface #2 (Optical Glass Portrait Bezel) */}
          <div className="relative md:col-span-5 w-full max-w-[300px] sm:max-w-[330px] md:max-w-none lg:max-w-[368px] mx-auto md:ml-auto md:mr-0">
            <div
              aria-hidden="true"
              style={{
                background:
                  'radial-gradient(circle at 24% 20%, var(--hero-refract-a), transparent 58%), radial-gradient(circle at 80% 84%, var(--hero-refract-b), transparent 60%)',
              }}
              className="pointer-events-none absolute -inset-4 rounded-3xl -z-0"
            />

            <TiltFrame maxTilt={4} className="relative z-10">
              <SpotlightCard className="liquid-glass-frame rounded-2xl p-2.5 sm:p-3 overflow-hidden transition-colors duration-200">
                <div className="relative aspect-square w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-band)]">
                  <img
                    src={PROFILE.photo}
                    alt={PROFILE.photoAlt}
                    width={PROFILE.photoWidth}
                    height={PROFILE.photoHeight}
                    fetchPriority="high"
                    decoding="async"
                    className="w-full h-full object-cover object-center block"
                  />
                </div>
                <div className="mt-2.5 px-3 py-2.5 rounded-xl bg-[var(--surface-card)]/92 border border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-mono text-[var(--ink-secondary)]">
                    Full Stack Web
                  </span>
                  <span className="inline-flex items-center gap-2 text-[var(--ink-primary)] font-medium">
                    <span
                      className="inline-block rounded-full h-2 w-2 bg-[var(--status-success)]"
                      aria-hidden="true"
                    />
                    <span>Terbuka untuk Magang</span>
                  </span>
                </div>
              </SpotlightCard>
            </TiltFrame>
          </div>
        </div>

        {/* Full-Width Architectural Spec Ledger anchoring the Hero */}
        <motion.dl
          {...riseProps(0.2)}
          aria-label="Ringkasan Profil Akademik dan Teknis"
          className="mt-10 sm:mt-12 lg:mt-14 pt-6 sm:pt-7 border-t border-[var(--border-subtle)] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-5 sm:gap-x-6 lg:gap-0"
        >
          {SPEC_LEDGER.map((item, idx) => (
            <div
              key={item.code}
              className={`min-w-0 ${
                idx > 0
                  ? 'pt-4 border-t border-[var(--border-subtle)] sm:pt-0 sm:border-t-0 lg:border-l lg:border-[var(--border-subtle)] lg:pl-6'
                  : ''
              } ${idx < SPEC_LEDGER.length - 1 ? 'lg:pr-6' : ''}`}
            >
              <dt className="flex items-center gap-2 text-xs text-[var(--ink-muted)]">
                <span className="font-mono">{item.code}</span>
                <span>{item.label}</span>
              </dt>
              <dd className="mt-1.5 font-display text-sm sm:text-[0.95rem] font-semibold text-[var(--ink-primary)] leading-snug">
                {item.value}
              </dd>
              <dd className="mt-0.5 text-xs text-[var(--ink-secondary)]">
                {item.detail}
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
