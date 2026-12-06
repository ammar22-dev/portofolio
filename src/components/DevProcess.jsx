import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  CheckSquare,
  ChevronLeft,
  ChevronRight,
  Code2,
  Database,
  FileText,
  PenTool,
  Rocket,
  Server,
  ShieldCheck,
} from 'lucide-react';
import { PROCESS_STEPS } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

const STEP_ICONS = [
  FileText,
  PenTool,
  Code2,
  Server,
  Database,
  ShieldCheck,
  Rocket,
];

export function DevProcess() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const current = PROCESS_STEPS[activeIndex];
  const CurrentIcon = STEP_ICONS[activeIndex];

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="py-16 sm:py-20 lg:py-28 bg-[#13161A]/65 border-b border-[#262B33]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <SectionHeader
          eyebrow="PROSES PENGEMBANGAN"
          title="Tahapan Membangun Aplikasi Web"
          description="Alur yang biasa saya jalani saat mengerjakan aplikasi web, mulai dari memetakan kebutuhan hingga merapikan kode untuk deployment."
        />

        <h3 id="process-heading" className="sr-only">
          Tujuh Tahap Siklus Pengembangan Aplikasi Web
        </h3>

        <Reveal>
          {/* Interactive Pipeline Nodes with Tactile Lift */}
          <div
            role="tablist"
            aria-label="Tahapan proses pengembangan"
            className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5 sm:gap-3"
          >
            {PROCESS_STEPS.map((stage, idx) => {
              const Icon = STEP_ICONS[idx];
              const isSelected = idx === activeIndex;
              const isLast = idx === PROCESS_STEPS.length - 1;

              return (
                <div
                  key={stage.step}
                  className={`relative flex items-center min-w-0 ${
                    isLast ? 'col-span-2 sm:col-span-2 lg:col-span-1' : ''
                  }`}
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls={`process-stage-${stage.step}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`w-full min-w-0 min-h-[80px] text-left p-3 sm:p-4 rounded-xl border transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? 'bg-[#191D23] border-[#D97745] shadow-lg shadow-[#D97745]/10 -translate-y-0.5'
                        : 'bg-[#0C0E10]/75 border-[#262B33] hover:border-[#373E4A] hover:bg-[#191D23]/50 hover:-translate-y-0.5'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2.5">
                      <span
                        className={`font-mono text-[11px] font-semibold transition-colors ${
                          isSelected ? 'text-[#67B7B2]' : 'text-[#6E7580]'
                        }`}
                      >
                        {stage.step}
                      </span>
                      <Icon
                        className={`w-4 h-4 shrink-0 transition-colors ${
                          isSelected ? 'text-[#67B7B2]' : 'text-[#A1A7B0]'
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                    <p
                      className={`font-display text-xs min-[375px]:text-sm font-semibold break-words transition-colors ${
                        isSelected ? 'text-[#F3F4F2]' : 'text-[#CFD4DC]'
                      }`}
                    >
                      {stage.title}
                    </p>
                  </button>

                  {!isLast && (
                    <ArrowRight
                      aria-hidden="true"
                      className="hidden lg:block w-3.5 h-3.5 text-[#373E4A] -mr-2.5 ml-0.5 shrink-0 z-10"
                    />
                  )}
                </div>
              );
            })}
          </div>

          {/* Stage Inspector Panel with Smooth Transition */}
          <div
            role="tabpanel"
            id={`process-stage-${current.step}`}
            className="mt-6 pt-6 sm:mt-8 sm:pt-8 border-t border-[#262B33]"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={current.step}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.24, ease: 'easeOut' }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 items-start"
              >
                <div className="lg:col-span-7 min-w-0">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-lg bg-[#0C0E10] border border-[#262B33] flex items-center justify-center shrink-0">
                      <CurrentIcon
                        className="w-4 h-4 text-[#67B7B2]"
                        aria-hidden="true"
                      />
                    </div>
                    <div className="min-w-0">
                      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#67B7B2]">
                        Tahap {current.step} dari 07
                      </span>
                      <h4 className="font-display text-lg sm:text-xl font-semibold text-[#F3F4F2]">
                        {current.title}
                      </h4>
                    </div>
                  </div>

                  <p className="text-sm sm:text-base text-[#A1A7B0] leading-relaxed max-w-2xl">
                    {current.summary}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#6E7580] mr-1">
                      Teknologi Terkait:
                    </span>
                    {current.tools.map((tool) => (
                      <span
                        key={tool}
                        className="px-2.5 py-1 rounded-md text-xs font-mono text-[#F3F4F2] bg-[#0C0E10] border border-[#262B33]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-5 border-t border-[#262B33] lg:pt-0 lg:border-t-0 lg:col-span-5 lg:border-l lg:border-[#262B33] lg:pl-8 flex flex-col justify-between h-full min-w-0">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6E7580] mb-3.5">
                      Output Utama
                    </p>
                    <ul className="space-y-2.5">
                      {current.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[#F3F4F2]"
                        >
                          <CheckSquare
                            className="w-4 h-4 text-[#67B7B2] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-3 border-t border-[#262B33] flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex((prev) =>
                          prev === 0 ? PROCESS_STEPS.length - 1 : prev - 1
                        )
                      }
                      className="group min-h-[44px] inline-flex items-center gap-1.5 px-2 -ml-2 text-xs font-mono uppercase tracking-wider text-[#A1A7B0] hover:text-[#F3F4F2] transition-colors cursor-pointer"
                    >
                      <ChevronLeft
                        className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-0.5"
                        aria-hidden="true"
                      />
                      <span>Sebelumnya</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex((prev) => (prev + 1) % PROCESS_STEPS.length)
                      }
                      className="group min-h-[44px] inline-flex items-center gap-1.5 px-2 -mr-2 text-xs font-mono uppercase tracking-wider text-[#67B7B2] hover:text-[#F3F4F2] transition-colors cursor-pointer"
                    >
                      <span>Tahap Berikutnya</span>
                      <ChevronRight
                        className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
