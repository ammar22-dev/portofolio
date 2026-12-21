import { ABOUT_CONTENT } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function About({ standalone = false }) {
  const LeadHeading = standalone ? 'h2' : 'h3';
  const PrincipleHeading = standalone ? 'h3' : 'h4';

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className={`${
        standalone
          ? 'pt-24 pb-16 sm:pt-28 sm:pb-20'
          : 'py-14 sm:py-16 lg:py-20'
      } bg-[#0C0E10] border-b border-[#262B33]`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <SectionHeader
          as={standalone ? 'h1' : 'h2'}
          id="about-heading"
          index="01"
          eyebrow="Tentang Saya"
          title="Latar Belakang & Cara Kerja"
          description="Fokus mengembangkan aplikasi web Full Stack dari perancangan basis data hingga antarmuka responsif."
        />

        {/* Focused Two-Column Split: Concise Bio (left) + 3 Working Principles (right) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Narrative Biography */}
          <Reveal className="md:col-span-7 space-y-4 min-w-0">
            <LeadHeading className="font-display text-lg sm:text-xl font-medium text-[#F3F4F2] leading-snug">
              {ABOUT_CONTENT.lead}
            </LeadHeading>

            <div className="space-y-3.5 text-[#A9B0BA] text-sm sm:text-[0.95rem] leading-relaxed">
              {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          {/* 3 Compact Working Principles along a Hairline */}
          <div className="md:col-span-5 min-w-0 space-y-5 md:border-l md:border-[#262B33] md:pl-8">
            <p className="text-xs font-medium text-[#8A929F]">
              Prinsip Kerja
            </p>
            <div className="space-y-5">
              {ABOUT_CONTENT.principles.map((item, idx) => (
                <Reveal key={item.code} delay={idx * 0.05} className="min-w-0">
                  <div className="flex items-center gap-2.5 mb-1.5">
                    <span className="font-mono text-xs text-[#8A929F]">
                      {item.code}
                    </span>
                    <span className="h-px w-6 bg-[#D97745]" aria-hidden="true" />
                  </div>
                  <PrincipleHeading className="font-display text-base font-semibold text-[#F3F4F2]">
                    {item.title}
                  </PrincipleHeading>
                  <p className="mt-1 text-sm text-[#A9B0BA] leading-relaxed">
                    {item.detail}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
