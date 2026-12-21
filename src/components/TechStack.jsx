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
      className="py-12 sm:py-16 bg-[#13161A] border-b border-[#262B33]"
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

        {/* Interactive Filter Tabs with Framer Motion spring pill & Arrow-key support */}
        <div
          role="tablist"
          aria-label="Filter kategori teknologi"
          className="flex flex-wrap items-center gap-2 pb-5 border-b border-[#262B33]"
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
                    ? 'text-[#0C0E10] font-semibold border border-[#D97745]'
                    : 'bg-[#0C0E10] text-[#A9B0BA] border border-[#262B33] hover:text-[#F3F4F2] hover:border-[#373E4A]'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="tech-filter-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    aria-hidden="true"
                    className="absolute inset-0 z-0 rounded-lg bg-[#D97745]"
                  />
                )}
                <span className="relative z-10">
                  {option.label}{' '}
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

        {/* Architectural Grid */}
        <Reveal className="pt-6">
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
                className={`grid grid-cols-1 ${
                  visibleGroups.length > 1 ? 'md:grid-cols-2' : ''
                } gap-x-10 gap-y-8`}
              >
                {visibleGroups.map((group) => (
                  <div
                    key={group.id}
                    className="min-w-0 pb-6 md:pb-0 border-b border-[#262B33] last:border-b-0 last:pb-0 md:border-b-0"
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-display text-lg font-semibold text-[#F3F4F2]">
                        {group.category}
                      </h3>
                      <span className="font-mono text-xs text-[#8A929F] shrink-0">
                        {group.items.length} tools
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-[#A9B0BA] leading-relaxed">
                      {group.summary}
                    </p>

                    <div className="mt-3.5 flex flex-wrap gap-2">
                      {group.items.map((tech) => (
                        <div
                          key={tech.name}
                          title={`${tech.name}: ${tech.role}`}
                          className="group inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#0C0E10] border border-[#262B33] hover:border-[#373E4A] hover:-translate-y-0.5 transition-all duration-150 max-w-full"
                        >
                          <TechIcon
                            name={tech.icon}
                            className="w-4 h-4 shrink-0 text-[#A9B0BA] group-hover:text-[#F3F4F2] transition-colors duration-150"
                          />
                          <span className="text-xs sm:text-[13px] font-medium text-[#F3F4F2] leading-snug">
                            {tech.name}
                          </span>
                          <span className="hidden sm:inline text-xs text-[#8A929F] leading-snug">
                            · {tech.role}
                          </span>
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
