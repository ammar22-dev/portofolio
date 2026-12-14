import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  FileText,
  GraduationCap,
  Mail,
  MapPin,
} from 'lucide-react';
import { RouteLink } from '../context/RouterContext';
import { PROFILE } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  const fadeProps = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] },
        };

  return (
    <section
      id="top"
      aria-label="Perkenalan"
      className="relative pt-22 pb-12 sm:pt-26 sm:pb-14 lg:pt-28 lg:pb-16 border-b border-[#262B33] tech-grid-bg overflow-hidden"
    >
      {/* Subtle atmospheric top-right ambient depth — strictly within palette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(60% 55% at 78% 28%, rgba(103, 183, 178, 0.10) 0%, rgba(217, 119, 69, 0.05) 42%, rgba(12, 14, 16, 0) 76%)',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Editorial Identity & Copy */}
          <div className="lg:col-span-7 flex flex-col min-w-0">
            {/* Compact Eyebrow & Location */}
            <motion.div
              {...fadeProps(0)}
              className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-3"
            >
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#67B7B2]">
                {PROFILE.greeting}
              </span>
              <span className="text-[#373E4A]" aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#A1A7B0]">
                <MapPin className="w-3.5 h-3.5 text-[#6E7580] shrink-0" aria-hidden="true" />
                <span>{PROFILE.location}</span>
              </span>
            </motion.div>

            {/* Name & Role */}
            <motion.div {...fadeProps(0.05)} className="mb-2">
              <p className="font-display text-lg sm:text-xl font-semibold text-[#F3F4F2] tracking-tight">
                {PROFILE.name}
              </p>
              <p className="mt-0.5 font-mono text-xs sm:text-sm font-medium text-[#67B7B2]">
                {PROFILE.role}
              </p>
            </motion.div>

            {/* Primary Headline */}
            <motion.h1
              {...fadeProps(0.1)}
              className="mt-1.5 font-display text-[1.8rem] min-[375px]:text-[2.05rem] sm:text-4xl lg:text-[2.95rem] font-bold text-[#F3F4F2] leading-[1.1] tracking-tight"
            >
              {PROFILE.headline}
            </motion.h1>

            {/* Description */}
            <motion.p
              {...fadeProps(0.15)}
              className="mt-4 text-[#A1A7B0] text-sm sm:text-base leading-relaxed max-w-2xl"
            >
              {PROFILE.description}
            </motion.p>

            {/* Open Hairline Academic Strip */}
            <motion.div
              {...fadeProps(0.2)}
              className="mt-5 sm:mt-6 py-3.5 border-y border-[#262B33] grid grid-cols-1 sm:grid-cols-2 gap-3.5"
            >
              <div className="flex items-start gap-3 min-w-0">
                <GraduationCap
                  className="w-4 h-4 text-[#67B7B2] shrink-0 mt-1"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6E7580]">
                    Perguruan Tinggi
                  </p>
                  <p className="text-sm font-medium text-[#F3F4F2] leading-snug mt-0.5 break-words">
                    {PROFILE.university}
                  </p>
                </div>
              </div>
              <div className="pt-3.5 border-t border-[#262B33] sm:pt-0 sm:border-t-0 sm:border-l sm:border-[#262B33] sm:pl-5 min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6E7580]">
                  Status Akademik
                </p>
                <p className="text-sm font-medium text-[#F3F4F2] mt-0.5">
                  {PROFILE.major} · {PROFILE.semester}
                </p>
                <p className="text-xs text-[#A1A7B0] mt-0.5">
                  {PROFILE.studentStatus}
                </p>
              </div>
            </motion.div>

            {/* Primary & Secondary CTAs — sleek 2-column row on mobile, inline on sm+ */}
            <motion.div
              {...fadeProps(0.25)}
              className="mt-5 sm:mt-6 grid grid-cols-1 min-[350px]:grid-cols-2 sm:flex sm:flex-wrap sm:items-center gap-2.5 sm:gap-3"
            >
              <RouteLink
                to="/proyek"
                className="group min-h-[44px] sm:min-h-[46px] inline-flex items-center justify-center gap-2 px-3.5 sm:px-6 py-2.5 sm:py-3 rounded-lg text-[13px] min-[375px]:text-sm font-semibold whitespace-nowrap bg-[#D97745] text-[#0C0E10] hover:bg-[#E58856] hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#D97745]/25 active:translate-y-0 transition-all duration-200"
              >
                <span>Jelajahi Proyek</span>
                <ArrowRight
                  className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </RouteLink>
              <RouteLink
                to="/kontak"
                className="group min-h-[44px] sm:min-h-[46px] inline-flex items-center justify-center gap-2 px-3.5 sm:px-6 py-2.5 sm:py-3 rounded-lg text-[13px] min-[375px]:text-sm font-semibold whitespace-nowrap bg-[#191D23] text-[#F3F4F2] border border-[#262B33] hover:border-[#67B7B2]/70 hover:text-[#67B7B2] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
              >
                <Mail className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
                <span>Hubungi Saya</span>
              </RouteLink>
              <a
                href={PROFILE.cvRequestMailto}
                title="Kirim email untuk meminta CV"
                className="group hidden sm:inline-flex min-h-[44px] items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-medium text-[#A1A7B0] hover:text-[#F3F4F2] hover:bg-[#13161A]/80 transition-all duration-200"
              >
                <FileText
                  className="w-4 h-4 text-[#67B7B2] transition-transform duration-200 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
                <span>Minta CV</span>
              </a>
            </motion.div>

            {/* Compact Inline Quick Links (Minta CV inline on mobile + GitHub & LinkedIn) */}
            <motion.div
              {...fadeProps(0.3)}
              className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2"
            >
              <a
                href={PROFILE.cvRequestMailto}
                title="Kirim email untuk meminta CV"
                className="group inline-flex sm:hidden items-center gap-1.5 py-1 text-sm font-medium text-[#F3F4F2] hover:text-[#67B7B2] transition-colors duration-200"
              >
                <FileText
                  className="w-4 h-4 text-[#67B7B2]"
                  aria-hidden="true"
                />
                <span>Minta CV</span>
              </a>
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 py-1 text-sm text-[#A1A7B0] hover:text-[#F3F4F2] transition-colors duration-200"
              >
                <GithubIcon className="w-4 h-4 text-[#67B7B2] transition-transform duration-200 group-hover:-translate-y-0.5" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 py-1 text-sm text-[#A1A7B0] hover:text-[#F3F4F2] transition-colors duration-200"
              >
                <LinkedinIcon className="w-4 h-4 text-[#67B7B2] transition-transform duration-200 group-hover:-translate-y-0.5" />
                <span>LinkedIn</span>
              </a>
            </motion.div>
          </div>

          {/* Right Column: Fluid Portrait Card (compact max-w so Hero fits above the fold) */}
          <motion.div
            {...fadeProps(0.16)}
            className="lg:col-span-5 w-full max-w-[300px] sm:max-w-[340px] lg:max-w-[360px] mx-auto lg:ml-auto lg:mr-0"
          >
            <div className="group bg-[#13161A] border border-[#262B33] hover:border-[#373E4A] rounded-xl overflow-hidden shadow-xl shadow-black/30 hover:-translate-y-1 transition-all duration-300">
              <div className="relative aspect-square w-full overflow-hidden bg-[#0C0E10]">
                <img
                  src={PROFILE.photo}
                  alt={PROFILE.photoAlt}
                  className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="px-4 py-3.5 border-t border-[#262B33] flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-mono text-[#A1A7B0]">
                  Full Stack Web
                </span>
                <span className="inline-flex items-center gap-2 font-mono text-[#67B7B2]">
                  <span className="relative flex h-2 w-2" aria-hidden="true">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#67B7B2] opacity-60" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#67B7B2]" />
                  </span>
                  Terbuka untuk Magang
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
