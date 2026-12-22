import { useState } from 'react';
import { ArrowUpRight, Lock } from 'lucide-react';
import { RouteLink } from '../context/RouterContext';
import { PROFILE, PROJECTS, TECH_STACK } from '../data/portfolioData';
import { SpotlightCard } from './MotionPrimitives';
import { ProjectModal } from './ProjectModal';
import { Reveal } from './Reveal';

const LEAD_PROJECT = PROJECTS.find((p) => p.featured) || PROJECTS[0];
const OTHER_PROJECTS = PROJECTS.filter((p) => p.id !== LEAD_PROJECT.id);
const TOTAL_TECH_COUNT = TECH_STACK.reduce((sum, group) => sum + group.items.length, 0);
const TOTAL_SCREENSHOTS = PROJECTS.reduce(
  (sum, project) => sum + (project.screenshots?.length || 1),
  0
);

const DIRECTORY_LINKS = [
  {
    code: '01',
    to: '/proyek',
    title: 'Arsip Studi Kasus',
    meta: `${PROJECTS.length} Proyek · ${TOTAL_SCREENSHOTS} Layar`,
    summary: 'Telusuri galeri layar lengkap, masalah yang diselesaikan, dan arsitektur tiap aplikasi.',
  },
  {
    code: '02',
    to: '/tentang',
    title: 'Profil, Stack & Alur Kerja',
    meta: `${TOTAL_TECH_COUNT} Teknologi · 7 Tahap`,
    summary: `Latar belakang di ${PROFILE.universityShort}, daftar stack, pendidikan, dan tahapan kerja.`,
  },
  {
    code: '03',
    to: '/kontak',
    title: 'Kontak & Magang',
    meta: 'WIB (UTC+7)',
    summary: 'Saluran langsung via email, WhatsApp, GitHub, LinkedIn, atau formulir pesan tervalidasi.',
  },
];

export function HomeHighlights() {
  const [activeProject, setActiveProject] = useState(null);

  return (
    <>
      {/* Band 1: Flagship Case Study + Indexed Project Roster */}
      <section
        aria-labelledby="home-projects-heading"
        className="py-14 sm:py-18 lg:py-20 bg-[var(--surface-band)] border-b border-[var(--border-subtle)] transition-colors duration-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="flex items-center gap-2.5 mb-2">
                <span className="font-mono text-xs text-[var(--ink-muted)]">01</span>
                <span className="h-px w-6 bg-[var(--accent-primary)]" aria-hidden="true" />
                <span className="text-xs font-medium text-[var(--ink-secondary)]">
                  Karya Pilihan
                </span>
              </div>
              <h2
                id="home-projects-heading"
                className="font-display text-[clamp(1.45rem,2.6vw,2rem)] font-semibold text-[var(--ink-primary)] tracking-tight"
              >
                Studi Kasus Unggulan
              </h2>
            </div>

            <RouteLink
              to="/proyek"
              className="inline-flex items-center min-h-[44px] px-3 -mx-3 sm:mx-0 rounded-lg text-sm font-medium text-[var(--accent-text)] hover:opacity-85 active:bg-[var(--surface-card)] transition-all shrink-0"
            >
              Buka halaman proyek ({PROJECTS.length})
            </RouteLink>
          </div>

          {/* Flagship Horizontal Case Study Showcase (12-col editorial feature) */}
          <Reveal>
            <SpotlightCard
              as="article"
              className="group bg-[var(--surface-card)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] editorial-card rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 transition-colors duration-200"
            >
              <div className="lg:col-span-7 bg-[var(--surface-ground)] p-3 sm:p-4 lg:p-5 border-b lg:border-b-0 lg:border-r border-[var(--border-subtle)] flex items-center">
                <button
                  type="button"
                  onClick={() => setActiveProject(LEAD_PROJECT)}
                  aria-label={`Buka studi kasus untuk ${LEAD_PROJECT.name}`}
                  className={`block w-full overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-ground)] text-left ${LEAD_PROJECT.aspectClass}`}
                >
                  <img
                    src={LEAD_PROJECT.screenshot}
                    alt={`Tangkapan layar aplikasi ${LEAD_PROJECT.name}`}
                    width={LEAD_PROJECT.imageWidth}
                    height={LEAD_PROJECT.imageHeight}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover block transition-transform duration-300 ease-out group-hover:scale-[1.015]"
                  />
                </button>
              </div>

              <div className="lg:col-span-5 p-5 sm:p-6 lg:p-7 flex flex-col justify-between min-w-0">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-2 text-xs font-medium text-[var(--accent-text)]">
                      <span className="font-mono">01</span>
                      <span>Proyek Utama · {LEAD_PROJECT.category}</span>
                    </span>
                    <span className="font-mono text-xs text-[var(--ink-muted)]">
                      {LEAD_PROJECT.screenshots?.length || 1} layar · {LEAD_PROJECT.year}
                    </span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-[var(--ink-primary)] leading-snug">
                    {LEAD_PROJECT.name}
                  </h3>

                  <p className="mt-3 text-sm text-[var(--ink-secondary)] leading-relaxed">
                    {LEAD_PROJECT.shortDescription}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {LEAD_PROJECT.stack.map((tech) => (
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
                    onClick={() => setActiveProject(LEAD_PROJECT)}
                    className="group/btn inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-lg text-sm font-semibold bg-[var(--accent-primary)] text-[var(--accent-on-primary)] hover:bg-[var(--accent-primary-hover)] active:scale-[0.98] transition-all duration-150"
                  >
                    <span>Buka Studi Kasus</span>
                    <ArrowUpRight
                      className="w-4 h-4 transition-transform duration-150 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </button>
                  {LEAD_PROJECT.repoVisibility === 'private' && (
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--ink-muted)]">
                      <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Private Repo</span>
                    </span>
                  )}
                </div>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* Compact Indexed Roster for Remaining 3 Real Projects (zero identical card grid) */}
          <div className="mt-6 border-t border-[var(--border-subtle)]">
            <div className="py-3 flex items-center justify-between gap-2 text-xs text-[var(--ink-muted)]">
              <span>Proyek Lainnya</span>
              <span className="font-mono">Klik baris untuk studi kasus</span>
            </div>
            <ul className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
              {OTHER_PROJECTS.map((project, idx) => {
                const indexLabel = `0${idx + 2}`;
                const shotCount = project.screenshots?.length || 1;
                return (
                  <li key={project.id}>
                    <Reveal delay={idx * 0.04}>
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="group w-full text-left py-4 sm:py-5 px-2 -mx-2 rounded-lg hover:bg-[var(--surface-card)]/80 active:bg-[var(--surface-card)] transition-colors duration-150 grid grid-cols-1 md:grid-cols-12 gap-4 items-center"
                      >
                        <div className="md:col-span-6 flex items-start gap-3.5 min-w-0">
                          <span className="font-mono text-xs text-[var(--ink-muted)] group-hover:text-[var(--accent-text)] transition-colors pt-1 shrink-0">
                            {indexLabel}
                          </span>
                          <div className="min-w-0">
                            <p className="font-display text-base sm:text-lg font-semibold text-[var(--ink-primary)] group-hover:text-[var(--accent-text)] transition-colors leading-snug">
                              {project.name}
                            </p>
                            <p className="mt-1 text-sm text-[var(--ink-secondary)] line-clamp-2 leading-relaxed">
                              {project.shortDescription}
                            </p>
                          </div>
                        </div>

                        <div className="md:col-span-3 flex flex-wrap items-center gap-1.5 pl-7 md:pl-0">
                          {project.stack.slice(0, 3).map((tech) => (
                            <span
                              key={tech}
                              className="px-2 py-0.5 rounded-md text-xs font-mono text-[var(--ink-tag)] bg-[var(--surface-ground)] border border-[var(--border-subtle)]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="md:col-span-3 flex items-center justify-between md:justify-end gap-3 pl-7 md:pl-0">
                          <span className="font-mono text-xs text-[var(--ink-muted)]">
                            {shotCount} layar · {project.year}
                          </span>
                          <span className="inline-flex items-center gap-1 text-xs sm:text-sm font-medium text-[var(--ink-primary)] group-hover:text-[var(--accent-text)] transition-colors shrink-0">
                            <span>Detail</span>
                            <ArrowUpRight
                              className="w-4 h-4 text-[var(--accent-text)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              aria-hidden="true"
                            />
                          </span>
                        </div>
                      </button>
                    </Reveal>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* Band 2: Asymmetric Engineering Breadth + Editorial Directory */}
      <section
        aria-labelledby="home-overview-heading"
        className="py-14 sm:py-18 lg:py-20 bg-[var(--surface-ground)] transition-colors duration-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left 5 cols: Stack Scope Overview (data-backed from TECH_STACK) */}
            <Reveal className="lg:col-span-5 min-w-0">
              <div className="flex items-center gap-2.5 mb-2.5">
                <span className="font-mono text-xs text-[var(--ink-muted)]">02</span>
                <span className="h-px w-6 bg-[var(--accent-primary)]" aria-hidden="true" />
                <span className="text-xs font-medium text-[var(--ink-secondary)]">
                  Cakupan Teknis
                </span>
              </div>
              <h2
                id="home-overview-heading"
                className="font-display text-[clamp(1.4rem,2.5vw,1.9rem)] font-semibold text-[var(--ink-primary)] tracking-tight leading-tight"
              >
                Dari Skema Basis Data Hingga Antarmuka Responsif
              </h2>
              <p className="mt-3 text-sm text-[var(--ink-secondary)] leading-relaxed">
                Menangani siklus pengembangan web secara menyeluruh agar struktur data, hak akses peran, dan tampilan pengguna tetap selaras.
              </p>

              <dl className="mt-6 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
                {TECH_STACK.map((group) => (
                  <div
                    key={group.id}
                    className="py-3 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4"
                  >
                    <dt className="text-xs font-semibold text-[var(--ink-primary)] shrink-0">
                      {group.category}
                    </dt>
                    <dd className="font-mono text-xs text-[var(--ink-secondary)] sm:text-right">
                      {group.items.map((item) => item.name).join(' · ')}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            {/* Right 7 cols: Structured Numbered Directory */}
            <div className="lg:col-span-7 min-w-0 lg:border-l lg:border-[var(--border-subtle)] lg:pl-10">
              <p className="text-xs font-medium text-[var(--ink-muted)] mb-4">
                Jelajahi Halaman
              </p>
              <div className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
                {DIRECTORY_LINKS.map((item, idx) => (
                  <Reveal key={item.to} delay={idx * 0.04}>
                    <RouteLink
                      to={item.to}
                      className="group block py-5 min-h-[44px] active:opacity-80 transition-opacity"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                        <div className="flex items-center gap-2.5">
                          <span className="font-mono text-xs text-[var(--ink-muted)] group-hover:text-[var(--accent-text)] transition-colors">
                            {item.code}
                          </span>
                          <span className="font-display text-base sm:text-lg font-semibold text-[var(--ink-primary)] group-hover:text-[var(--accent-text)] transition-colors">
                            {item.title}
                          </span>
                        </div>
                        <span className="font-mono text-xs text-[var(--ink-muted)]">
                          {item.meta}
                        </span>
                      </div>
                      <p className="pl-7 text-sm text-[var(--ink-secondary)] leading-relaxed">
                        {item.summary}
                      </p>
                    </RouteLink>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <ProjectModal
        key={activeProject?.id || 'closed'}
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </>
  );
}
