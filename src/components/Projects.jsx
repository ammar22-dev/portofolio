import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, FileCode2, Lock } from 'lucide-react';
import { PROJECT_CATEGORIES, PROJECTS } from '../data/portfolioData';
import { ProjectModal } from './ProjectModal';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';
import { GithubIcon } from './SocialIcons';

export function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [activeProject, setActiveProject] = useState(null);
  const [shotIndexes, setShotIndexes] = useState({});
  const prefersReducedMotion = useReducedMotion();

  const getShotIdx = (projectId) => shotIndexes[projectId] || 0;
  const setShotIdx = (projectId, idx) =>
    setShotIndexes((prev) => ({ ...prev, [projectId]: idx }));

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'Semua') return PROJECTS;
    return PROJECTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const showLeadSplit = selectedCategory === 'Semua' && filteredProjects.length > 0;
  const featuredProject = showLeadSplit ? filteredProjects[0] : null;
  const gridProjects = showLeadSplit ? filteredProjects.slice(1) : filteredProjects;
  const featuredShots = featuredProject?.screenshots || [];
  const featuredShotIdx = featuredProject ? getShotIdx(featuredProject.id) : 0;
  const activeFeaturedShot = featuredShots[featuredShotIdx] || null;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="py-16 sm:py-20 lg:py-28 bg-[#13161A]/65 border-b border-[#262B33]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <SectionHeader
          eyebrow="PROYEK"
          title="Proyek yang Pernah Dibangun"
          description="Kumpulan aplikasi web yang saya kerjakan untuk kebutuhan sekolah, organisasi, dan kelas perkuliahan, lengkap dengan tampilan tiap peran dan panel adminnya."
        />

        <h3 id="projects-heading" className="sr-only">
          Daftar Proyek yang Dapat Difilter
        </h3>

        {/* Filter Controls with Fluid Spring Active Pill */}
        <Reveal className="mb-8 sm:mb-10 flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-3.5 sm:gap-4 pb-5 sm:pb-6 border-b border-[#262B33]">
          <div
            role="tablist"
            aria-label="Filter proyek berdasarkan kategori"
            className="flex flex-wrap items-center gap-2"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const count =
                category === 'Semua'
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.category === category).length;
              const isSelected = selectedCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative isolate min-h-[40px] px-3.5 sm:px-4 py-2 rounded-lg text-xs font-mono tracking-wide uppercase transition-colors duration-200 cursor-pointer ${
                    isSelected
                      ? 'text-[#0C0E10] font-semibold border border-[#D97745]'
                      : 'bg-[#0C0E10]/70 text-[#A1A7B0] border border-[#262B33] hover:text-[#F3F4F2] hover:border-[#373E4A]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      aria-hidden="true"
                      className="absolute inset-0 z-0 rounded-lg bg-[#D97745] shadow-md shadow-[#D97745]/25"
                    />
                  )}
                  <span className="relative z-10">
                    {category}{' '}
                    <span className={isSelected ? 'text-[#0C0E10]/75' : 'text-[#6E7580]'}>
                      ({count})
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
          <p className="font-mono text-[11px] sm:text-xs text-[#6E7580]">
            Klik proyek mana saja untuk melihat studi kasus lengkap
          </p>
        </Reveal>

        {/* Lead Featured Wide Case Study */}
        {featuredProject && (
          <Reveal className="mb-6 sm:mb-8">
            <article className="group bg-[#191D23] border border-[#262B33] hover:border-[#373E4A] hover:shadow-2xl hover:shadow-black/30 rounded-xl overflow-hidden transition-all duration-300">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Featured Real Screenshot Preview with Smooth Crossfade Switcher */}
                <div className="lg:col-span-7 flex flex-col justify-center w-full relative bg-[#0C0E10] p-3 sm:p-4 lg:p-5 border-b lg:border-b-0 lg:border-r border-[#262B33] overflow-hidden">
                  {featuredShots.length > 1 && (
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <div
                        role="tablist"
                        aria-label={`Tampilan portal ${featuredProject.name}`}
                        className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#13161A] border border-[#262B33]"
                      >
                        {featuredShots.map((shot, idx) => {
                          const isCurrent = idx === featuredShotIdx;
                          return (
                            <button
                              key={shot.label}
                              type="button"
                              role="tab"
                              aria-selected={isCurrent}
                              onClick={() => setShotIdx(featuredProject.id, idx)}
                              className={`min-h-[34px] px-3 py-1 rounded-md text-[11px] font-mono uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                                isCurrent
                                  ? 'bg-[#D97745] text-[#0C0E10] font-semibold shadow-sm'
                                  : 'text-[#A1A7B0] hover:text-[#F3F4F2] hover:bg-[#191D23]/60'
                              }`}
                            >
                              {shot.label}
                            </button>
                          );
                        })}
                      </div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#6E7580]">
                        {featuredShotIdx + 1} / {featuredShots.length} Tampilan
                      </span>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => setActiveProject(featuredProject)}
                    aria-label={`Buka studi kasus untuk ${featuredProject.name}`}
                    className="block w-full overflow-hidden rounded-lg border border-[#262B33] shadow-md shadow-black/30 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#67B7B2]"
                  >
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={activeFeaturedShot ? activeFeaturedShot.src : featuredProject.screenshot}
                        src={activeFeaturedShot ? activeFeaturedShot.src : featuredProject.screenshot}
                        alt={
                          activeFeaturedShot
                            ? `${featuredProject.name} — ${activeFeaturedShot.label}`
                            : `Tangkapan layar aplikasi ${featuredProject.name}`
                        }
                        initial={prefersReducedMotion ? false : { opacity: 0.2, scale: 0.99 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={prefersReducedMotion ? undefined : { opacity: 0.2 }}
                        transition={{ duration: 0.24, ease: 'easeOut' }}
                        className="w-full h-auto block transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                      />
                    </AnimatePresence>
                  </button>

                  {activeFeaturedShot?.caption && (
                    <p className="mt-2.5 text-xs text-[#A1A7B0] leading-relaxed">
                      {activeFeaturedShot.caption}
                    </p>
                  )}
                </div>

                {/* Editorial Details */}
                <div className="lg:col-span-5 p-4 sm:p-6 lg:p-8 flex flex-col justify-between min-w-0">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5 sm:mb-3">
                      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#67B7B2]">
                        Unggulan · {featuredProject.category}
                      </span>
                      <span className="font-mono text-[11px] text-[#6E7580]">
                        {featuredProject.year}
                      </span>
                    </div>

                    <h4 className="font-display text-xl sm:text-2xl font-semibold text-[#F3F4F2] leading-snug">
                      {featuredProject.name}
                    </h4>

                    <p className="mt-2.5 sm:mt-3 text-sm text-[#A1A7B0] leading-relaxed">
                      {featuredProject.shortDescription}
                    </p>

                    <div className="mt-4 sm:mt-5 pt-4 border-t border-[#262B33]">
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6E7580] mb-1">
                        Masalah yang Diselesaikan
                      </p>
                      <p className="text-xs text-[#A1A7B0] leading-relaxed line-clamp-3">
                        {featuredProject.problem}
                      </p>
                    </div>

                    <div className="mt-4 sm:mt-5 flex flex-wrap gap-1.5">
                      {featuredProject.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-md text-[11px] font-mono text-[#CFD4DC] bg-[#0C0E10] border border-[#262B33]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="mt-5 sm:mt-6 pt-4 sm:pt-5 border-t border-[#262B33] flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveProject(featuredProject)}
                      className="min-h-[40px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-xs font-mono uppercase tracking-wider font-semibold bg-[#D97745] text-[#0C0E10] hover:bg-[#E58856] hover:-translate-y-0.5 hover:shadow-md hover:shadow-[#D97745]/25 active:translate-y-0 transition-all duration-200 cursor-pointer"
                    >
                      <FileCode2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Studi Kasus</span>
                    </button>

                    <div className="flex flex-wrap items-center gap-4">
                      {featuredProject.repoVisibility === 'private' ? (
                        <span className="inline-flex items-center gap-1.5 py-1.5 font-mono text-[11px] text-[#6E7580]">
                          <Lock className="w-3.5 h-3.5 text-[#67B7B2]" aria-hidden="true" />
                          <span>Private Repo</span>
                        </span>
                      ) : (
                        featuredProject.githubUrl && (
                          <a
                            href={featuredProject.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 py-1.5 text-xs font-medium text-[#A1A7B0] hover:text-[#F3F4F2] transition-colors duration-200"
                          >
                            <GithubIcon className="w-3.5 h-3.5" />
                            <span>GitHub</span>
                          </a>
                        )
                      )}
                      {featuredProject.liveUrl && (
                        <a
                          href={featuredProject.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 py-1.5 text-xs font-medium text-[#67B7B2] hover:text-[#F3F4F2] transition-colors duration-200"
                        >
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Live Demo</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        )}

        {/* Secondary Project Grid */}
        <motion.div
          layout={!prefersReducedMotion}
          className={`grid grid-cols-1 ${
            gridProjects.length === 1
              ? 'md:grid-cols-1 max-w-3xl'
              : gridProjects.length === 2
                ? 'md:grid-cols-2'
                : 'md:grid-cols-2 lg:grid-cols-3'
          } gap-5 sm:gap-6`}
        >
          {gridProjects.map((project, idx) => {
            const shots = project.screenshots || [];
            const currentShotIdx = getShotIdx(project.id);
            const activeShot = shots[currentShotIdx] || null;

            return (
              <Reveal key={project.id} delay={idx * 0.06} className="min-w-0">
                <article className="group h-full bg-[#191D23] border border-[#262B33] hover:border-[#373E4A] hover:-translate-y-1 hover:shadow-xl hover:shadow-black/30 rounded-xl overflow-hidden flex flex-col transition-all duration-300">
                  {/* Screenshot Preview (with smooth multi-role switcher) */}
                  <div className="bg-[#0C0E10] border-b border-[#262B33] p-2.5 sm:p-3">
                    {shots.length > 1 && (
                      <div className="mb-2.5 flex items-center justify-between gap-2 min-w-0">
                        <div
                          role="tablist"
                          aria-label={`Tampilan halaman ${project.name}`}
                          className="flex items-center gap-1 overflow-x-auto no-scrollbar max-w-full p-0.5 rounded-lg bg-[#13161A] border border-[#262B33]"
                        >
                          {shots.map((shot, sIdx) => {
                            const isCurrent = sIdx === currentShotIdx;
                            return (
                              <button
                                key={shot.label}
                                type="button"
                                role="tab"
                                aria-selected={isCurrent}
                                onClick={() => setShotIdx(project.id, sIdx)}
                                className={`min-h-[30px] px-2.5 py-0.5 rounded-md text-[10px] font-mono uppercase tracking-wider whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer ${
                                  isCurrent
                                    ? 'bg-[#D97745] text-[#0C0E10] font-semibold'
                                    : 'text-[#A1A7B0] hover:text-[#F3F4F2] hover:bg-[#191D23]/60'
                                }`}
                              >
                                {shot.label}
                              </button>
                            );
                          })}
                        </div>
                        <span className="font-mono text-[10px] text-[#6E7580] shrink-0">
                          {currentShotIdx + 1}/{shots.length}
                        </span>
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      aria-label={`Buka studi kasus untuk ${project.name}`}
                      className="block w-full relative overflow-hidden rounded-lg border border-[#262B33] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#67B7B2]"
                    >
                      <AnimatePresence mode="wait">
                        <motion.img
                          key={activeShot ? activeShot.src : project.screenshot}
                          src={activeShot ? activeShot.src : project.screenshot}
                          alt={
                            activeShot
                              ? `${project.name} — ${activeShot.label}`
                              : `Tangkapan layar aplikasi ${project.name}`
                          }
                          initial={prefersReducedMotion ? false : { opacity: 0.25 }}
                          animate={{ opacity: 1 }}
                          exit={prefersReducedMotion ? undefined : { opacity: 0.25 }}
                          transition={{ duration: 0.2, ease: 'easeOut' }}
                          className="w-full h-auto block transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                        />
                      </AnimatePresence>
                    </button>
                  </div>

                  {/* Card Body */}
                  <div className="p-4 sm:p-6 flex flex-col flex-1 justify-between min-w-0">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#67B7B2]">
                          {project.category}
                        </span>
                        <span className="font-mono text-[11px] text-[#6E7580]">
                          {project.year}
                        </span>
                      </div>

                      <h4 className="font-display text-lg font-semibold text-[#F3F4F2] leading-snug">
                        {project.name}
                      </h4>

                      <p className="mt-2.5 text-sm text-[#A1A7B0] leading-relaxed">
                        {project.shortDescription}
                      </p>

                      <div className="mt-4 pt-3.5 border-t border-[#262B33]">
                        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6E7580] mb-1">
                          Masalah yang Diselesaikan
                        </p>
                        <p className="text-xs text-[#A1A7B0] leading-relaxed line-clamp-2">
                          {project.problem}
                        </p>
                      </div>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 rounded-md text-[11px] font-mono text-[#CFD4DC] bg-[#0C0E10] border border-[#262B33]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Card Footer Actions */}
                    <div className="mt-5 sm:mt-6 pt-4 border-t border-[#262B33] flex flex-wrap items-center justify-between gap-y-2.5 gap-x-3">
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="group/btn inline-flex items-center gap-1.5 py-1.5 text-xs font-mono uppercase tracking-wider font-medium text-[#67B7B2] hover:text-[#F3F4F2] transition-colors duration-200 cursor-pointer"
                      >
                        <span>Studi Kasus</span>
                        <ArrowUpRight
                          className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </button>

                      <div className="flex items-center gap-3.5">
                        {project.repoVisibility === 'private' ? (
                          <span className="inline-flex items-center gap-1 py-1.5 font-mono text-[11px] text-[#6E7580]">
                            <Lock className="w-3 h-3 text-[#67B7B2]" aria-hidden="true" />
                            <span>Private</span>
                          </span>
                        ) : (
                          project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Repositori GitHub ${project.name}`}
                              className="inline-flex items-center gap-1 py-1.5 text-xs text-[#A1A7B0] hover:text-[#F3F4F2] transition-colors duration-200"
                            >
                              <GithubIcon className="w-3.5 h-3.5" />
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
                            className="inline-flex items-center gap-1 py-1.5 text-xs text-[#A1A7B0] hover:text-[#F3F4F2] transition-colors duration-200"
                          >
                            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Demo</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </motion.div>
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
