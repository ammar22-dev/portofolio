import { ArrowRight } from 'lucide-react';
import { RouteLink } from '../context/RouterContext';
import { PROCESS_STEPS } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function DevProcess() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="py-12 sm:py-14 lg:py-16 bg-[#13161A]/65"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <SectionHeader
          eyebrow="CARA KERJA"
          title="Dari Ide Hingga Aplikasi Siap Pakai"
          description="Tujuh tahapan pengembangan yang saya terapkan agar struktur data, logika backend, dan antarmuka tetap terkendali."
        />

        <h3 id="process-heading" className="sr-only">
          Tahapan Pengembangan Perangkat Lunak
        </h3>

        {/* Compact 4x2 Editorial Grid — all 7 stages visible at a glance in 2 clean rows */}
        <div className="border-t border-[#262B33] pt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-6">
          {PROCESS_STEPS.map((stage, idx) => (
            <Reveal
              key={stage.step}
              delay={idx * 0.03}
              className="group min-w-0 flex flex-col justify-between pb-5 sm:pb-0 border-b border-[#262B33] sm:border-b-0"
            >
              <div>
                <div className="flex items-center gap-2.5 mb-2">
                  <span className="font-mono text-xs font-medium text-[#D97745]">
                    {stage.step}
                  </span>
                  <span className="h-px flex-1 bg-[#262B33]" aria-hidden="true" />
                </div>

                <h4 className="font-display text-base font-semibold text-[#F3F4F2] group-hover:text-[#67B7B2] transition-colors duration-200">
                  {stage.title}
                </h4>

                <p className="mt-1.5 text-xs sm:text-[13px] text-[#A1A7B0] leading-relaxed">
                  {stage.summary}
                </p>
              </div>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {stage.tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-2 py-0.5 rounded-md font-mono text-[10px] text-[#CFD4DC] bg-[#0C0E10] border border-[#262B33]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}

          {/* 8th Grid Cell: Quiet Editorial CTA balancing the 4x2 desktop grid */}
          <Reveal
            delay={0.21}
            className="min-w-0 rounded-xl bg-[#0C0E10]/70 border border-[#262B33] p-4 flex flex-col justify-between gap-4"
          >
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#67B7B2]">
                Siap Kolaborasi
              </p>
              <p className="mt-2 font-display text-base font-semibold text-[#F3F4F2] leading-snug">
                Butuh bantuan membangun aplikasi web?
              </p>
              <p className="mt-1.5 text-xs text-[#A1A7B0] leading-relaxed">
                Terbuka untuk magang Web Developer, proyek kuliah bersama, maupun pengembangan sistem internal.
              </p>
            </div>
            <RouteLink
              to="/kontak"
              className="group inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#D97745] hover:text-[#E58856] transition-colors"
            >
              <span>Diskusikan Proyek</span>
              <ArrowRight
                className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </RouteLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
