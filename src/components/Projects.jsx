import { useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  ExternalLink,
  Layers,
  LayoutGrid,
  Lock,
  RotateCcw,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react';
import { useRouter } from '../context/useRouter';
import { PROJECT_CATEGORIES, PROJECTS } from '../data/portfolioData';
import { AppWindowFrame } from './AppWindowFrame';
import { HairlineDraw, MaskLine, SpotlightCard, StickyStackCard } from './MotionPrimitives';
import { ProgressiveImage } from './ProgressiveImage';
import { GithubIcon } from './SocialIcons';

const TOTAL_SCREENSHOTS = PROJECTS.reduce(
  (sum, project) => sum + (project.screenshots?.length || 1),
  0
);

const UNIQUE_STACKS = Array.from(
  new Set(PROJECTS.flatMap((project) => project.stack))
);

const MAX_INLINE_SHOTS = 3;

export function Projects({ standalone = false }) {
  const { openProject } = useRouter();
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [selectedTech, setSelectedTech] = useState('Semua');
  const [stackFilterOpen, setStackFilterOpen] = useState(false);
  const [viewMode, setViewMode] = useState('deck');
  const [cardShotMap, setCardShotMap] = useState({});
  const prefersReducedMotion = useReducedMotion();
  const categoryTabRefs = useRef([]);

  const filteredProjects = useMemo(() => {
    return PROJECTS.filter((project) => {
      const matchCategory =
        selectedCategory === 'Semua' || project.category === selectedCategory;
      const matchTech =
        selectedTech === 'Semua' || project.stack.includes(selectedTech);
      return matchCategory && matchTech;
    });
  }, [selectedCategory, selectedTech]);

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

  const openModal = (project, initialShot = 0) => {
    openProject(project, initialShot);
  };

  const setCardShot = (projectId, idx) => {
    setCardShotMap((prev) => ({ ...prev, [projectId]: idx }));
  };

  const resetFilters = () => {
    setSelectedCategory('Semua');
    setSelectedTech('Semua');
  };

  const Heading = standalone ? 'h1' : 'h2';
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
        {/* Monumental Editorial Page Opener */}
        <div className="mb-8 sm:mb-10">
          <div className="flex items-center gap-2.5 mb-3">
            <span className="font-mono text-xs text-[var(--accent-text)] font-semibold">01</span>
            <span className="h-px w-6 bg-[var(--accent-primary)]" aria-hidden="true" />
            <span className="text-xs font-medium text-[var(--ink-secondary)]">
              Karya & Proyek
            </span>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
            <Heading
              id="projects-heading"
              className="font-display text-[clamp(2.1rem,4.8vw,3.75rem)] font-extrabold text-[var(--ink-primary)] tracking-[-0.035em] leading-[1.03]"
            >
              <MaskLine onMount={standalone}>
                Proyek yang Pernah{' '}
                <span
                  style={{ fontFamily: 'var(--font-serif)' }}
                  className="italic font-normal text-[var(--accent-text)] tracking-normal"
                >
                  Dibangun
                </span>
              </MaskLine>
            </Heading>
            <p className="text-[var(--ink-secondary)] text-sm sm:text-[0.95rem] max-w-lg leading-relaxed">
              Empat aplikasi web untuk kebutuhan sekolah, organisasi, dan kelas. Filter kategori atau teknologi, ganti layar langsung, lalu klik untuk melihat detail lengkapnya.
            </p>
          </div>
        </div>

        {/* Category Tabs + Interactive Stack Filter Strip */}
        <div className="mb-9 space-y-4">
          <HairlineDraw onMount={standalone} className="mb-5" />
          <div className="flex flex-wrap items-center justify-between gap-3">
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
            <div className="flex flex-wrap items-center gap-2">
              <div
                role="group"
                aria-label="Pilih mode tampilan daftar proyek"
                className="inline-flex items-center p-0.5 rounded-lg bg-[var(--surface-card)] border border-[var(--border-subtle)]"
              >
                <button
                  type="button"
                  onClick={() => setViewMode('deck')}
                  aria-pressed={viewMode === 'deck'}
                  aria-label="Tampilan tumpuk (Deck)"
                  className={`min-h-[44px] inline-flex items-center gap-1.5 px-3 rounded-md text-xs font-medium transition-colors ${
                    viewMode === 'deck'
                      ? 'bg-[var(--surface-invert)] text-[var(--ink-on-invert)] font-semibold'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Deck</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  aria-pressed={viewMode === 'grid'}
                  aria-label="Tampilan galeri (Grid)"
                  className={`min-h-[44px] inline-flex items-center gap-1.5 px-3 rounded-md text-xs font-medium transition-colors ${
                    viewMode === 'grid'
                      ? 'bg-[var(--surface-invert)] text-[var(--ink-on-invert)] font-semibold'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Grid</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => setStackFilterOpen((prev) => !prev)}
                aria-expanded={stackFilterOpen}
                aria-controls="projects-stack-filter"
                className={`min-h-[44px] inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium border transition-colors duration-150 active:scale-[0.98] ${
                  stackFilterOpen || selectedTech !== 'Semua'
                    ? 'bg-[var(--surface-invert)] text-[var(--ink-on-invert)] border-[var(--surface-invert)] font-semibold'
                    : 'bg-[var(--surface-card)] text-[var(--ink-secondary)] border-[var(--border-subtle)] hover:text-[var(--ink-primary)] hover:border-[var(--border-strong)]'
                }`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>
                  {selectedTech === 'Semua' ? 'Filter Stack' : `Stack: ${selectedTech}`}
                </span>
              </button>

              {(selectedCategory !== 'Semua' || selectedTech !== 'Semua') && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-3 py-1.5 rounded-lg text-xs font-medium text-[var(--accent-text)] hover:underline"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              )}

              <p className="font-mono text-xs text-[var(--ink-muted)] sm:ml-1">
                {filteredProjects.length}/{PROJECTS.length} proyek · {TOTAL_SCREENSHOTS} layar
              </p>
            </div>
          </div>

          {/* Collapsible Technology Filter Chips */}
          <AnimatePresence initial={false}>
            {stackFilterOpen && (
              <motion.div
                id="projects-stack-filter"
                role="group"
                aria-label="Filter proyek berdasarkan teknologi"
                initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, height: 0 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <div className="pt-1 flex flex-wrap items-center gap-1.5">
                  <span className="font-mono text-xs text-[var(--ink-muted)] mr-1">
                    Teknologi:
                  </span>
                  <button
                    type="button"
                    aria-pressed={selectedTech === 'Semua'}
                    onClick={() => setSelectedTech('Semua')}
                    className={`min-h-[44px] px-3 py-1.5 rounded-lg font-mono text-xs border transition-colors duration-150 active:scale-[0.98] ${
                      selectedTech === 'Semua'
                        ? 'bg-[var(--surface-invert)] text-[var(--ink-on-invert)] border-[var(--surface-invert)] font-semibold'
                        : 'bg-[var(--surface-card)] text-[var(--ink-secondary)] border-[var(--border-subtle)] hover:text-[var(--ink-primary)] hover:border-[var(--border-strong)]'
                    }`}
                  >
                    Semua Stack
                  </button>
                  {UNIQUE_STACKS.map((tech) => {
                    const isSelected = selectedTech === tech;
                    return (
                      <button
                        key={tech}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => setSelectedTech(isSelected ? 'Semua' : tech)}
                        className={`min-h-[44px] px-3 py-1.5 rounded-lg font-mono text-xs border transition-colors duration-150 active:scale-[0.98] ${
                          isSelected
                            ? 'bg-[var(--surface-invert)] text-[var(--ink-on-invert)] border-[var(--surface-invert)] font-semibold'
                            : 'bg-[var(--surface-card)] text-[var(--ink-secondary)] border-[var(--border-subtle)] hover:text-[var(--ink-primary)] hover:border-[var(--border-strong)]'
                        }`}
                      >
                        {tech}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <HairlineDraw onMount={standalone} delay={0.12} className="mt-5" />
        </div>

        {/* Alternating Asymmetric Editorial Dossiers */}
        <div
          id="projects-grid-panel"
          role="tabpanel"
          aria-labelledby={`project-filter-tab-${Math.max(
            0,
            PROJECT_CATEGORIES.indexOf(selectedCategory)
          )}`}
        >
          {filteredProjects.length === 0 ? (
            <div className="p-8 rounded-2xl bg-[var(--surface-card)] border border-[var(--border-subtle)] text-center space-y-3">
              <p className="font-display text-lg font-bold text-[var(--ink-primary)]">
                Tidak ada proyek yang cocok dengan kombinasi filter
              </p>
              <p className="text-sm text-[var(--ink-secondary)]">
                Kategori &ldquo;{selectedCategory}&rdquo; dengan stack &ldquo;{selectedTech}&rdquo; belum memiliki proyek.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="min-h-[44px] inline-flex items-center justify-center px-5 py-2.5 rounded-lg text-sm font-semibold bg-[var(--accent-primary)] text-[var(--accent-on-primary)] hover:bg-[var(--accent-primary-hover)] active:scale-[0.98] transition-all duration-150"
              >
                Tampilkan Semua Proyek
              </button>
            </div>
          ) : (
            <AnimatePresence mode="wait">
              {viewMode === 'grid' ? (
                <motion.div
                  key={`grid-${selectedCategory}-${selectedTech}`}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.2, ease: 'easeOut' }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-6"
                >
                  {filteredProjects.map((project) => {
                    const shots = project.screenshots?.length
                      ? project.screenshots
                      : [{ label: 'Preview', src: project.screenshot }];
                    const indexNumber = String(
                      PROJECTS.findIndex((p) => p.id === project.id) + 1
                    ).padStart(2, '0');

                    return (
                      <SpotlightCard
                        key={`grid-card-${project.id}`}
                        as="article"
                        tilt
                        className="group bg-[var(--surface-card)] border border-[var(--border-subtle)] hover:border-[var(--accent-primary)] editorial-card rounded-2xl overflow-hidden flex flex-col justify-between transition-colors duration-200"
                      >
                        <div>
                          <button
                            type="button"
                            onClick={() => openModal(project, 0)}
                            data-cursor="Buka Studi Kasus ↗"
                            aria-label={`Buka studi kasus ${project.name}`}
                            className={`relative block w-full text-left overflow-hidden bg-[var(--surface-ground)] border-b border-[var(--border-subtle)] ${project.aspectClass}`}
                          >
                            <ProgressiveImage
                              src={project.screenshot}
                              alt={`Pratinjau ${project.name}`}
                              width={project.imageWidth}
                              height={project.imageHeight}
                              loading="lazy"
                              className="w-full h-full object-cover block transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                            />
                            <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md font-mono text-[11px] font-semibold bg-[var(--surface-elevated)] text-[var(--accent-text)] border border-[var(--border-strong)]">
                              {indexNumber} · {shots.length} layar
                            </span>
                          </button>

                          <div className="p-5 sm:p-6">
                            <div className="flex items-center justify-between gap-2 text-xs font-mono text-[var(--ink-muted)] mb-2">
                              <span>{project.category}</span>
                              <span>{project.year}</span>
                            </div>
                            <CardHeading className="font-display text-xl font-bold text-[var(--ink-primary)] tracking-tight leading-snug">
                              {project.name}
                            </CardHeading>
                            <p className="mt-2 text-sm text-[var(--ink-secondary)] leading-relaxed line-clamp-2">
                              {project.summary}
                            </p>
                            <div className="mt-4 flex flex-wrap gap-1.5">
                              {project.stack.slice(0, 4).map((tech) => (
                                <span
                                  key={tech}
                                  className="px-2.5 py-0.5 rounded-md font-mono text-[11px] bg-[var(--surface-band)] text-[var(--ink-tag)] border border-[var(--border-subtle)]"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="px-5 sm:px-6 pb-5 pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between gap-3">
                          <span className="font-mono text-xs text-[var(--ink-muted)]">
                            {project.accessMatrix?.length || 1} peran · {project.schemaEntities?.length || 0} tabel
                          </span>
                          <button
                            type="button"
                            onClick={() => openModal(project, 0)}
                            className="group/btn min-h-[44px] inline-flex items-center gap-1.5 px-3.5 rounded-lg text-xs font-semibold bg-[var(--accent-primary)] text-[var(--accent-on-primary)] hover:bg-[var(--accent-primary-hover)] active:scale-95 transition-all"
                          >
                            <span>Studi Kasus</span>
                            <ArrowUpRight
                              className="w-3.5 h-3.5 transition-transform duration-150 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                              aria-hidden="true"
                            />
                          </button>
                        </div>
                      </SpotlightCard>
                    );
                  })}
                </motion.div>
              ) : (
              <motion.div
                key={`deck-${selectedCategory}-${selectedTech}`}
                initial={prefersReducedMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0 }}
                transition={{ duration: 0.18, ease: 'easeOut' }}
                className="space-y-8 lg:space-y-10"
              >
                {filteredProjects.map((project, idx) => {
                  const shots = project.screenshots?.length
                    ? project.screenshots
                    : [{ label: 'Preview', src: project.screenshot, caption: '' }];
                  const activeShotIdx = cardShotMap[project.id] || 0;
                  const activeShot = shots[activeShotIdx] || shots[0];
                  const visibleInlineShots = shots.slice(0, MAX_INLINE_SHOTS);
                  const remainingCount = Math.max(0, shots.length - MAX_INLINE_SHOTS);
                  const indexNumber = String(
                    PROJECTS.findIndex((p) => p.id === project.id) + 1
                  ).padStart(2, '0');
                  const isFlagship = project.featured && selectedCategory === 'Semua' && selectedTech === 'Semua';
                  const flipOnDesktop = !isFlagship && idx % 2 === 0;
                  const canStack = filteredProjects.length > 1;

                  return (
                    <StickyStackCard
                      key={project.id}
                      index={idx}
                      total={filteredProjects.length}
                      enabled={canStack}
                      className="min-w-0"
                    >
                      <SpotlightCard
                        as="article"
                        tilt
                        className={`group relative bg-[var(--surface-card)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] ${
                          canStack ? 'stack-deck-card' : 'editorial-card'
                        } rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 transition-colors duration-200`}
                      >
                        {/* Subtle Editorial Serif Numeral Watermark */}
                        <span
                          aria-hidden="true"
                          style={{ fontFamily: 'var(--font-serif)' }}
                          className={`pointer-events-none select-none hidden xl:block absolute -bottom-8 ${
                            flipOnDesktop ? 'left-6' : 'right-6'
                          } text-[8.5rem] italic leading-none text-[var(--border-subtle)] opacity-45`}
                        >
                          {indexNumber}
                        </span>
                        {/* Interactive App Window Media Column */}
                        <div
                          className={`lg:col-span-7 ${
                            flipOnDesktop
                              ? 'lg:order-2 lg:border-l border-b lg:border-b-0'
                              : 'lg:order-1 lg:border-r border-b lg:border-b-0'
                          } bg-[var(--surface-band)] p-3.5 sm:p-5 border-[var(--border-subtle)] flex flex-col justify-between gap-3`}
                        >
                          <div data-cursor="Buka Studi Kasus ↗">
                            <AppWindowFrame
                              indexLabel={indexNumber}
                              title={project.name}
                              viewLabel={activeShot.label}
                              shotPosition={`0${activeShotIdx + 1} / 0${shots.length}`}
                              onInspect={() => openModal(project, activeShotIdx)}
                              inspectLabel={`Inspeksi ${activeShot.label}`}
                          >
                            <button
                              type="button"
                              onClick={() => openModal(project, activeShotIdx)}
                              aria-label={`Buka studi kasus ${project.name} pada tampilan ${activeShot.label}`}
                              className={`block w-full text-left ${project.aspectClass}`}
                            >
                              <AnimatePresence mode="wait">
                                <motion.div
                                  key={activeShot.src}
                                  initial={prefersReducedMotion ? false : { opacity: 0.35, scale: 1.01 }}
                                  animate={{ opacity: 1, scale: 1 }}
                                  exit={prefersReducedMotion ? undefined : { opacity: 0.35 }}
                                  transition={{ duration: 0.16, ease: 'easeOut' }}
                                  className="w-full h-full"
                                >
                                  <ProgressiveImage
                                    src={activeShot.src}
                                    alt={`Tangkapan layar aplikasi ${project.name} - ${activeShot.label}`}
                                    width={project.imageWidth}
                                    height={project.imageHeight}
                                    loading={idx === 0 ? 'eager' : 'lazy'}
                                    className="w-full h-full object-cover block transition-transform duration-300 ease-out group-hover:scale-[1.015]"
                                  />
                                </motion.div>
                              </AnimatePresence>
                            </button>
                          </AppWindowFrame>
                          </div>

                          {/* Inline Quick Screen Switcher */}
                          {shots.length > 1 && (
                            <div
                              role="group"
                              aria-label={`Ganti pratinjau layar ${project.name}`}
                              className="flex flex-wrap items-center gap-1.5"
                            >
                              {visibleInlineShots.map((shot, sIdx) => {
                                const isCurrent = sIdx === activeShotIdx;
                                return (
                                  <button
                                    key={shot.label}
                                    type="button"
                                    aria-pressed={isCurrent}
                                    onClick={() => setCardShot(project.id, sIdx)}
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
                              {remainingCount > 0 && (
                                <button
                                  type="button"
                                  onClick={() => openModal(project, MAX_INLINE_SHOTS)}
                                  aria-label={`Lihat ${remainingCount} tampilan lainnya untuk ${project.name}`}
                                  className="min-h-[44px] px-3 py-1.5 rounded-lg text-xs font-mono text-[var(--accent-text)] bg-[var(--surface-card)] border border-[var(--border-subtle)] hover:border-[var(--accent-primary)] active:scale-[0.98] transition-colors duration-150"
                                >
                                  +{remainingCount} layar
                                </button>
                              )}
                            </div>
                          )}
                        </div>

                        {/* Dossier Content Column - Clear Scannable Hierarchy */}
                        <div
                          className={`relative z-10 lg:col-span-5 ${
                            flipOnDesktop ? 'lg:order-1' : 'lg:order-2'
                          } p-5 sm:p-6 lg:p-7 flex flex-col justify-between min-w-0`}
                        >
                          <div className="space-y-3.5">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="flex items-center gap-2 text-xs font-medium min-w-0">
                                <span className="font-mono text-[var(--accent-text)] font-semibold shrink-0">
                                  {indexNumber}
                                </span>
                                <span className="text-[var(--border-strong)] shrink-0" aria-hidden="true">/</span>
                                <span className="text-[var(--ink-secondary)] truncate">
                                  {isFlagship ? 'Proyek Utama · ' : ''}
                                  {project.category}
                                </span>
                              </div>
                              <span className="font-mono text-xs text-[var(--ink-muted)] shrink-0">
                                {shots.length} layar · {project.year}
                              </span>
                            </div>

                            <div>
                              <CardHeading className="font-display text-xl sm:text-2xl font-bold text-[var(--ink-primary)] leading-snug">
                                {project.name}
                              </CardHeading>

                              <p className="mt-2 text-sm text-[var(--ink-secondary)] leading-relaxed line-clamp-3">
                                {project.shortDescription}
                              </p>
                            </div>

                            {project.accessMatrix && project.accessMatrix.length > 0 && (
                              <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center gap-2 text-xs">
                                <ShieldCheck
                                  className="w-3.5 h-3.5 text-[var(--accent-text)] shrink-0"
                                  aria-hidden="true"
                                />
                                <p className="text-[var(--ink-primary)] font-medium truncate">
                                  {project.accessMatrix.map((entry) => entry.role).join(' · ')}
                                </p>
                              </div>
                            )}

                            {/* Interactive Clickable Stack Filter Tags */}
                            <div className="flex flex-wrap gap-1.5">
                              {project.stack.map((tech) => {
                                const isActiveTag = selectedTech === tech;
                                return (
                                  <button
                                    key={tech}
                                    type="button"
                                    onClick={() =>
                                      setSelectedTech(isActiveTag ? 'Semua' : tech)
                                    }
                                    aria-label={`Filter proyek dengan teknologi ${tech}`}
                                    aria-pressed={isActiveTag}
                                    className={`min-h-[44px] px-3 py-1.5 rounded-md text-xs font-mono border transition-colors duration-150 ${
                                      isActiveTag
                                        ? 'bg-[var(--accent-primary)] text-[var(--accent-on-primary)] border-[var(--accent-primary)] font-semibold'
                                        : 'text-[var(--ink-tag)] bg-[var(--surface-band)] border-[var(--border-subtle)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]'
                                    }`}
                                  >
                                    {tech}
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          {/* Footer Actions */}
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
                    </StickyStackCard>
                  );
                })}
              </motion.div>
              )}
            </AnimatePresence>
          )}
        </div>
      </div>
    </section>
  );
}
