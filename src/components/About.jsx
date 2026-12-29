import { useSmoothScroll } from '../context/useSmoothScroll';
import { ABOUT_CONTENT, PROFILE } from '../data/portfolioData';
import { FullStackLayers3D } from './FullStackLayers3D';
import { GsapStaggerGroup } from './GsapEffects';
import { HairlineDraw, MaskLine, ScrollIlluminatedText } from './MotionPrimitives';
import { Reveal } from './Reveal';

const ABOUT_JUMP_LINKS = [
  { code: '01', label: 'Profil & Prinsip', target: '#about' },
  { code: '02', label: 'Teknologi', target: '#stack' },
  { code: '03', label: 'Pendidikan', target: '#education' },
  { code: '04', label: 'Alur Kerja', target: '#process' },
];

const IDENTITY_DOSSIER = [
  { label: 'Nama', value: PROFILE.name, fullWidth: true },
  { label: 'Peran', value: PROFILE.role },
  { label: 'Domisili', value: PROFILE.location },
  { label: 'Program Studi', value: `${PROFILE.major} · ${PROFILE.semester}` },
  { label: 'Status', value: PROFILE.availability },
  { label: 'Perguruan Tinggi', value: PROFILE.university, fullWidth: true },
];

export function About({ standalone = false }) {
  const { scrollToTarget } = useSmoothScroll();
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
              Dari merancang struktur database sampai merapikan tampilan di layar HP dan desktop.
            </p>
          </div>

          {/* Scannable 4-Section Jump Strip for /tentang so visitors immediately grasp page structure */}
          {standalone && (
            <nav
              aria-label="Daftar isi halaman Tentang"
              className="mt-6 flex flex-nowrap overflow-x-auto no-scrollbar sm:flex-wrap items-center gap-x-6 gap-y-1"
            >
              {ABOUT_JUMP_LINKS.map((item) => (
                <button
                  key={item.target}
                  type="button"
                  onClick={() => scrollToTarget(item.target, { offset: -72, duration: 0.9 })}
                  className="min-h-[44px] inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[var(--ink-secondary)] hover:text-[var(--accent-text)] whitespace-nowrap shrink-0 transition-colors"
                >
                  <span className="font-mono text-[11px] text-[var(--accent-text)]">
                    {item.code}
                  </span>
                  <span>{item.label}</span>
                </button>
              ))}
            </nav>
          )}
        </div>

        {/* Editorial Split: Open Identity Column (left 4) + Narrative Bio & Principles (right 8) */}
        <HairlineDraw onMount={standalone} />
        <div className="pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Sticky Open Editorial Identity Column (Zero heavy inverted box) */}
          <Reveal className="lg:col-span-4 min-w-0 lg:sticky lg:top-24 lg:border-r lg:border-[var(--border-subtle)] lg:pr-8">
            <div>
              {/* Frameless Studio Cutout Portrait Header (Soft Spotlight Behind Portrait) */}
              <div className="flex items-end gap-4 pb-5 border-b border-[var(--border-subtle)]">
                <div className="relative w-18 h-22 shrink-0 flex items-end justify-center">
                  <div
                    aria-hidden="true"
                    className="portrait-studio-spotlight pointer-events-none absolute -inset-2 z-0"
                  />
                  <img
                    src={PROFILE.photo}
                    alt={PROFILE.photoAlt}
                    width={PROFILE.photoWidth}
                    height={PROFILE.photoHeight}
                    loading="lazy"
                    decoding="async"
                    className="portrait-cutout relative z-10 w-full h-full object-cover object-top block"
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-display text-base font-bold text-[var(--ink-primary)] leading-snug truncate">
                    {PROFILE.shortName}
                  </p>
                  <p className="text-xs text-[var(--ink-secondary)] truncate">
                    {PROFILE.major} · {PROFILE.semester}
                  </p>
                  <span className="mt-1 inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--accent-text)] font-semibold">
                    <span
                      className="inline-block w-1.5 h-1.5 rounded-full bg-[var(--status-success)]"
                      aria-hidden="true"
                    />
                    <span>Terbuka Magang</span>
                  </span>
                </div>
              </div>
              <dl className="grid grid-cols-2 lg:grid-cols-1 gap-x-4 gap-y-3 pt-4 lg:pt-0 lg:gap-0 lg:divide-y lg:divide-[var(--border-subtle)]">
                {IDENTITY_DOSSIER.map((row) => (
                  <div
                    key={row.label}
                    className={`${
                      row.fullWidth ? 'col-span-2 lg:col-span-1' : 'min-w-0'
                    } lg:py-3 lg:first:pt-4 lg:last:pb-0`}
                  >
                    <dt className="text-[11px] sm:text-xs font-mono text-[var(--ink-muted)]">
                      {row.label}
                    </dt>
                    <dd className="mt-0.5 text-xs sm:text-sm font-medium text-[var(--ink-primary)] leading-snug">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>

          {/* Right Narrative Column + Horizontal 3-Column Principles */}
          <div className="lg:col-span-8 min-w-0">
            <div className="space-y-4">
              <LeadHeading className="font-display text-xl sm:text-2xl lg:text-[1.65rem] font-semibold text-[var(--ink-primary)] leading-snug max-w-3xl">
                <ScrollIlluminatedText text={ABOUT_CONTENT.lead} />
              </LeadHeading>

              <Reveal className="space-y-4 text-[var(--ink-secondary)] text-sm sm:text-base leading-relaxed max-w-3xl">
                {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </Reveal>
            </div>

            {/* Interactive 3D Isometric Full-Stack Layers */}
            <div data-cursor="Pilih Layer">
              <FullStackLayers3D />
            </div>

            {/* Principles Band underneath Biography */}
            <div className="mt-12 pt-9 border-t border-[var(--border-subtle)]">
              <p className="font-mono text-xs text-[var(--ink-muted)] mb-6">
                Prinsip Kerja
              </p>
              <GsapStaggerGroup
                y={24}
                stagger={0.09}
                className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8"
              >
                {ABOUT_CONTENT.principles.map((item) => (
                  <div key={item.code} className="min-w-0">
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
                  </div>
                ))}
              </GsapStaggerGroup>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
