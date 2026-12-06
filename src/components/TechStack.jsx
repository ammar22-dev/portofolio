import { TECH_STACK } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';
import { TechIcon } from './TechIcons';

export function TechStack() {
  return (
    <section
      id="stack"
      aria-labelledby="stack-heading"
      className="py-16 sm:py-20 lg:py-28 bg-[#13161A]/65 border-b border-[#262B33]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <SectionHeader
          eyebrow="TEKNOLOGI"
          title="Teknologi & Perangkat yang Digunakan"
          description="Bahasa pemrograman, framework, basis data, dan tools yang benar-benar saya pelajari dan gunakan pada proyek kuliah maupun proyek pribadi."
        />

        <h3 id="stack-heading" className="sr-only">
          Keahlian Teknis Berdasarkan Lapisan Pengembangan
        </h3>

        {/* Open Architectural Hairline Rows — eliminates card-inside-card clutter */}
        <div className="border-t border-[#262B33] divide-y divide-[#262B33]">
          {TECH_STACK.map((group, groupIdx) => (
            <Reveal
              key={group.id}
              delay={groupIdx * 0.05}
              className="py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start"
            >
              {/* Left Category Label & Summary */}
              <div className="lg:col-span-4 min-w-0">
                <h4 className="font-display text-xl font-semibold text-[#F3F4F2]">
                  {group.category}
                </h4>
                <p className="mt-2 text-sm text-[#A1A7B0] leading-relaxed max-w-sm">
                  {group.summary}
                </p>
              </div>

              {/* Right Clean Technology Grid */}
              <div className="lg:col-span-8 grid grid-cols-1 min-[420px]:grid-cols-2 sm:grid-cols-3 gap-3">
                {group.items.map((tech) => (
                  <div
                    key={tech.name}
                    className="group flex items-center gap-3 px-3.5 py-3 rounded-xl bg-[#0C0E10]/75 border border-[#262B33] hover:border-[#373E4A] hover:bg-[#191D23]/75 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/20 transition-all duration-200 min-w-0"
                  >
                    <div className="w-9 h-9 rounded-lg bg-[#191D23] border border-[#262B33] group-hover:border-[#67B7B2]/40 flex items-center justify-center shrink-0 transition-colors duration-200">
                      <TechIcon name={tech.icon} className="w-5 h-5 transition-transform duration-200 group-hover:scale-110" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#F3F4F2] leading-snug break-words">
                        {tech.name}
                      </p>
                      <p className="font-mono text-[11px] text-[#A1A7B0] leading-snug break-words">
                        {tech.role}
                      </p>
                    </div>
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
