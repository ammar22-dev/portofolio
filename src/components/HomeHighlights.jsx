import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Lock } from 'lucide-react';
import { RouteLink } from '../context/RouterContext';
import { useRouter } from '../context/useRouter';
import { PROFILE, PROJECTS, TECH_STACK } from '../data/portfolioData';
import { AppWindowFrame } from './AppWindowFrame';
import {
  MaskLine,
  ScrollKineticRibbon,
  SpotlightCard,
  StickyStackCard,
} from './MotionPrimitives';
import { ProgressiveImage } from './ProgressiveImage';
import { Reveal } from './Reveal';
import { TechExplorer } from './TechExplorer';

const ALL_TECH_NAMES = TECH_STACK.flatMap((group) => group.items.map((item) => item.name));
const CAPABILITY_TRACK = [
  'Sistem Akademik Multi-Peran',
  'Role-Based Access Control',
  'Admin Console CMS',
  'Basis Data Relasional MySQL',
  'Inventaris & Audit Log',
  'Portal Kelas & Organisasi',
  'Antarmuka Responsif',
  'Validasi & Keamanan Web',
];
const TOTAL_TECH_COUNT = ALL_TECH_NAMES.length;
const TOTAL_SCREENSHOTS = PROJECTS.reduce(
  (sum, project) => sum + (project.screenshots?.length || 1),
  0
);
const MAX_INLINE_SHOTS = 4;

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

export function HomeHighlights() {
  const { openProject } = useRouter();
  const prefersReducedMotion = useReducedMotion();
  const [shotIndexMap, setShotIndexMap] = useState({});

  const openModal = (project, initialShot = 0) => {
    openProject(project, initialShot);
  };

  const setProjectShot = (projectId, idx) => {
    setShotIndexMap((prev) => ({ ...prev, [projectId]: idx }));
  };

  return (
    <>
      {/* Band 0: High-Contrast Inverted Dual-Track Scroll-Driven Kinetic Ribbon */}
      <ScrollKineticRibbon items={ALL_TECH_NAMES} secondaryItems={CAPABILITY_TRACK} />

      {/* Band 1: Scroll-Linked Sticky Stacked Project Showcase Deck (01 - 04) */}
      <section
        aria-labelledby="home-projects-heading"
        className="py-16 sm:py-20 lg:py-24 bg-[var(--surface-band)] border-b border-[var(--border-subtle)] transition-colors duration-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          {/* Opener */}
          <div className="mb-10 sm:mb-12 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2.5 mb-3">
                <span className="font-mono text-xs text-[var(--accent-text)] font-semibold">01</span>
                <span className="h-px w-6 bg-[var(--accent-primary)]" aria-hidden="true" />
                <span className="text-xs font-medium text-[var(--ink-secondary)]">
                  Karya Pilihan
                </span>
              </div>

              <h2
                id="home-projects-heading"
                className="font-display text-[clamp(1.9rem,4vw,3.15rem)] font-extrabold text-[var(--ink-primary)] tracking-[-0.035em] leading-[1.04]"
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

            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <p className="text-sm text-[var(--ink-secondary)] max-w-sm leading-relaxed">
                Geser ke bawah untuk melihat keempat sistem yang saya bangun. Ganti layar langsung di bingkai, atau klik untuk membuka detail lengkapnya.
              </p>
              <RouteLink
                to="/proyek"
                className="group inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-lg text-sm font-semibold bg-[var(--surface-card)] text-[var(--ink-primary)] border border-[var(--border-subtle)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-text)] editorial-card active:scale-[0.98] transition-all duration-150 shrink-0"
              >
                <span>Semua Proyek</span>
                <ArrowUpRight
                  className="w-4 h-4 text-[var(--accent-text)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </RouteLink>
            </div>
          </div>

          {/* Sticky Stacked Showcase Deck */}
          <div className="space-y-8 lg:space-y-10">
            {PROJECTS.map((project, idx) => {
              const shots = project.screenshots?.length
                ? project.screenshots
                : [{ label: 'Preview', src: project.screenshot, caption: '' }];
              const activeShotIdx = shotIndexMap[project.id] || 0;
              const currentShot = shots[activeShotIdx] || shots[0];
              const visibleShots = shots.slice(0, MAX_INLINE_SHOTS);
              const remainingShots = Math.max(0, shots.length - MAX_INLINE_SHOTS);
              const indexLabel = `0${idx + 1}`;

              return (
                <StickyStackCard
                  key={project.id}
                  index={idx}
                  total={PROJECTS.length}
                >
                  <SpotlightCard
                    as="article"
                    className="group relative bg-[var(--surface-card)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] stack-deck-card rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 transition-colors duration-200"
                  >
                    {/* Subtle Editorial Serif Numeral Watermark */}
                    <span
                      aria-hidden="true"
                      style={{ fontFamily: 'var(--font-serif)' }}
                      className="pointer-events-none select-none hidden xl:block absolute -bottom-8 right-6 text-[8.5rem] italic leading-none text-[var(--border-subtle)] opacity-45"
                    >
                      {indexLabel}
                    </span>

                    {/* Left Media Stage (7 cols) */}
                    <div className="lg:col-span-7 bg-[var(--surface-ground)] p-3.5 sm:p-5 border-b lg:border-b-0 lg:border-r border-[var(--border-subtle)] flex flex-col justify-between gap-3">
                      <AppWindowFrame
                        indexLabel={indexLabel}
                        title={project.name}
                        viewLabel={currentShot.label}
                        shotPosition={`0${activeShotIdx + 1} / 0${shots.length}`}
                        onInspect={() => openModal(project, activeShotIdx)}
                        inspectLabel={`Inspeksi ${currentShot.label}`}
                      >
                        <button
                          type="button"
                          onClick={() => openModal(project, activeShotIdx)}
                          aria-label={`Buka studi kasus ${project.name} pada layar ${currentShot.label}`}
                          className={`block w-full text-left ${project.aspectClass}`}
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
                                loading="lazy"
                                className="w-full h-full object-cover block transition-transform duration-300 ease-out group-hover:scale-[1.015]"
                              />
                            </motion.div>
                          </AnimatePresence>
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
                                onClick={() => setProjectShot(project.id, sIdx)}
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
                              onClick={() => openModal(project, MAX_INLINE_SHOTS)}
                              aria-label={`Lihat ${remainingShots} tampilan lainnya untuk ${project.name}`}
                              className="min-h-[44px] px-3 py-1.5 rounded-lg text-xs font-mono text-[var(--accent-text)] bg-[var(--surface-card)] border border-[var(--border-subtle)] hover:border-[var(--accent-primary)] active:scale-[0.98] transition-colors duration-150"
                            >
                              +{remainingShots} layar
                            </button>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Right Editorial Summary (5 cols) */}
                    <div className="relative z-10 lg:col-span-5 p-5 sm:p-6 lg:p-7 flex flex-col justify-between min-w-0">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                          <span className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--accent-text)]">
                            <span className="font-mono">{indexLabel}</span>
                            <span className="text-[var(--border-strong)]" aria-hidden="true">/</span>
                            <span>{project.type}</span>
                          </span>
                          <span className="font-mono text-xs text-[var(--ink-muted)]">
                            {project.year}
                          </span>
                        </div>

                        <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--ink-primary)] leading-snug">
                          {project.name}
                        </h3>

                        <p className="mt-2.5 text-sm text-[var(--ink-secondary)] leading-relaxed">
                          {project.shortDescription}
                        </p>

                        {currentShot.caption && (
                          <p className="mt-3 pt-3 border-t border-[var(--border-subtle)] text-xs text-[var(--ink-muted)] leading-relaxed">
                            <span className="font-mono text-[var(--accent-text)] mr-1.5">
                              [{currentShot.label}]
                            </span>
                            {currentShot.caption}
                          </p>
                        )}

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {project.stack.map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-1 rounded-md text-xs font-mono text-[var(--ink-tag)] bg-[var(--surface-band)] border border-[var(--border-subtle)]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-6 pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => openModal(project, activeShotIdx)}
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
                            <span>Private Repo</span>
                          </span>
                        )}
                      </div>
                    </div>
                  </SpotlightCard>
                </StickyStackCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* Band 2: Interactive Tech-to-Project Cross-Explorer Workbench */}
      <section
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
          <div className="max-w-4xl mb-10 sm:mb-12">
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

          {/* Full-Width Inverted Hover-Sweep Directory Rows */}
          <div className="divide-y divide-[var(--border-invert)] border-y border-[var(--border-invert)]">
            {DIRECTORY_LINKS.map((item, idx) => (
              <Reveal key={item.to} delay={idx * 0.04}>
                <RouteLink
                  to={item.to}
                  className="group relative block py-6 sm:py-7 px-3 -mx-3 rounded-xl hover:bg-[var(--surface-invert-hover)] active:opacity-90 transition-colors duration-200"
                >
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-center">
                    <div className="md:col-span-5 flex items-baseline gap-4 min-w-0">
                      <span className="font-mono text-xs text-[var(--ink-on-invert-muted)] group-hover:text-[var(--accent-on-invert)] transition-colors shrink-0">
                        {item.code}
                      </span>
                      <span className="font-display text-xl sm:text-2xl font-bold text-[var(--ink-on-invert)] group-hover:text-[var(--accent-on-invert)] group-hover:translate-x-1.5 transition-all duration-200">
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
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
