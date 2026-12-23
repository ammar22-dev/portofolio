import { ABOUT_CONTENT, PROFILE } from '../data/portfolioData';
import { MaskLine } from './MotionPrimitives';
import { Reveal } from './Reveal';

const IDENTITY_DOSSIER = [
  { label: 'Nama', value: PROFILE.name },
  { label: 'Peran', value: PROFILE.role },
  { label: 'Perguruan Tinggi', value: PROFILE.university },
  { label: 'Program Studi', value: `${PROFILE.major} · ${PROFILE.semester}` },
  { label: 'Domisili', value: PROFILE.location },
  { label: 'Status', value: PROFILE.availability },
];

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
      } bg-[var(--surface-ground)] border-b border-[var(--border-subtle)] transition-colors duration-200`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="mb-8 sm:mb-10">
          <div className="flex items-center gap-2.5 mb-3">
            <span className="font-mono text-xs text-[var(--accent-text)] font-medium">01</span>
            <span className="h-px w-6 bg-[var(--accent-primary)]" aria-hidden="true" />
            <span className="text-xs font-medium text-[var(--ink-secondary)]">
              Tentang Saya
            </span>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
            {standalone ? (
              <h1
                id="about-heading"
                className="font-display text-[clamp(2rem,4.6vw,3.6rem)] font-bold text-[var(--ink-primary)] tracking-[-0.035em] leading-[1.04]"
              >
                <MaskLine onMount>
                  Latar Belakang &{' '}
                  <span
                    style={{ fontFamily: 'var(--font-serif)' }}
                    className="italic font-normal text-[var(--accent-text)] tracking-normal"
                  >
                    Cara Kerja
                  </span>
                </MaskLine>
              </h1>
            ) : (
              <h2
                id="about-heading"
                className="font-display text-[clamp(1.6rem,3vw,2.35rem)] font-bold text-[var(--ink-primary)] tracking-[-0.03em] leading-[1.08]"
              >
                Latar Belakang & Cara Kerja
              </h2>
            )}
            <p className="text-[var(--ink-secondary)] text-sm sm:text-[0.95rem] max-w-lg leading-relaxed">
              Fokus mengembangkan aplikasi web Full Stack dari perancangan basis data hingga antarmuka responsif.
            </p>
          </div>
        </div>

        {/* Editorial Split: Compact Identity Dossier (left 4) + Narrative Bio & Principles (right 8) */}
        <div className="border-t border-[var(--border-subtle)] pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Sticky High-Contrast Inverted Identity Spec Card */}
          <Reveal className="lg:col-span-4 min-w-0 lg:sticky lg:top-24">
            <div className="rounded-2xl bg-[var(--surface-invert)] text-[var(--ink-on-invert)] border border-[var(--border-invert)] p-5 sm:p-6">
              {/* Transparent Cutout Portrait Header (no box background behind photo) */}
              <div className="flex items-end gap-3.5 pb-4 border-b border-[var(--border-invert)]">
                <div className="w-16 h-20 shrink-0 overflow-hidden flex items-end justify-center">
                  <img
                    src={PROFILE.photo}
                    alt={PROFILE.photoAlt}
                    width={PROFILE.photoWidth}
                    height={PROFILE.photoHeight}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top block"
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-display text-base font-bold text-[var(--ink-on-invert)] leading-snug truncate">
                    {PROFILE.shortName}
                  </p>
                  <p className="text-xs text-[var(--ink-on-invert-secondary)] truncate">
                    {PROFILE.major} · {PROFILE.semester}
                  </p>
                  <span className="mt-1 inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--accent-on-invert)] font-semibold">
                    <span
                      className="inline-block w-1.5 h-1.5 rounded-full bg-[var(--accent-on-invert)]"
                      aria-hidden="true"
                    />
                    <span>Terbuka Magang</span>
                  </span>
                </div>
              </div>
              <dl className="divide-y divide-[var(--border-invert)]">
                {IDENTITY_DOSSIER.map((row) => (
                  <div key={row.label} className="py-3 first:pt-3.5 last:pb-0">
                    <dt className="text-xs text-[var(--ink-on-invert-muted)]">
                      {row.label}
                    </dt>
                    <dd className="mt-0.5 text-sm font-medium text-[var(--ink-on-invert)] leading-snug">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>

          {/* Right Narrative Column + Horizontal 3-Column Principles */}
          <div className="lg:col-span-8 min-w-0">
            <Reveal className="space-y-4">
              <LeadHeading className="font-display text-xl sm:text-2xl font-semibold text-[var(--ink-primary)] leading-snug max-w-3xl">
                {ABOUT_CONTENT.lead}
              </LeadHeading>

              <div className="space-y-4 text-[var(--ink-secondary)] text-sm sm:text-base leading-relaxed max-w-3xl">
                {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            {/* Principles Band underneath Biography */}
            <div className="mt-10 pt-8 border-t border-[var(--border-subtle)]">
              <p className="text-xs font-medium text-[var(--ink-muted)] mb-5">
                Prinsip Kerja
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
                {ABOUT_CONTENT.principles.map((item, idx) => (
                  <Reveal key={item.code} delay={idx * 0.05} className="min-w-0">
                    <div className="flex items-center gap-2.5 mb-2">
                      <span className="font-mono text-xs text-[var(--accent-text)]">
                        {item.code}
                      </span>
                      <span className="h-px flex-1 bg-[var(--border-subtle)]" aria-hidden="true" />
                    </div>
                    <PrincipleHeading className="font-display text-base font-semibold text-[var(--ink-primary)] leading-snug">
                      {item.title}
                    </PrincipleHeading>
                    <p className="mt-1.5 text-sm text-[var(--ink-secondary)] leading-relaxed">
                      {item.detail}
                    </p>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
