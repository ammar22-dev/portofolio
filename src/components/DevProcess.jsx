import { useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { RouteLink } from '../context/RouterContext';
import { PROCESS_STEPS } from '../data/portfolioData';
import { HairlineDraw, SpotlightCard } from './MotionPrimitives';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function DevProcess() {
  const [activeIdx, setActiveIdx] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const tabRefs = useRef([]);

  const activeStage = PROCESS_STEPS[activeIdx] || PROCESS_STEPS[0];
  const progressPercent = ((activeIdx + 1) / PROCESS_STEPS.length) * 100;
  const pipelineRatio =
    PROCESS_STEPS.length > 1 ? activeIdx / (PROCESS_STEPS.length - 1) : 1;

  const handleKeyDown = (e, currentIdx) => {
    let nextIdx = null;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      nextIdx = (currentIdx + 1) % PROCESS_STEPS.length;
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      nextIdx = (currentIdx - 1 + PROCESS_STEPS.length) % PROCESS_STEPS.length;
    } else if (e.key === 'Home') {
      nextIdx = 0;
    } else if (e.key === 'End') {
      nextIdx = PROCESS_STEPS.length - 1;
    }

    if (nextIdx !== null) {
      e.preventDefault();
      setActiveIdx(nextIdx);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  const handlePrev = () => {
    setActiveIdx((prev) => (prev === 0 ? PROCESS_STEPS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % PROCESS_STEPS.length);
  };

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="py-14 sm:py-18 bg-[var(--surface-band)] transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <SectionHeader
          as="h2"
          id="process-heading"
          index="04"
          eyebrow="Alur Kerja"
          title="Cara Saya Mengerjakan Proyek"
          description="Klik setiap tahap di bawah untuk melihat bagaimana saya menyusun fitur, database, pengujian, sampai aplikasi siap dipakai."
        />

        {/* Animated Engineering Pipeline Node Map (01 -> 07) */}
        <HairlineDraw />
        <div
          aria-label="Diagram alur tahapan pengembangan"
          className="pt-8 pb-2 overflow-x-auto no-scrollbar"
        >
          <div className="relative min-w-[540px] px-2">
            {/* Animated SVG Connector Track */}
            <svg
              aria-hidden="true"
              viewBox="0 0 1000 4"
              preserveAspectRatio="none"
              className="pointer-events-none absolute top-[22px] left-7 right-7 w-[calc(100%-3.5rem)] h-1 overflow-visible"
            >
              <line
                x1="0"
                y1="2"
                x2="1000"
                y2="2"
                stroke="var(--border-subtle)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <motion.line
                x1="0"
                y1="2"
                x2="1000"
                y2="2"
                stroke="var(--accent-primary)"
                strokeWidth="3"
                strokeLinecap="round"
                initial={false}
                animate={{ pathLength: pipelineRatio }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 0.36, ease: [0.22, 1, 0.36, 1] }
                }
              />
            </svg>

            <div className="relative z-10 grid grid-cols-7 gap-2">
              {PROCESS_STEPS.map((stage, idx) => {
                const isCompleted = idx < activeIdx;
                const isCurrent = idx === activeIdx;
                return (
                  <button
                    key={`node-${stage.step}`}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    aria-label={`Pilih tahap ${stage.step}: ${stage.title}`}
                    aria-current={isCurrent ? 'step' : undefined}
                    className="group flex flex-col items-center gap-2 text-center focus-visible:rounded-lg"
                  >
                    <span
                      className={`w-11 h-11 rounded-xl font-mono text-xs font-semibold border flex items-center justify-center transition-all duration-200 ${
                        isCurrent
                          ? 'bg-[var(--accent-primary)] text-[var(--accent-on-primary)] border-[var(--accent-primary)] ring-4 ring-[var(--accent-soft)] scale-105'
                          : isCompleted
                            ? 'bg-[var(--surface-card)] text-[var(--accent-text)] border-[var(--accent-primary)]'
                            : 'bg-[var(--surface-card)] text-[var(--ink-muted)] border-[var(--border-subtle)] group-hover:border-[var(--border-strong)] group-hover:text-[var(--ink-primary)]'
                      }`}
                    >
                      {isCompleted ? (
                        <Check className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        stage.step
                      )}
                    </span>
                    <span
                      className={`text-[11px] font-medium leading-tight max-w-[92px] truncate transition-colors ${
                        isCurrent
                          ? 'text-[var(--ink-primary)] font-semibold'
                          : 'text-[var(--ink-muted)] group-hover:text-[var(--ink-secondary)]'
                      }`}
                    >
                      {stage.title.split('&')[0].trim()}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Interactive Architectural Stepper (Desktop Left 5 cols rail + Right 7 cols live detail stage; Mobile uses Pipeline Nodes above) */}
        <Reveal className="pt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left 5 cols (Desktop lg+): Vertical Interactive Stepper Rail */}
          <div className="hidden lg:block lg:col-span-5 min-w-0">
            <div className="mb-3 flex items-center justify-between gap-2 text-xs text-[var(--ink-muted)]">
              <span>Tahapan Pengembangan</span>
              <span className="font-mono text-[var(--accent-text)]">
                {activeStage.step} / 0{PROCESS_STEPS.length}
              </span>
            </div>

            {/* Linear Progress Track */}
            <div
              aria-hidden="true"
              className="h-1 w-full rounded-full bg-[var(--border-subtle)] overflow-hidden mb-4"
            >
              <motion.div
                animate={{ width: `${progressPercent}%` }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 0.25, ease: [0.22, 1, 0.36, 1] }
                }
                className="h-full bg-[var(--accent-primary)] rounded-full"
              />
            </div>

            <div
              role="tablist"
              aria-label="Tahapan alur kerja pengembangan"
              className="flex lg:flex-col gap-1.5 overflow-x-auto no-scrollbar pb-1 lg:pb-0"
            >
              {PROCESS_STEPS.map((stage, idx) => {
                const isSelected = idx === activeIdx;
                return (
                  <button
                    key={stage.step}
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    id={`process-tab-${stage.step}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls={`process-panel-${stage.step}`}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => setActiveIdx(idx)}
                    onKeyDown={(e) => handleKeyDown(e, idx)}
                    className={`relative isolate shrink-0 lg:shrink flex items-center justify-between gap-3 min-h-[46px] px-3.5 py-2.5 rounded-lg text-left transition-colors duration-150 ${
                      isSelected
                        ? 'text-[var(--ink-primary)] font-semibold'
                        : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-card)]/60'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="process-active-row"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        aria-hidden="true"
                        className="absolute inset-0 z-0 rounded-lg bg-[var(--surface-card)] border border-[var(--border-strong)] editorial-card"
                      />
                    )}
                    <div className="relative z-10 flex items-center gap-3 min-w-0">
                      <span
                        className={`font-mono text-xs shrink-0 ${
                          isSelected ? 'text-[var(--accent-text)] font-semibold' : 'text-[var(--ink-muted)]'
                        }`}
                      >
                        {stage.step}
                      </span>
                      <span className="text-sm whitespace-nowrap lg:whitespace-normal truncate">
                        {stage.title}
                      </span>
                    </div>
                    <span className="relative z-10 hidden lg:inline font-mono text-[11px] text-[var(--ink-muted)] shrink-0">
                      {stage.tools.length} tool
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right 7 cols: Active Stage Detail Stage */}
          <div className="lg:col-span-7 min-w-0 space-y-5">
            <SpotlightCard
              id={`process-panel-${activeStage.step}`}
              role="tabpanel"
              aria-labelledby={`process-tab-${activeStage.step}`}
              className="relative overflow-hidden rounded-2xl bg-[var(--surface-card)] border border-[var(--border-subtle)] editorial-card p-6 sm:p-8"
            >
              <span
                aria-hidden="true"
                style={{ fontFamily: 'var(--font-serif)' }}
                className="pointer-events-none select-none hidden sm:block absolute -bottom-6 right-5 text-[7rem] italic leading-none text-[var(--border-subtle)] opacity-55"
              >
                {activeStage.step}
              </span>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStage.step}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.18, ease: 'easeOut' }}
                  className="relative z-10"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[var(--border-subtle)]">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded-md bg-[var(--surface-band)] border border-[var(--border-subtle)] text-[var(--accent-text)]">
                        Tahap {activeStage.step}
                      </span>
                      <h3 className="font-display text-xl sm:text-2xl font-semibold text-[var(--ink-primary)]">
                        {activeStage.title}
                      </h3>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={handlePrev}
                        aria-label="Tahap sebelumnya"
                        className="w-11 h-11 rounded-lg bg-[var(--surface-band)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] active:scale-95 flex items-center justify-center transition-all duration-150"
                      >
                        <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNext}
                        aria-label="Tahap berikutnya"
                        className="w-11 h-11 rounded-lg bg-[var(--surface-band)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] active:scale-95 flex items-center justify-center transition-all duration-150"
                      >
                        <ChevronRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <p className="mt-5 text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
                    {activeStage.summary}
                  </p>

                  {activeStage.example && (
                    <div className="mt-6 pl-4 border-l-2 border-[var(--accent-primary)]">
                      <p className="font-mono text-xs text-[var(--accent-text)] mb-1">
                        Contoh di Proyek
                      </p>
                      <p className="text-sm text-[var(--ink-primary)] leading-relaxed">
                        {activeStage.example.replace(/^Contoh nyata:\s*/i, '')}
                      </p>
                    </div>
                  )}

                    <div className="mt-6 pt-5 border-t border-[var(--border-subtle)] flex flex-wrap items-end justify-between gap-4">
                      <div>
                        <p className="text-xs font-medium text-[var(--ink-muted)] mb-2.5">
                          Tools yang Dipakai
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {activeStage.tools.map((tool) => (
                            <span
                              key={tool}
                              className="px-3 py-1 rounded-md font-mono text-xs text-[var(--ink-tag)] bg-[var(--surface-band)] border border-[var(--border-subtle)]"
                            >
                              {tool}
                            </span>
                          ))}
                        </div>
                      </div>
                      <span className="font-mono text-xs text-[var(--accent-text)] font-semibold tabular-nums">
                        {Math.round(progressPercent)}% alur
                      </span>
                    </div>
                </motion.div>
              </AnimatePresence>
            </SpotlightCard>

            {/* High-Contrast Inverted Collaboration Strip underneath Stage Panel */}
            <div className="rounded-2xl bg-[var(--surface-invert)] text-[var(--ink-on-invert)] border border-[var(--border-invert)] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="font-display text-base sm:text-lg font-bold text-[var(--ink-on-invert)]">
                  Butuh bantuan membangun aplikasi web?
                </p>
                <p className="mt-1 text-sm text-[var(--ink-on-invert-secondary)]">
                  Terbuka untuk magang Web Developer, proyek bersama, maupun pengembangan sistem internal.
                </p>
              </div>
              <RouteLink
                to="/kontak"
                className="min-h-[44px] inline-flex items-center justify-center px-5 py-2.5 rounded-lg text-sm font-semibold bg-[var(--accent-primary)] text-[var(--accent-on-primary)] hover:bg-[var(--accent-primary-hover)] active:scale-[0.98] transition-all duration-150 shrink-0"
              >
                Diskusikan Proyek
              </RouteLink>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
