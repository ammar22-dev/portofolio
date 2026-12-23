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
import { PROCESS_STEPS, PROJECTS, TECH_STACK } from '../data/portfolioData';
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
}) {
  return (
    <div className="space-y-5">
      {/* Selected Tool Identity */}
      <div className="flex items-center gap-3.5">
        <div className="w-12 h-12 rounded-xl bg-[var(--accent-primary)] text-[var(--accent-on-primary)] flex items-center justify-center shrink-0">
          <TechIcon name={activeTool.icon} className="w-6 h-6" />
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
            <span>Digunakan pada Proyek</span>
          </span>
          <span className="font-mono text-xs text-[var(--ink-muted)]">
            {matchedProjects.length} proyek
          </span>
        </div>

        {matchedProjects.length > 0 ? (
          <div className="space-y-2.5">
            {matchedProjects.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => onSelectProject?.(project)}
                className="group w-full text-left p-2.5 rounded-xl bg-[var(--surface-band)] border border-[var(--border-subtle)] hover:border-[var(--accent-primary)] active:scale-[0.99] transition-all duration-150 flex items-center gap-3"
              >
                <div className="w-16 shrink-0 overflow-hidden rounded-md border border-[var(--border-subtle)] bg-[var(--surface-ground)] aspect-[1024/486]">
                  <ProgressiveImage
                    src={project.screenshot}
                    alt={`Pratinjau ${project.name}`}
                    width={project.imageWidth}
                    height={project.imageHeight}
                    loading="lazy"
                    className="w-full h-full object-cover block"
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
          <p className="p-3.5 rounded-xl bg-[var(--surface-band)] border border-[var(--border-subtle)] text-xs text-[var(--ink-secondary)] leading-relaxed">
            Perangkat ini dipakai pada portofolio web ini atau sebagai perangkat harian dalam alur pengembangan dan perancangan proyek.
          </p>
        )}
      </div>

      {/* Real Workflow Stages Using This Tool */}
      {matchedStages.length > 0 && (
        <div className="pt-4 border-t border-[var(--border-subtle)]">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--ink-primary)] mb-2.5">
            <Workflow className="w-3.5 h-3.5 text-[var(--accent-text)]" aria-hidden="true" />
            <span>Tahap Alur Kerja</span>
          </div>
          <div className="space-y-2">
            {matchedStages.map((stage) => (
              <div
                key={stage.step}
                className="p-3 rounded-xl bg-[var(--surface-ground)] border border-[var(--border-subtle)]"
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
export function TechExplorer({ onOpenProject, defaultTool = 'PHP' }) {
  const prefersReducedMotion = useReducedMotion();
  const { stop, start } = useSmoothScroll();
  const [selectedName, setSelectedName] = useState(defaultTool);
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);
  const sheetRef = useRef(null);
  const sheetCloseRef = useRef(null);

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
      {/* Category Filter Strip */}
      <div
        role="group"
        aria-label="Filter kategori teknologi"
        className="flex flex-wrap items-center gap-2"
      >
        <button
          type="button"
          aria-pressed={categoryFilter === 'all'}
          onClick={() => handleSelectCategory('all')}
          className={`min-h-[44px] px-4 py-2 rounded-lg text-xs sm:text-sm font-medium border transition-colors duration-150 active:scale-[0.98] ${
            categoryFilter === 'all'
              ? 'bg-[var(--accent-primary)] text-[var(--accent-on-primary)] border-[var(--accent-primary)] font-semibold'
              : 'bg-[var(--surface-card)] text-[var(--ink-secondary)] border-[var(--border-subtle)] hover:text-[var(--ink-primary)] hover:border-[var(--border-strong)]'
          }`}
        >
          Semua ({ALL_TOOLS.length})
        </button>
        {TECH_STACK.map((group) => {
          const isSelected = categoryFilter === group.id;
          return (
            <button
              key={group.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => handleSelectCategory(group.id)}
              className={`min-h-[44px] px-4 py-2 rounded-lg text-xs sm:text-sm font-medium border transition-colors duration-150 active:scale-[0.98] ${
                isSelected
                  ? 'bg-[var(--accent-primary)] text-[var(--accent-on-primary)] border-[var(--accent-primary)] font-semibold'
                  : 'bg-[var(--surface-card)] text-[var(--ink-secondary)] border-[var(--border-subtle)] hover:text-[var(--ink-primary)] hover:border-[var(--border-strong)]'
              }`}
            >
              {group.category}{' '}
              <span
                className={`font-mono text-xs ${
                  isSelected ? 'text-[var(--accent-on-primary)]/85' : 'text-[var(--ink-muted)]'
                }`}
              >
                ({group.items.length})
              </span>
            </button>
          );
        })}
      </div>

      {/* Mobile & Tablet (< lg) Compact Live Selection Bar: Immediate feedback + 1-tap sheet trigger */}
      <div className="lg:hidden">
        <button
          type="button"
          onClick={() => setMobileSheetOpen(true)}
          aria-label={`Buka detail penerapan ${activeTool.name} (${proofSummaryLabel})`}
          className="w-full min-h-[60px] p-3.5 rounded-2xl bg-[var(--surface-invert)] text-[var(--ink-on-invert)] border border-[var(--border-invert)] active:scale-[0.99] transition-transform duration-150 flex items-center justify-between gap-3 text-left"
        >
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-10 h-10 rounded-xl bg-[var(--accent-primary)] text-[var(--accent-on-primary)] flex items-center justify-center shrink-0">
              <TechIcon name={activeTool.icon} className="w-5 h-5" />
            </span>
            <div className="min-w-0">
              <p className="font-mono text-[11px] text-[var(--accent-on-invert)] font-semibold leading-none">
                Terpilih · {activeTool.category}
              </p>
              <p className="mt-1 font-display text-sm sm:text-base font-bold text-[var(--ink-on-invert)] leading-tight truncate">
                {activeTool.name}
              </p>
              <p className="mt-0.5 text-xs text-[var(--ink-on-invert-secondary)] truncate">
                {proofSummaryLabel}
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-semibold bg-[var(--accent-primary)] text-[var(--accent-on-primary)] shrink-0">
            <span>Lihat Bukti</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </span>
        </button>
        <p className="mt-2 text-xs text-[var(--ink-muted)]">
          Ketuk teknologi mana saja di bawah untuk langsung melihat proyek dan tahap kerjanya.
        </p>
      </div>

      {/* 2-Column Interactive Workbench */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left (7 cols): Tactile Tool Selector Matrix */}
        <div className="lg:col-span-7 space-y-6 min-w-0">
          {visibleGroups.map((group) => (
            <div key={group.id} className="space-y-3">
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-[var(--border-subtle)]">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-[var(--accent-text)] font-medium">
                    {group.code}
                  </span>
                  <h3 className="font-display text-base font-semibold text-[var(--ink-primary)]">
                    {group.category}
                  </h3>
                </div>
                <span className="font-mono text-xs text-[var(--ink-muted)]">
                  {group.items.length} perangkat
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {group.items.map((tech) => {
                  const isActive = activeTool.name === tech.name;
                  const projectCount = getProjectsForTool(tech.name).length;

                  return (
                    <button
                      key={tech.name}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => handleSelectTool(tech.name)}
                      className={`group text-left min-h-[56px] px-3.5 py-3 rounded-xl border transition-all duration-150 flex items-center justify-between gap-3 active:scale-[0.99] ${
                        isActive
                          ? 'bg-[var(--surface-card)] border-[var(--accent-primary)] ring-1 ring-[var(--accent-primary)] editorial-card'
                          : 'bg-[var(--surface-card)] border-[var(--border-subtle)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-hover)]'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={`w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 transition-colors ${
                            isActive
                              ? 'bg-[var(--accent-primary)] text-[var(--accent-on-primary)] border-[var(--accent-primary)]'
                              : 'bg-[var(--surface-band)] text-[var(--ink-secondary)] border-[var(--border-subtle)] group-hover:text-[var(--ink-primary)]'
                          }`}
                        >
                          <TechIcon name={tech.icon} className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <p
                            className={`text-sm font-semibold leading-tight truncate ${
                              isActive ? 'text-[var(--accent-text)]' : 'text-[var(--ink-primary)]'
                            }`}
                          >
                            {tech.name}
                          </p>
                          <p className="mt-0.5 text-xs text-[var(--ink-muted)] truncate">
                            {tech.role}
                          </p>
                        </div>
                      </div>

                      <span
                        className={`font-mono text-[11px] px-2 py-0.5 rounded-md border shrink-0 ${
                          isActive
                            ? 'bg-[var(--accent-soft)] text-[var(--accent-text)] border-[var(--accent-primary)]/40 font-semibold'
                            : 'bg-[var(--surface-band)] text-[var(--ink-muted)] border-[var(--border-subtle)]'
                        }`}
                      >
                        {projectCount > 0 ? `${projectCount} proyek` : 'Alur'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Right (5 cols, Desktop lg+): Sticky Live Proof Inspector */}
        <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-28 min-w-0">
          <div className="rounded-2xl bg-[var(--surface-card)] border border-[var(--border-subtle)] editorial-card overflow-hidden">
            {/* Inspector Header */}
            <div className="px-5 py-4 bg-[var(--surface-band)] border-b border-[var(--border-subtle)] flex items-center justify-between gap-2">
              <span className="font-mono text-xs text-[var(--accent-text)] font-semibold">
                Inspeksi Teknologi
              </span>
              <span className="font-mono text-xs text-[var(--ink-muted)]">
                {activeTool.categoryCode} · {activeTool.category}
              </span>
            </div>

            <div className="p-5 sm:p-6">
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
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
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
                      Inspeksi Teknologi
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
