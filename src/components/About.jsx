import { ABOUT_CONTENT, PROFILE } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

const PROFILE_SPECS = [
  { label: 'Nama Lengkap', value: PROFILE.name },
  { label: 'Perguruan Tinggi', value: PROFILE.university },
  { label: 'Program Studi', value: PROFILE.major },
  { label: 'Semester', value: PROFILE.semester },
  { label: 'Fokus Keahlian', value: PROFILE.focus },
  { label: 'Lokasi', value: PROFILE.location },
  { label: 'Status', value: PROFILE.availability },
];

export function About({ standalone = false }) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className={`${
        standalone
          ? 'pt-24 pb-12 sm:pt-28 sm:pb-14 lg:pt-28 lg:pb-16'
          : 'py-12 sm:py-14 lg:py-16'
      } bg-[#0C0E10] border-b border-[#262B33]`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <SectionHeader
          eyebrow="TENTANG SAYA"
          title="Latar Belakang & Cara Kerja"
          description="Mahasiswa Teknologi Informasi semester 5 yang fokus mengembangkan aplikasi web Full Stack dari perancangan data hingga antarmuka."
        />

        {/* Open Editorial Two-Column Bio & Hairline Specification List */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-start">
          {/* Narrative Biography */}
          <Reveal className="lg:col-span-7 space-y-3.5 sm:space-y-4 min-w-0">
            <h3
              id="about-heading"
              className="font-display text-lg sm:text-xl font-medium text-[#F3F4F2] leading-snug"
            >
              {ABOUT_CONTENT.lead}
            </h3>

            <div className="space-y-3 text-[#A1A7B0] text-sm sm:text-[0.95rem] leading-relaxed">
              {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          {/* Open Hairline Profile Spec List (no heavy enclosing card) */}
          <Reveal delay={0.06} className="lg:col-span-5 min-w-0">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6E7580] pb-2.5 border-b border-[#262B33]">
              Ringkasan Profil
            </p>
            <dl className="divide-y divide-[#262B33] border-b border-[#262B33]">
              {PROFILE_SPECS.map((row) => (
                <div
                  key={row.label}
                  className="py-2.5 flex flex-col gap-0.5 sm:grid sm:grid-cols-12 sm:gap-3 sm:items-baseline"
                >
                  <dt className="sm:col-span-4 font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-[#6E7580]">
                    {row.label}
                  </dt>
                  <dd className="sm:col-span-8 text-sm text-[#F3F4F2] font-medium break-words">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        {/* Open 3-Column Hairline Principles Strip (no nested boxes) */}
        <div className="mt-8 pt-7 sm:mt-10 sm:pt-8 border-t border-[#262B33] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {ABOUT_CONTENT.principles.map((item, idx) => (
            <Reveal key={item.code} delay={idx * 0.05} className="min-w-0">
              <div className="flex items-center gap-2.5 mb-2">
                <span className="font-mono text-xs text-[#67B7B2]">
                  {item.code}
                </span>
                <span className="h-px w-8 bg-[#D97745]" aria-hidden="true" />
              </div>
              <h4 className="font-display text-base font-semibold text-[#F3F4F2]">
                {item.title}
              </h4>
              <p className="mt-1.5 text-sm text-[#A1A7B0] leading-relaxed">
                {item.detail}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
