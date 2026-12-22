import { useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { TECH_STACK } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';
import { TechIcon } from './TechIcons';

const FILTER_OPTIONS = [
  { id: 'all', label: 'Semua' },
  ...TECH_STACK.map((group) => ({ id: group.id, label: group.category })),
];

export function TechStack() {
  const [activeFilter, setActiveFilter] = useState('all');
  const prefersReducedMotion = useReducedMotion();
  const tabRefs = useRef([]);

  const visibleGroups = useMemo(() => {
    if (activeFilter === 'all') return TECH_STACK;
    return TECH_STACK.filter((group) => group.id === activeFilter);
  }, [activeFilter]);

  const handleTabKeyDown = (e, currentIdx) => {
    let nextIdx = null;
    if (e.key === 'ArrowRight') nextIdx = (currentIdx + 1) % FILTER_OPTIONS.length;
    else if (e.key === 'ArrowLeft')
      nextIdx = (currentIdx - 1 + FILTER_OPTIONS.length) % FILTER_OPTIONS.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = FILTER_OPTIONS.length - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      setActiveFilter(FILTER_OPTIONS[nextIdx].id);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <section
      id="stack"
      aria-labelledby="stack-heading"
      className="py-14 sm:py-18 bg-[var(--surface-band)] border-b border-[var(--border-subtle)] transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <SectionHeader
          as="h2"
          id="stack-heading"
          index="02"
          eyebrow="Teknologi"
          title="Teknologi & Perangkat yang Digunakan"
          description="Bahasa pemrograman, framework, basis data, dan tools yang digunakan pada proyek kuliah maupun proyek pribadi."
        />

        {/* Interactive Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter kategori teknologi"
          className="flex flex-wrap items-center gap-2 pb-6 border-b border-[var(--border-subtle)]"
        >
          {FILTER_OPTIONS.map((option, idx) => {
            const isSelected = activeFilter === option.id;
            const count =
              option.id === 'all'
                ? TECH_STACK.reduce((sum, g) => sum + g.items.length, 0)
                : TECH_STACK.find((g) => g.id === option.id)?.items.length || 0;

            return (
              <button
                key={option.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                id={`tech-filter-tab-${option.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls="tech-stack-panel"
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setActiveFilter(option.id)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className={`relative isolate min-h-[44px] px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-150 active:scale-[0.98] ${
                  isSelected
                    ? 'text-[var(--accent-on-primary)] font-semibold border border-[var(--accent-primary)]'
                    : 'bg-[var(--surface-card)] text-[var(--ink-secondary)] border border-[var(--border-subtle)] hover:text-[var(--ink-primary)] hover:border-[var(--border-strong)]'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="tech-filter-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    aria-hidden="true"
                    className="absolute inset-0 z-0 rounded-lg bg-[var(--accent-primary)]"
                  />
                )}
                <span className="relative z-10">
                  {option.label}{' '}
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

        {/* Structured Horizontal Spec Matrix (Category Left 4 cols + Aligned Tool Grid Right 8 cols) */}
        <Reveal>
          <div
            id="tech-stack-panel"
            role="tabpanel"
            aria-labelledby={`tech-filter-tab-${activeFilter}`}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeFilter}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                transition={{ duration: 0.18, ease: 'easeOut' }}
                className="divide-y divide-[var(--border-subtle)]"
              >
                {visibleGroups.map((group) => (
                  <div
                    key={group.id}
                    className="py-7 first:pt-6 last:pb-0 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start"
                  >
                    <div className="lg:col-span-4 min-w-0">
                      <div className="flex items-baseline justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                          <span className="font-mono text-xs text-[var(--accent-text)]">
                            {group.code}
                          </span>
                          <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
                            {group.category}
                          </h3>
                        </div>
                        <span className="font-mono text-xs text-[var(--ink-muted)] shrink-0">
                          {group.items.length} tools
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm text-[var(--ink-secondary)] leading-relaxed">
                        {group.summary}
                      </p>
                    </div>

                    <div className="lg:col-span-8 min-w-0 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-2.5">
                      {group.items.map((tech) => (
                        <div
                          key={tech.name}
                          className="group flex items-center gap-3 px-3.5 py-3 rounded-lg bg-[var(--surface-card)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] editorial-card hover:-translate-y-0.5 transition-all duration-150 min-w-0"
                        >
                          <div className="w-8 h-8 rounded-md bg-[var(--surface-band)] border border-[var(--border-subtle)] flex items-center justify-center shrink-0">
                            <TechIcon
                              name={tech.icon}
                              className="w-4 h-4 text-[var(--ink-secondary)] group-hover:text-[var(--ink-primary)] transition-colors duration-150"
                            />
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-[var(--ink-primary)] leading-tight truncate">
                              {tech.name}
                            </p>
                            <p className="mt-0.5 text-xs text-[var(--ink-muted)] leading-tight truncate">
                              {tech.role}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
