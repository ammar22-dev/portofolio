import { useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { RouteLink } from '../context/RouterContext';
import { PROCESS_STEPS } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function DevProcess() {
  const [activeIdx, setActiveIdx] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const tabRefs = useRef([]);

  const activeStage = PROCESS_STEPS[activeIdx] || PROCESS_STEPS[0];
  const progressPercent = ((activeIdx + 1) / PROCESS_STEPS.length) * 100;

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
          title="Dari Perencanaan Hingga Rilis"
          description="Pilih setiap tahapan di bawah untuk melihat bagaimana struktur data, backend, pengujian, dan rilis dikerjakan pada proyek nyata."
        />

        {/* Interactive Architectural Stepper (Left 5 cols rail + Right 7 cols live detail stage) */}
        <Reveal className="border-t border-[var(--border-subtle)] pt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left 5 cols: Interactive Stepper Rail */}
          <div className="lg:col-span-5 min-w-0">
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
          <div className="lg:col-span-7 min-w-0 space-y-4">
            <div
              id={`process-panel-${activeStage.step}`}
              role="tabpanel"
              aria-labelledby={`process-tab-${activeStage.step}`}
              className="relative overflow-hidden rounded-xl bg-[var(--surface-card)] border border-[var(--border-subtle)] editorial-card p-5 sm:p-7"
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
                    <div className="mt-5 p-4 rounded-lg bg-[var(--surface-band)] border border-[var(--border-subtle)]">
                      <p className="text-xs font-medium text-[var(--ink-muted)] mb-1">
                        Penerapan di Proyek Nyata
                      </p>
                      <p className="text-sm text-[var(--ink-primary)] leading-relaxed">
                        {activeStage.example.replace(/^Contoh nyata:\s*/i, '')}
                      </p>
                    </div>
                  )}

                  <div className="mt-6 pt-4 border-t border-[var(--border-subtle)]">
                    <p className="text-xs font-medium text-[var(--ink-muted)] mb-2.5">
                      Perangkat pada Tahap Ini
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
                </motion.div>
              </AnimatePresence>
            </div>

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
