import { TECH_STACK } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';
import { TechIcon } from './TechIcons';

export function TechStack() {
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

        {/* Compact 2x2 Architectural Grid */}
        <Reveal className="border-t border-[#262B33] pt-6 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
          {TECH_STACK.map((group) => (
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
                    className="group inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#0C0E10] border border-[#262B33] hover:border-[#373E4A] transition-colors duration-150 max-w-full"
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
        </Reveal>
      </div>
    </section>
  );
}
