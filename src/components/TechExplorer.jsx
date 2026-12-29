import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Layers,
  Workflow,
  X,
} from 'lucide-react';
import { useSmoothScroll } from '../context/useSmoothScroll';
import { useTheme } from '../context/useTheme';
import { PROCESS_STEPS, PROJECTS, TECH_STACK } from '../data/portfolioData';
import { GsapStaggerGroup } from './GsapEffects';
import { ProgressiveImage } from './ProgressiveImage';
import { TechIcon } from './TechIcons';

const ALL_TOOLS = TECH_STACK.flatMap((group) =>
  group.items.map((item) => ({
    ...item,
    category: group.category,
    categoryId: group.id,
    categoryCode: group.code,
  }))
);

const FOCUSABLE_SELECTOR =
  'a[href], button:not(:disabled), textarea:not(:disabled), input:not(:disabled), select:not(:disabled), [tabindex]:not([tabindex="-1"])';

function getProjectsForTool(toolName) {
  return PROJECTS.filter((project) =>
    project.stack.some((entry) => entry.toLowerCase() === toolName.toLowerCase())
  );
}

function getStagesForTool(toolName) {
  return PROCESS_STEPS.filter((step) =>
    step.tools.some((entry) => entry.toLowerCase() === toolName.toLowerCase())
  );
}

function InspectorBody({
  activeTool,
  matchedProjects,
  matchedStages,
  onSelectProject,
  theme,
}) {
  return (
    <div className="space-y-5">
      {/* Selected Tool Identity (Always preserves authentic original brand logo colors) */}
      <div className="flex items-center gap-3.5">
        <div className="w-12 h-12 rounded-xl bg-[var(--surface-band)] border border-[var(--border-subtle)] flex items-center justify-center shrink-0">
          <TechIcon name={activeTool.icon} colored theme={theme} className="w-6 h-6" />
        </div>
        <div className="min-w-0">
          <h3 className="font-display text-xl font-bold text-[var(--ink-primary)] leading-tight">
            {activeTool.name}
          </h3>
          <p className="mt-0.5 text-sm text-[var(--ink-secondary)]">
            {activeTool.role}
          </p>
        </div>
      </div>

      {/* Real Projects Using This Tool */}
      <div className="pt-4 border-t border-[var(--border-subtle)]">
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--ink-primary)]">
            <Layers className="w-3.5 h-3.5 text-[var(--accent-text)]" aria-hidden="true" />
            <span>Dipakai di Proyek</span>
          </span>
          <span className="font-mono text-xs text-[var(--ink-muted)]">
            {matchedProjects.length} proyek
          </span>
        </div>

        {matchedProjects.length > 0 ? (
          <div className="divide-y divide-[var(--border-subtle)]">
            {matchedProjects.map((project) => (
              <button
                key={project.id}
                type="button"
                data-cursor="Buka Studi Kasus ↗"
                onClick={() => onSelectProject?.(project)}
                className="group w-full text-left py-3 first:pt-1 last:pb-0 transition-colors duration-150 flex items-center gap-3.5"
              >
                <div className="w-16 shrink-0 overflow-hidden rounded-md bg-[var(--surface-band)] aspect-[1024/486]">
                  <ProgressiveImage
                    src={project.screenshot}
                    alt={`Pratinjau ${project.name}`}
                    width={project.imageWidth}
                    height={project.imageHeight}
                    loading="lazy"
                    className="w-full h-full object-cover block transition-transform duration-200 group-hover:scale-105"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-[var(--ink-primary)] group-hover:text-[var(--accent-text)] transition-colors truncate">
                    {project.name}
                  </p>
                  <p className="text-xs text-[var(--ink-muted)] truncate">
                    {project.type} · {project.year}
                  </p>
                </div>
                <ArrowUpRight
                  className="w-4 h-4 text-[var(--ink-muted)] group-hover:text-[var(--accent-text)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                  aria-hidden="true"
                />
              </button>
            ))}
          </div>
        ) : (
          <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
            Perangkat ini dipakai pada portofolio web ini atau sebagai perangkat harian dalam alur pengembangan dan perancangan proyek.
          </p>
        )}
      </div>

      {/* Real Workflow Stages Using This Tool */}
      {matchedStages.length > 0 && (
        <div className="pt-4 border-t border-[var(--border-subtle)]">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--ink-primary)] mb-2.5">
            <Workflow className="w-3.5 h-3.5 text-[var(--accent-text)]" aria-hidden="true" />
            <span>Peran di Alur Kerja</span>
          </div>
          <div className="divide-y divide-[var(--border-subtle)]">
            {matchedStages.map((stage) => (
              <div
                key={stage.step}
                className="py-2.5 first:pt-0 last:pb-0"
              >
                <div className="flex items-center gap-2 text-xs font-semibold text-[var(--ink-primary)]">
                  <span className="font-mono text-[var(--accent-text)]">
                    {stage.step}
                  </span>
                  <span>{stage.title}</span>
                </div>
                <p className="mt-1 text-xs text-[var(--ink-secondary)] leading-relaxed">
                  {stage.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * Interactive Stack-to-Project Cross-Explorer.
 * Desktop (lg+): 2-column matrix + sticky live inspector.
 * Mobile & Tablet (< lg): quick summary bar + slide-up bottom sheet on tool tap so proof is immediately visible.
 */
export function TechExplorer({ onOpenProject, defaultTool = 'PHP', selectedToolRequest }) {
  const prefersReducedMotion = useReducedMotion();
  const { stop, start } = useSmoothScroll();
  const { theme } = useTheme();
  const [selectedName, setSelectedName] = useState(
    selectedToolRequest?.name || defaultTool
  );
  const [syncedSeq, setSyncedSeq] = useState(selectedToolRequest?.seq || 0);
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);
  const sheetRef = useRef(null);
  const sheetCloseRef = useRef(null);

  if (selectedToolRequest && selectedToolRequest.seq !== syncedSeq) {
    setSyncedSeq(selectedToolRequest.seq);
    setSelectedName(selectedToolRequest.name);
    setCategoryFilter('all');
  }

  const visibleGroups = useMemo(() => {
    if (categoryFilter === 'all') return TECH_STACK;
    return TECH_STACK.filter((group) => group.id === categoryFilter);
  }, [categoryFilter]);

  const visibleTools = useMemo(
    () =>
      visibleGroups.flatMap((group) =>
        group.items.map((item) => ({
          ...item,
          category: group.category,
          categoryId: group.id,
          categoryCode: group.code,
        }))
      ),
    [visibleGroups]
  );

  const activeTool = useMemo(
    () => ALL_TOOLS.find((tool) => tool.name === selectedName) || ALL_TOOLS[0],
    [selectedName]
  );

  const activeVisibleIdx = useMemo(() => {
    const idx = visibleTools.findIndex((tool) => tool.name === activeTool.name);
    return idx >= 0 ? idx : 0;
  }, [visibleTools, activeTool.name]);

  const matchedProjects = useMemo(
    () => getProjectsForTool(activeTool.name),
    [activeTool.name]
  );

  const matchedStages = useMemo(
    () => getStagesForTool(activeTool.name),
    [activeTool.name]
  );

  // Close mobile sheet automatically if viewport expands to desktop (lg+)
  useEffect(() => {
    if (!mobileSheetOpen) return;
    const mq = window.matchMedia('(min-width: 1024px)');
    const handleMediaChange = (e) => {
      if (e.matches) setMobileSheetOpen(false);
    };
    mq.addEventListener('change', handleMediaChange);
    return () => mq.removeEventListener('change', handleMediaChange);
  }, [mobileSheetOpen]);

  // Body scroll lock, Lenis pause, focus management & Escape/Tab trap for Mobile Inspector Sheet
  useEffect(() => {
    if (!mobileSheetOpen) return;

    const previouslyFocused = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    stop();

    const focusTimer = window.requestAnimationFrame(() => {
      sheetCloseRef.current?.focus();
    });

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setMobileSheetOpen(false);
        return;
      }

      if (e.key === 'Tab' && sheetRef.current) {
        const focusable = Array.from(
          sheetRef.current.querySelectorAll(FOCUSABLE_SELECTOR)
        ).filter((el) => el.offsetParent !== null);
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey) {
          if (
            document.activeElement === first ||
            !sheetRef.current.contains(document.activeElement)
          ) {
            e.preventDefault();
            last.focus();
          }
        } else if (
          document.activeElement === last ||
          !sheetRef.current.contains(document.activeElement)
        ) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.cancelAnimationFrame(focusTimer);
      document.body.style.overflow = prevOverflow;
      start();
      window.removeEventListener('keydown', handleKeyDown);
      if (previouslyFocused && typeof previouslyFocused.focus === 'function') {
        previouslyFocused.focus();
      }
    };
  }, [mobileSheetOpen, stop, start]);

  const handleSelectCategory = (id) => {
    setCategoryFilter(id);
    if (id !== 'all') {
      const targetGroup = TECH_STACK.find((g) => g.id === id);
      if (targetGroup && !targetGroup.items.some((item) => item.name === selectedName)) {
        setSelectedName(targetGroup.items[0].name);
      }
    }
  };

  const handleSelectTool = (toolName) => {
    setSelectedName(toolName);
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(max-width: 1023px)').matches
    ) {
      setMobileSheetOpen(true);
    }
  };

  const handleCycleTool = (direction) => {
    if (visibleTools.length <= 1) return;
    const nextIdx =
      (activeVisibleIdx + direction + visibleTools.length) % visibleTools.length;
    setSelectedName(visibleTools[nextIdx].name);
  };

  const handleProjectFromSheet = (project) => {
    setMobileSheetOpen(false);
    onOpenProject?.(project);
  };

  const proofSummaryLabel =
    matchedProjects.length > 0
      ? `${matchedProjects.length} proyek · ${matchedStages.length} tahap`
      : `${matchedStages.length} tahap alur kerja`;

  return (
    <div className="space-y-6">
      {/* Category Filter Strip (Single horizontal scroll row on mobile, open underline tabs) */}
      <div
        role="group"
        aria-label="Filter kategori teknologi"
        className="flex flex-nowrap overflow-x-auto no-scrollbar sm:flex-wrap items-center gap-x-5 gap-y-1 border-b border-[var(--border-subtle)]"
      >
        <button
          type="button"
          aria-pressed={categoryFilter === 'all'}
          onClick={() => handleSelectCategory('all')}
          className={`relative min-h-[44px] py-2 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
            categoryFilter === 'all'
              ? 'text-[var(--ink-primary)] font-semibold'
              : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
          }`}
        >
          Semua{' '}
          <span className="font-mono text-xs text-[var(--ink-muted)]">
            ({ALL_TOOLS.length})
          </span>
          {categoryFilter === 'all' && (
            <motion.span
              layoutId="tech-cat-underline"
              transition={{ type: 'spring', stiffness: 420, damping: 34 }}
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-[2px] bg-[var(--accent-primary)] rounded-full"
            />
          )}
        </button>
        {TECH_STACK.map((group) => {
          const isSelected = categoryFilter === group.id;
          return (
            <button
              key={group.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => handleSelectCategory(group.id)}
              className={`relative min-h-[44px] py-2 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                isSelected
                  ? 'text-[var(--ink-primary)] font-semibold'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
              }`}
            >
              {group.category}{' '}
              <span className="font-mono text-xs text-[var(--ink-muted)]">
                ({group.items.length})
              </span>
              {isSelected && (
                <motion.span
                  layoutId="tech-cat-underline"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[2px] bg-[var(--accent-primary)] rounded-full"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Mobile & Tablet (< lg) Slim Open Editorial Inspector Bar (Zero heavy box) */}
      <div className="lg:hidden">
        <button
          type="button"
          onClick={() => setMobileSheetOpen(true)}
          aria-label={`Buka detail penerapan ${activeTool.name} (${proofSummaryLabel})`}
          className="w-full min-h-[52px] py-2.5 border-b border-[var(--border-subtle)] active:opacity-80 transition-opacity flex items-center justify-between gap-3 text-left"
        >
          <div className="flex items-center gap-3 min-w-0">
            <TechIcon
              name={activeTool.icon}
              colored
              theme={theme}
              className="w-5 h-5 shrink-0"
            />
            <div className="min-w-0">
              <p className="font-display text-sm font-bold text-[var(--ink-primary)] leading-tight truncate">
                {activeTool.name}{' '}
                <span className="font-mono text-xs font-normal text-[var(--ink-muted)]">
                  · {proofSummaryLabel}
                </span>
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[var(--accent-text)] shrink-0">
            <span>Detail</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </span>
        </button>
      </div>

      {/* 2-Column Scannable 1-Screen Workbench */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left (7 cols): Clean Compact Tool Chip Groups */}
        <div className="lg:col-span-7 space-y-5 min-w-0">
          {visibleGroups.map((group) => (
            <div key={group.id} className="space-y-2.5">
              <div className="flex items-baseline justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[11px] text-[var(--accent-text)] font-semibold">
                    {group.code}
                  </span>
                  <h3 className="font-display text-sm font-bold text-[var(--ink-primary)]">
                    {group.category}
                  </h3>
                </div>
                <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                  {group.items.length} tools
                </span>
              </div>

              <GsapStaggerGroup
                y={14}
                stagger={0.04}
                ease="back.out(1.2)"
                className="flex flex-wrap gap-2"
              >
                {group.items.map((tech) => {
                  const isActive = activeTool.name === tech.name;
                  const projectCount = getProjectsForTool(tech.name).length;

                  return (
                    <button
                      key={tech.name}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => handleSelectTool(tech.name)}
                      className={`group relative isolate inline-flex items-center gap-2.5 min-h-[44px] px-3 py-1.5 rounded-full transition-colors duration-150 active:scale-[0.98] ${
                        isActive
                          ? 'text-[var(--ink-primary)] font-semibold'
                          : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-band)]/70'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="tech-active-pill"
                          transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                          aria-hidden="true"
                          className="absolute inset-0 z-0 rounded-full bg-[var(--surface-band)] ring-1 ring-[var(--accent-primary)]"
                        />
                      )}
                      <TechIcon
                        name={tech.icon}
                        colored
                        theme={theme}
                        className="relative z-10 w-4 h-4 shrink-0 transition-transform duration-150 group-hover:scale-110"
                      />
                      <span className="relative z-10 text-sm leading-none whitespace-nowrap">
                        {tech.name}
                      </span>
                      {projectCount > 0 && (
                        <span
                          className={`relative z-10 font-mono text-[11px] leading-none ${
                            isActive
                              ? 'text-[var(--accent-text)] font-semibold'
                              : 'text-[var(--ink-muted)]'
                          }`}
                        >
                          {projectCount}
                        </span>
                      )}
                    </button>
                  );
                })}
              </GsapStaggerGroup>
            </div>
          ))}
        </div>

        {/* Right (5 cols, Desktop lg+): Open Editorial Vertical Sticky Inspector (Hairline divider, zero outer box) */}
        <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-28 lg:border-l lg:border-[var(--border-subtle)] lg:pl-8 min-w-0">
          <div className="pb-4 mb-5 border-b border-[var(--border-subtle)] flex items-center justify-between gap-2">
            <span className="font-mono text-xs text-[var(--accent-text)] font-semibold">
              Detail Teknologi
            </span>
            <span className="font-mono text-xs text-[var(--ink-muted)]">
              {activeTool.categoryCode} · {activeTool.category}
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTool.name}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: 'easeOut' }}
            >
              <InspectorBody
                activeTool={activeTool}
                matchedProjects={matchedProjects}
                matchedStages={matchedStages}
                onSelectProject={onOpenProject}
                theme={theme}
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Mobile & Tablet (< lg) Slide-Up Inspector Sheet (Solid Surface, Zero Extra Blur, R-10/R-32) */}
      <AnimatePresence>
        {mobileSheetOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Inspeksi teknologi ${activeTool.name}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => setMobileSheetOpen(false)}
            className="lg:hidden fixed inset-0 z-[55] flex items-end justify-center bg-[var(--surface-scrim)]"
          >
            <motion.div
              ref={sheetRef}
              data-lenis-prevent
              initial={prefersReducedMotion ? false : { y: '100%' }}
              animate={{ y: 0 }}
              exit={prefersReducedMotion ? undefined : { y: '100%' }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              style={{ boxShadow: 'var(--dialog-shadow)' }}
              className="w-full max-w-2xl max-h-[84dvh] flex flex-col rounded-t-2xl bg-[var(--surface-elevated)] border-t border-x border-[var(--border-strong)] overflow-hidden"
            >
              {/* Sheet Grab Bar & Header */}
              <div className="px-4 pt-2.5 pb-3 bg-[var(--surface-band)] border-b border-[var(--border-subtle)] shrink-0">
                <span
                  aria-hidden="true"
                  className="block w-10 h-1 rounded-full bg-[var(--border-strong)] mx-auto mb-2.5"
                />
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <span className="font-mono text-xs text-[var(--accent-text)] font-semibold">
                      Detail Teknologi
                    </span>
                    <span className="ml-2 font-mono text-xs text-[var(--ink-muted)]">
                      {activeTool.categoryCode} · {activeTool.category}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    {visibleTools.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={() => handleCycleTool(-1)}
                          aria-label="Teknologi sebelumnya"
                          className="w-11 h-11 rounded-lg bg-[var(--surface-card)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] active:scale-95 flex items-center justify-center transition-all duration-150"
                        >
                          <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleCycleTool(1)}
                          aria-label="Teknologi berikutnya"
                          className="w-11 h-11 rounded-lg bg-[var(--surface-card)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] active:scale-95 flex items-center justify-center transition-all duration-150"
                        >
                          <ChevronRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </>
                    )}
                    <button
                      ref={sheetCloseRef}
                      type="button"
                      onClick={() => setMobileSheetOpen(false)}
                      aria-label="Tutup inspeksi teknologi"
                      className="w-11 h-11 rounded-lg bg-[var(--surface-card)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] active:scale-95 flex items-center justify-center transition-all duration-150"
                    >
                      <X className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Scrollable Sheet Content */}
              <div className="overflow-y-auto p-5 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTool.name}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.16, ease: 'easeOut' }}
                  >
                    <InspectorBody
                      activeTool={activeTool}
                      matchedProjects={matchedProjects}
                      matchedStages={matchedStages}
                      onSelectProject={handleProjectFromSheet}
                      theme={theme}
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
