import { useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Lock } from 'lucide-react';
import { PROJECT_CATEGORIES, PROJECTS } from '../data/portfolioData';
import { SpotlightCard } from './MotionPrimitives';
import { ProjectModal } from './ProjectModal';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';
import { GithubIcon } from './SocialIcons';

const TOTAL_SCREENSHOTS = PROJECTS.reduce(
  (sum, project) => sum + (project.screenshots?.length || 1),
  0
);

export function Projects({ standalone = false }) {
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [activeProject, setActiveProject] = useState(null);
  const prefersReducedMotion = useReducedMotion();
  const categoryTabRefs = useRef([]);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'Semua') return PROJECTS;
    return PROJECTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const handleCategoryKeyDown = (e, currentIdx) => {
    let nextIdx = null;
    if (e.key === 'ArrowRight') nextIdx = (currentIdx + 1) % PROJECT_CATEGORIES.length;
    else if (e.key === 'ArrowLeft')
      nextIdx = (currentIdx - 1 + PROJECT_CATEGORIES.length) % PROJECT_CATEGORIES.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = PROJECT_CATEGORIES.length - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      setSelectedCategory(PROJECT_CATEGORIES[nextIdx]);
      categoryTabRefs.current[nextIdx]?.focus();
    }
  };

  const CardHeading = standalone ? 'h2' : 'h3';

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className={`${
        standalone
          ? 'pt-24 pb-16 sm:pt-28 sm:pb-20 bg-[var(--surface-ground)]'
          : 'py-14 sm:py-16 lg:py-20 bg-[var(--surface-band)] border-b border-[var(--border-subtle)]'
      } transition-colors duration-200`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <SectionHeader
          as={standalone ? 'h1' : 'h2'}
          id="projects-heading"
          index="01"
          eyebrow="Proyek"
          title="Arsip Studi Kasus"
          description="Empat aplikasi web nyata untuk sekolah, organisasi, dan kelas perkuliahan. Pilih proyek mana saja untuk meninjau galeri layar dan arsitektur lengkap."
        />

        {/* Filter Controls & Archive Summary Bar */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[var(--border-subtle)]">
          <div
            role="tablist"
            aria-label="Filter proyek berdasarkan kategori"
            className="flex flex-wrap items-center gap-2"
          >
            {PROJECT_CATEGORIES.map((category, idx) => {
              const count =
                category === 'Semua'
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.category === category).length;
              const isSelected = selectedCategory === category;

              return (
                <button
                  key={category}
                  ref={(el) => {
                    categoryTabRefs.current[idx] = el;
                  }}
                  id={`project-filter-tab-${idx}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls="projects-grid-panel"
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setSelectedCategory(category)}
                  onKeyDown={(e) => handleCategoryKeyDown(e, idx)}
                  className={`relative isolate min-h-[44px] px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-150 active:scale-[0.98] ${
                    isSelected
                      ? 'text-[var(--accent-on-primary)] font-semibold border border-[var(--accent-primary)]'
                      : 'bg-[var(--surface-card)] text-[var(--ink-secondary)] border border-[var(--border-subtle)] hover:text-[var(--ink-primary)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      aria-hidden="true"
                      className="absolute inset-0 z-0 rounded-lg bg-[var(--accent-primary)]"
                    />
                  )}
                  <span className="relative z-10">
                    {category}{' '}
                    <span
                      className={`font-mono text-xs ${
                        isSelected
                          ? 'text-[var(--accent-on-primary)]/85'
                          : 'text-[var(--ink-muted)]'
                      }`}
                    >
                      ({count})
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
          <p className="font-mono text-xs text-[var(--ink-muted)]">
            Menampilkan {filteredProjects.length} dari {PROJECTS.length} proyek · {TOTAL_SCREENSHOTS} layar
          </p>
        </div>

        {/* Structured Dossier List (Flagship Spotlight + Balanced Horizontal Dossier Rows, zero orphan cards) */}
        <div
          id="projects-grid-panel"
          role="tabpanel"
          aria-labelledby={`project-filter-tab-${Math.max(
            0,
            PROJECT_CATEGORIES.indexOf(selectedCategory)
          )}`}
        >
          {filteredProjects.length === 0 ? (
            <div className="p-8 rounded-xl bg-[var(--surface-card)] border border-[var(--border-subtle)] text-center space-y-3">
              <p className="font-display text-lg font-semibold text-[var(--ink-primary)]">
                Belum ada proyek di kategori ini
              </p>
              <p className="text-sm text-[var(--ink-secondary)]">
                Tidak ada proyek yang cocok dengan filter &ldquo;{selectedCategory}&rdquo; saat ini.
              </p>
              <button
                type="button"
                onClick={() => setSelectedCategory('Semua')}
                className="min-h-[44px] inline-flex items-center justify-center px-4 py-2 rounded-lg text-sm font-semibold bg-[var(--accent-primary)] text-[var(--accent-on-primary)] hover:bg-[var(--accent-primary-hover)] active:scale-[0.98] transition-all duration-150"
              >
                Tampilkan Semua Proyek
              </button>
            </div>
          ) : (
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedCategory}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                transition={{ duration: 0.18, ease: 'easeOut' }}
                className="space-y-6"
              >
                {filteredProjects.map((project, idx) => {
                  const shotCount = project.screenshots?.length || 1;
                  const indexNumber = String(
                    PROJECTS.findIndex((p) => p.id === project.id) + 1
                  ).padStart(2, '0');
                  const isFlagship = project.featured && selectedCategory === 'Semua';

                  return (
                    <Reveal key={project.id} delay={idx * 0.04} className="min-w-0">
                      <SpotlightCard
                        as="article"
                        className="group bg-[var(--surface-card)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] editorial-card rounded-xl overflow-hidden grid grid-cols-1 md:grid-cols-12 transition-colors duration-200"
                      >
                        {/* Media Column */}
                        <div
                          className={`${
                            isFlagship ? 'md:col-span-6 lg:col-span-7' : 'md:col-span-5'
                          } bg-[var(--surface-band)] p-3 sm:p-4 lg:p-5 border-b md:border-b-0 md:border-r border-[var(--border-subtle)] flex flex-col justify-center`}
                        >
                          <button
                            type="button"
                            onClick={() => setActiveProject(project)}
                            aria-label={`Buka studi kasus dan ${shotCount} tampilan layar untuk ${project.name}`}
                            className={`block w-full relative overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-ground)] text-left ${project.aspectClass}`}
                          >
                            <img
                              src={project.screenshot}
                              alt={`Tangkapan layar aplikasi ${project.name}`}
                              width={project.imageWidth}
                              height={project.imageHeight}
                              loading={idx === 0 ? 'eager' : 'lazy'}
                              decoding="async"
                              className="w-full h-full object-cover block transition-transform duration-300 ease-out group-hover:scale-[1.015]"
                            />
                          </button>
                        </div>

                        {/* Dossier Content Column */}
                        <div
                          className={`${
                            isFlagship ? 'md:col-span-6 lg:col-span-5' : 'md:col-span-7'
                          } p-5 sm:p-6 lg:p-7 flex flex-col justify-between min-w-0`}
                        >
                          <div>
                            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                              <div className="flex items-center gap-2 text-xs font-medium">
                                <span className="font-mono text-[var(--accent-text)]">
                                  {indexNumber}
                                </span>
                                <span className="text-[var(--border-strong)]" aria-hidden="true">/</span>
                                <span className="text-[var(--ink-secondary)]">
                                  {isFlagship ? 'Proyek Utama · ' : ''}
                                  {project.type}
                                </span>
                              </div>
                              <span className="font-mono text-xs text-[var(--ink-muted)]">
                                {shotCount} layar · {project.year}
                              </span>
                            </div>

                            <CardHeading className="font-display text-xl sm:text-2xl font-semibold text-[var(--ink-primary)] leading-snug">
                              {project.name}
                            </CardHeading>

                            <p className="mt-2.5 text-sm text-[var(--ink-secondary)] leading-relaxed max-w-2xl">
                              {project.shortDescription}
                            </p>

                            {/* Stack Tags */}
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

                          {/* Footer Actions */}
                          <div className="mt-6 pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
                            <button
                              type="button"
                              onClick={() => setActiveProject(project)}
                              className={`group/btn inline-flex items-center gap-1.5 min-h-[44px] rounded-lg text-sm transition-all duration-150 ${
                                isFlagship
                                  ? 'px-4 py-2 font-semibold bg-[var(--accent-primary)] text-[var(--accent-on-primary)] hover:bg-[var(--accent-primary-hover)] active:scale-[0.98]'
                                  : 'px-2 -ml-2 font-medium text-[var(--ink-primary)] hover:text-[var(--accent-text)] active:bg-[var(--surface-hover)]'
                              }`}
                            >
                              <span>Buka Studi Kasus</span>
                              <ArrowUpRight
                                className={`w-4 h-4 transition-transform duration-150 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 ${
                                  isFlagship
                                    ? 'text-[var(--accent-on-primary)]'
                                    : 'text-[var(--accent-text)]'
                                }`}
                                aria-hidden="true"
                              />
                            </button>

                            <div className="flex items-center gap-2">
                              {project.repoVisibility === 'private' ? (
                                <span className="inline-flex items-center gap-1.5 py-1 font-mono text-xs text-[var(--ink-muted)]">
                                  <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                                  <span>Private Repo</span>
                                </span>
                              ) : (
                                project.githubUrl && (
                                  <a
                                    href={project.githubUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`Repositori GitHub ${project.name}`}
                                    className="inline-flex items-center gap-1.5 min-h-[44px] px-2.5 rounded-lg text-sm text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] active:bg-[var(--surface-hover)] transition-colors"
                                  >
                                    <GithubIcon className="w-4 h-4" />
                                    <span>Kode</span>
                                  </a>
                                )
                              )}
                              {project.liveUrl && (
                                <a
                                  href={project.liveUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  aria-label={`Demo langsung ${project.name}`}
                                  className="inline-flex items-center gap-1.5 min-h-[44px] px-2.5 rounded-lg text-sm text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] active:bg-[var(--surface-hover)] transition-colors"
                                >
                                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                                  <span>Demo</span>
                                </a>
                              )}
                            </div>
                          </div>
                        </div>
                      </SpotlightCard>
                    </Reveal>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </div>

      {/* Expandable Case Study Modal */}
      <ProjectModal
        key={activeProject?.id || 'closed'}
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
