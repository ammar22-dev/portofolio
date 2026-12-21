import { useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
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
          ? 'pt-24 pb-16 sm:pt-28 sm:pb-20 bg-[#0C0E10]'
          : 'py-14 sm:py-16 lg:py-20 bg-[#13161A] border-b border-[#262B33]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <SectionHeader
          as={standalone ? 'h1' : 'h2'}
          id="projects-heading"
          index="01"
          eyebrow="Proyek"
          title="Proyek yang Pernah Dibangun"
          description="Empat aplikasi web nyata untuk sekolah, organisasi, dan kelas perkuliahan. Pilih kartu mana saja untuk melihat galeri layar dan studi kasus lengkap."
        />

        {/* Filter Controls with Full Arrow-Key Tablist Support */}
        <div className="mb-7 flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#262B33]">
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
                      ? 'text-[#0C0E10] font-semibold border border-[#D97745]'
                      : 'bg-[#13161A] text-[#A9B0BA] border border-[#262B33] hover:text-[#F3F4F2] hover:border-[#373E4A]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      aria-hidden="true"
                      className="absolute inset-0 z-0 rounded-lg bg-[#D97745]"
                    />
                  )}
                  <span className="relative z-10">
                    {category}{' '}
                    <span
                      className={`font-mono text-xs ${
                        isSelected ? 'text-[#0C0E10]/80' : 'text-[#8A929F]'
                      }`}
                    >
                      ({count})
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
          <p className="font-mono text-xs text-[#8A929F]">
            {PROJECTS.length} proyek · {TOTAL_SCREENSHOTS} tampilan layar di studi kasus
          </p>
        </div>

        {/* Project Grid Panel (Flagship Featured Card spans 2 columns on desktop) */}
        <div
          id="projects-grid-panel"
          role="tabpanel"
          aria-labelledby={`project-filter-tab-${Math.max(
            0,
            PROJECT_CATEGORIES.indexOf(selectedCategory)
          )}`}
        >
          {filteredProjects.length === 0 ? (
            <div className="p-8 rounded-xl bg-[#13161A] border border-[#262B33] text-center space-y-3">
              <p className="font-display text-lg font-semibold text-[#F3F4F2]">
                Belum ada proyek di kategori ini
              </p>
              <p className="text-sm text-[#A9B0BA]">
                Tidak ada proyek yang cocok dengan filter &ldquo;{selectedCategory}&rdquo; saat ini.
              </p>
              <button
                type="button"
                onClick={() => setSelectedCategory('Semua')}
                className="min-h-[44px] inline-flex items-center justify-center px-4 py-2 rounded-lg text-sm font-semibold bg-[#D97745] text-[#0C0E10] hover:bg-[#E58856] active:scale-[0.98] transition-all duration-150"
              >
                Tampilkan Semua Proyek
              </button>
            </div>
          ) : (
            <motion.div
              layout={!prefersReducedMotion}
              className="grid grid-cols-1 lg:grid-cols-2 gap-6"
            >
              {filteredProjects.map((project, idx) => {
                const shotCount = project.screenshots?.length || 1;
                const isFeaturedLayout = project.featured && filteredProjects.length > 1;

                return (
                  <Reveal
                    key={project.id}
                    delay={idx * 0.04}
                    className={`min-w-0 ${isFeaturedLayout ? 'lg:col-span-2' : ''}`}
                  >
                    <SpotlightCard
                      as="article"
                      className={`group h-full bg-[#191D23] border border-[#262B33] hover:border-[#373E4A] rounded-xl overflow-hidden transition-colors duration-200 ${
                        isFeaturedLayout
                          ? 'grid grid-cols-1 lg:grid-cols-12'
                          : 'flex flex-col'
                      }`}
                    >
                      {/* Clean Primary Screenshot Preview (full multi-screen gallery lives inside ProjectModal) */}
                      <div
                        className={`bg-[#0C0E10] p-3 sm:p-4 flex flex-col justify-center ${
                          isFeaturedLayout
                            ? 'lg:col-span-7 border-b lg:border-b-0 lg:border-r border-[#262B33]'
                            : 'border-b border-[#262B33]'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => setActiveProject(project)}
                          aria-label={`Buka studi kasus dan ${shotCount} tampilan layar untuk ${project.name}`}
                          className={`block w-full relative overflow-hidden rounded-lg border border-[#262B33] bg-[#0C0E10] text-left ${project.aspectClass}`}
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

                      {/* Card Body */}
                      <div
                        className={`p-5 sm:p-6 flex flex-col justify-between min-w-0 ${
                          isFeaturedLayout ? 'lg:col-span-5' : 'flex-1'
                        }`}
                      >
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                            <span className="text-xs font-medium text-[#A9B0BA]">
                              {project.featured ? 'Proyek Utama · ' : ''}
                              {project.category}
                            </span>
                            <span className="font-mono text-xs text-[#8A929F]">
                              {shotCount} layar · {project.year}
                            </span>
                          </div>

                          <CardHeading className="font-display text-lg sm:text-xl font-semibold text-[#F3F4F2] leading-snug">
                            {project.name}
                          </CardHeading>

                          <p
                            className={`mt-2 text-sm text-[#A9B0BA] leading-relaxed ${
                              isFeaturedLayout ? '' : 'line-clamp-3'
                            }`}
                          >
                            {project.shortDescription}
                          </p>

                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {project.stack.map((tech) => (
                              <span
                                key={tech}
                                className="px-2.5 py-1 rounded-md text-xs font-mono text-[#CFD4DC] bg-[#0C0E10] border border-[#262B33]"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Footer Actions */}
                        <div className="mt-5 pt-3 border-t border-[#262B33] flex flex-wrap items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => setActiveProject(project)}
                            className="group/btn inline-flex items-center gap-1.5 min-h-[44px] px-2 -ml-2 rounded-lg text-sm font-medium text-[#F3F4F2] hover:text-[#D97745] active:bg-[#0C0E10]/50 transition-colors"
                          >
                            <span>Buka Studi Kasus</span>
                            <ArrowUpRight
                              className="w-4 h-4 text-[#D97745] transition-transform duration-150 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                              aria-hidden="true"
                            />
                          </button>

                          <div className="flex items-center gap-2">
                            {project.repoVisibility === 'private' ? (
                              <span className="inline-flex items-center gap-1.5 py-1 font-mono text-xs text-[#8A929F]">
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
                                  className="inline-flex items-center gap-1.5 min-h-[44px] px-2.5 rounded-lg text-sm text-[#A9B0BA] hover:text-[#F3F4F2] active:bg-[#0C0E10]/50 transition-colors"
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
                                className="inline-flex items-center gap-1.5 min-h-[44px] px-2.5 rounded-lg text-sm text-[#A9B0BA] hover:text-[#F3F4F2] active:bg-[#0C0E10]/50 transition-colors"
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
          )}
        </div>
      </div>

      {/* Expandable Case Study Modal with Full Multi-Screen Gallery */}
      <ProjectModal
        key={activeProject?.id || 'closed'}
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
