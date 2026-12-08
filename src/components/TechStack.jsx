import { TECH_STACK } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';
import { TechIcon } from './TechIcons';

export function TechStack() {
  return (
    <section
      id="stack"
      aria-labelledby="stack-heading"
      className="py-12 sm:py-14 lg:py-16 bg-[#13161A]/65 border-b border-[#262B33]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <SectionHeader
          eyebrow="TEKNOLOGI"
          title="Teknologi & Perangkat yang Digunakan"
          description="Bahasa pemrograman, framework, basis data, dan tools yang digunakan pada proyek kuliah maupun proyek pribadi."
        />

        <h3 id="stack-heading" className="sr-only">
          Keahlian Teknis Berdasarkan Lapisan Pengembangan
        </h3>

        {/* Compact 2x2 Architectural Grid — all 4 categories visible without long vertical scrolling */}
        <div className="border-t border-[#262B33] pt-6 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-7">
          {TECH_STACK.map((group, groupIdx) => (
            <Reveal
              key={group.id}
              delay={groupIdx * 0.04}
              className="min-w-0 pb-6 md:pb-0 border-b border-[#262B33] last:border-b-0 last:pb-0 md:border-b-0"
            >
              <div className="flex items-baseline justify-between gap-3">
                <h4 className="font-display text-lg font-semibold text-[#F3F4F2]">
                  {group.category}
                </h4>
                <span className="font-mono text-[11px] text-[#6E7580] shrink-0">
                  {group.items.length} tools
                </span>
              </div>
              <p className="mt-1 text-xs sm:text-sm text-[#A1A7B0] leading-relaxed">
                {group.summary}
              </p>

              <div className="mt-3.5 flex flex-wrap gap-2">
                {group.items.map((tech) => (
                  <div
                    key={tech.name}
                    title={`${tech.name} — ${tech.role}`}
                    className="group inline-flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-[#0C0E10]/80 border border-[#262B33] hover:border-[#67B7B2]/45 hover:bg-[#191D23]/80 transition-colors duration-200 max-w-full"
                  >
                    <TechIcon
                      name={tech.icon}
                      className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:scale-110"
                    />
                    <span className="text-xs sm:text-[13px] font-medium text-[#F3F4F2] leading-snug">
                      {tech.name}
                    </span>
                    <span className="hidden sm:inline font-mono text-[10px] text-[#6E7580] leading-snug">
                      · {tech.role}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
