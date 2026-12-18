import { RouteLink } from '../context/RouterContext';
import { PROCESS_STEPS } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function DevProcess() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="py-14 sm:py-18 bg-[#13161A]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <SectionHeader
          as="h2"
          id="process-heading"
          index="04"
          eyebrow="Cara Kerja"
          title="Dari Ide Hingga Aplikasi Siap Pakai"
          description="Tujuh tahapan pengembangan yang saya terapkan agar struktur data, logika backend, dan antarmuka tetap terkendali."
        />

        {/* 4x2 Editorial Grid with Concrete Project Evidence */}
        <Reveal className="border-t border-[#262B33] pt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-7">
          {PROCESS_STEPS.map((stage) => (
            <div
              key={stage.step}
              className="min-w-0 flex flex-col justify-between pb-5 sm:pb-0 border-b border-[#262B33] sm:border-b-0"
            >
              <div>
                <div className="flex items-center gap-2.5 mb-2">
                  <span className="font-mono text-xs font-medium text-[#D97745]">
                    {stage.step}
                  </span>
                  <span className="h-px flex-1 bg-[#262B33]" aria-hidden="true" />
                </div>

                <h3 className="font-display text-base font-semibold text-[#F3F4F2]">
                  {stage.title}
                </h3>

                <p className="mt-1.5 text-sm text-[#A9B0BA] leading-relaxed">
                  {stage.summary}
                </p>

                {stage.example && (
                  <p className="mt-2 text-xs text-[#8A929F] leading-relaxed">
                    {stage.example}
                  </p>
                )}
              </div>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {stage.tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-2 py-0.5 rounded-md font-mono text-xs text-[#CFD4DC] bg-[#0C0E10] border border-[#262B33]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          ))}

          {/* 8th Grid Cell: Quiet Editorial CTA balancing the 4x2 desktop grid */}
          <div className="min-w-0 rounded-xl bg-[#0C0E10] border border-[#262B33] p-5 flex flex-col justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-[#8A929F]">
                Siap Kolaborasi
              </p>
              <p className="mt-2 font-display text-base font-semibold text-[#F3F4F2] leading-snug">
                Butuh bantuan membangun aplikasi web?
              </p>
              <p className="mt-1.5 text-sm text-[#A9B0BA] leading-relaxed">
                Terbuka untuk magang Web Developer, proyek kuliah bersama, maupun pengembangan sistem internal.
              </p>
            </div>
            <RouteLink
              to="/kontak"
              className="inline-flex items-center min-h-[44px] px-3 -mx-3 rounded-lg text-sm font-semibold text-[#D97745] hover:text-[#E58856] active:bg-[#191D23] transition-colors"
            >
              Diskusikan Proyek
            </RouteLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
