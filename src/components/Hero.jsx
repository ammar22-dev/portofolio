import {
  ArrowRight,
  GraduationCap,
  Mail,
  MapPin,
} from 'lucide-react';
import { RouteLink } from '../context/RouterContext';
import { PROFILE, PROJECTS } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

export function Hero() {
  return (
    <section
      id="top"
      aria-label="Perkenalan"
      className="relative pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-20 border-b border-[#262B33] bg-[#0C0E10]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-8 lg:gap-12 items-center">
          {/* Left Column: Editorial Identity & Copy */}
          <div className="md:col-span-7 flex flex-col min-w-0">
            {/* Editorial Identity Marker & Location */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 mb-4">
              <span className="h-px w-6 bg-[#D97745]" aria-hidden="true" />
              <span className="text-xs font-medium text-[#A9B0BA]">
                {PROFILE.role}
              </span>
              <span className="text-[#373E4A]" aria-hidden="true">/</span>
              <span className="inline-flex items-center gap-1.5 text-xs text-[#8A929F]">
                <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{PROFILE.location}</span>
              </span>
            </div>

            {/* Name */}
            <p className="font-display text-base sm:text-lg font-medium text-[#A9B0BA] tracking-tight">
              {PROFILE.name}
            </p>

            {/* Primary Fluid Headline */}
            <h1 className="mt-2 font-display text-[clamp(1.85rem,4vw,2.95rem)] font-bold text-[#F3F4F2] leading-[1.1] tracking-tight">
              {PROFILE.headline}
            </h1>

            {/* Description */}
            <p className="mt-4 text-[#A9B0BA] text-sm sm:text-base leading-relaxed max-w-2xl">
              {PROFILE.description}
            </p>

            {/* Open Hairline Academic Strip */}
            <div className="mt-6 py-4 border-y border-[#262B33] grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-start gap-3 min-w-0">
                <GraduationCap
                  className="w-4 h-4 text-[#8A929F] shrink-0 mt-1"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#8A929F]">
                    Perguruan Tinggi
                  </p>
                  <p className="text-sm font-medium text-[#F3F4F2] leading-snug mt-0.5 break-words">
                    {PROFILE.university}
                  </p>
                </div>
              </div>
              <div className="pt-3.5 border-t border-[#262B33] sm:pt-0 sm:border-t-0 sm:border-l sm:border-[#262B33] sm:pl-5 min-w-0">
                <p className="text-xs font-medium text-[#8A929F]">
                  Status Akademik
                </p>
                <p className="text-sm font-medium text-[#F3F4F2] mt-0.5">
                  {PROFILE.major} · {PROFILE.semester}
                </p>
                <p className="text-xs text-[#A9B0BA] mt-0.5">
                  {PROFILE.studentStatus}
                </p>
              </div>
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="mt-6 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3">
              <RouteLink
                to="/proyek"
                className="group min-h-[46px] inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 rounded-lg text-sm font-semibold bg-[#D97745] text-[#0C0E10] hover:bg-[#E58856] active:scale-[0.99] transition-all duration-150"
              >
                <span>Lihat {PROJECTS.length} Studi Kasus</span>
                <ArrowRight
                  className="w-4 h-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </RouteLink>
              <RouteLink
                to="/kontak"
                className="min-h-[46px] inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 rounded-lg text-sm font-semibold bg-[#191D23] text-[#F3F4F2] border border-[#262B33] hover:border-[#373E4A] hover:bg-[#1F242C] active:scale-[0.99] transition-all duration-150"
              >
                <Mail className="w-4 h-4 shrink-0 text-[#A9B0BA]" aria-hidden="true" />
                <span>Hubungi Saya</span>
              </RouteLink>
            </div>

            {/* Inline Quick Links (44px min touch height on all breakpoints) */}
            <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 -ml-2">
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[44px] px-2.5 rounded-lg text-sm text-[#A9B0BA] hover:text-[#F3F4F2] active:bg-[#13161A] transition-colors duration-150"
              >
                <GithubIcon className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[44px] px-2.5 rounded-lg text-sm text-[#A9B0BA] hover:text-[#F3F4F2] active:bg-[#13161A] transition-colors duration-150"
              >
                <LinkedinIcon className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Right Column: Portrait Card */}
          <div className="md:col-span-5 w-full max-w-[300px] sm:max-w-[320px] md:max-w-none lg:max-w-[360px] mx-auto md:ml-auto md:mr-0">
            <div className="bg-[#13161A] border border-[#262B33] rounded-xl overflow-hidden shadow-xl shadow-black/30">
              <div className="relative aspect-square w-full overflow-hidden bg-[#0C0E10]">
                <img
                  src={PROFILE.photo}
                  alt={PROFILE.photoAlt}
                  width={PROFILE.photoWidth}
                  height={PROFILE.photoHeight}
                  fetchPriority="high"
                  decoding="async"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="px-4 py-3.5 border-t border-[#262B33] flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-mono text-[#A9B0BA]">
                  Full Stack Web
                </span>
                <span className="inline-flex items-center gap-2 text-[#F3F4F2]">
                  <span
                    className="inline-block rounded-full h-2 w-2 bg-[#34D399]"
                    aria-hidden="true"
                  />
                  <span>Terbuka untuk Magang</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
