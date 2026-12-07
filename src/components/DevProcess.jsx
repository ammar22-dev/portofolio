import { PROCESS_STEPS } from '../data/portfolioData';
import { Reveal } from './Reveal';

export function DevProcess() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="py-16 sm:py-20 lg:py-28 bg-[#13161A]/65 border-b border-[#262B33]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Sticky Editorial Intro — clean, human, scannable */}
          <Reveal className="lg:col-span-4 lg:sticky lg:top-28 min-w-0">
            <p className="font-mono text-[11px] sm:text-xs font-medium tracking-[0.14em] text-[#67B7B2] uppercase mb-2.5 sm:mb-3">
              CARA KERJA
            </p>
            <h2
              id="process-heading"
              className="font-display text-2xl min-[390px]:text-[1.75rem] sm:text-4xl font-semibold text-[#F3F4F2] tracking-tight leading-tight"
            >
              Dari Ide Hingga Aplikasi Siap Pakai
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#A1A7B0] leading-relaxed">
              Urutan kerja yang saya terapkan saat membangun sistem sekolah, CMS organisasi, maupun portal kelas agar struktur data dan antarmuka tetap terkendali.
            </p>

            {/* Quiet vertical flow indicator */}
            <div className="mt-7 pt-6 border-t border-[#262B33] hidden lg:block">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6E7580] mb-3">
                Alur Ringkas
              </p>
              <ol className="space-y-1.5 font-mono text-xs text-[#A1A7B0]">
                {PROCESS_STEPS.map((stage) => (
                  <li key={stage.step} className="flex items-center gap-2.5">
                    <span className="text-[#6E7580]">{stage.step}</span>
                    <span className="text-[#262B33]">/</span>
                    <span>{stage.title}</span>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>

          {/* Right Editorial Runbook Ledger — all 7 stages visible at a glance, zero widget gimmick */}
          <div className="lg:col-span-8 min-w-0 border-t border-[#262B33] divide-y divide-[#262B33]">
            {PROCESS_STEPS.map((stage, idx) => (
              <Reveal
                key={stage.step}
                delay={idx * 0.04}
                className="group py-6 sm:py-7 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline transition-colors"
              >
                {/* Stage Number & Title */}
                <div className="sm:col-span-4 flex items-baseline gap-3 min-w-0">
                  <span className="font-mono text-xs font-medium text-[#D97745] shrink-0">
                    {stage.step}
                  </span>
                  <h3 className="font-display text-lg font-semibold text-[#F3F4F2] group-hover:text-[#67B7B2] transition-colors duration-200">
                    {stage.title}
                  </h3>
                </div>

                {/* Practical Engineering Notes & Tools */}
                <div className="sm:col-span-8 min-w-0">
                  <p className="text-sm sm:text-[0.95rem] text-[#A1A7B0] leading-relaxed">
                    {stage.summary}
                  </p>
                  {stage.example && (
                    <p className="mt-2 text-xs sm:text-[0.8125rem] text-[#6E7580] leading-relaxed">
                      {stage.example}
                    </p>
                  )}
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {stage.tools.map((tool) => (
                      <span
                        key={tool}
                        className="px-2 py-0.5 rounded-md font-mono text-[11px] text-[#CFD4DC] bg-[#0C0E10] border border-[#262B33]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
