import { RouteLink } from '../context/RouterContext';
import { PROCESS_STEPS } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function DevProcess() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="py-14 sm:py-18 bg-[var(--surface-band)] transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <SectionHeader
          as="h2"
          id="process-heading"
          index="04"
          eyebrow="Alur Kerja"
          title="Dari Perencanaan Hingga Deployment"
          description="Tujuh tahapan pengembangan yang saya terapkan agar struktur data, logika backend, dan antarmuka tetap terkendali."
        />

        {/* Balanced 4x2 Editorial Grid (7 real stages + 1 quiet closing CTA) */}
        <Reveal className="border-t border-[var(--border-subtle)] pt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8">
          {PROCESS_STEPS.map((stage) => (
            <div
              key={stage.step}
              className="min-w-0 flex flex-col justify-between pb-6 sm:pb-0 border-b border-[var(--border-subtle)] sm:border-b-0"
            >
              <div>
                <div className="flex items-center gap-2.5 mb-2.5">
                  <span className="font-mono text-xs font-medium text-[var(--accent-text)]">
                    {stage.step}
                  </span>
                  <span className="h-px flex-1 bg-[var(--border-subtle)]" aria-hidden="true" />
                </div>

                <h3 className="font-display text-base font-semibold text-[var(--ink-primary)]">
                  {stage.title}
                </h3>

                <p className="mt-1.5 text-sm text-[var(--ink-secondary)] leading-relaxed">
                  {stage.summary}
                </p>

                {stage.example && (
                  <p className="mt-2 text-xs text-[var(--ink-muted)] leading-relaxed">
                    {stage.example}
                  </p>
                )}
              </div>

              <div className="mt-3.5 flex flex-wrap gap-1.5">
                {stage.tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-2 py-0.5 rounded-md font-mono text-xs text-[var(--ink-tag)] bg-[var(--surface-card)] border border-[var(--border-subtle)]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          ))}

          {/* 8th Cell: Closing Collaboration Prompt balancing the 4x2 desktop grid */}
          <div className="min-w-0 rounded-xl bg-[var(--surface-card)] border border-[var(--border-subtle)] editorial-card p-5 flex flex-col justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-[var(--ink-muted)]">
                Siap Kolaborasi
              </p>
              <p className="mt-2 font-display text-base font-semibold text-[var(--ink-primary)] leading-snug">
                Butuh bantuan membangun aplikasi web?
              </p>
              <p className="mt-1.5 text-sm text-[var(--ink-secondary)] leading-relaxed">
                Terbuka untuk magang Web Developer, proyek bersama, maupun pengembangan sistem internal.
              </p>
            </div>
            <RouteLink
              to="/kontak"
              className="min-h-[44px] inline-flex items-center justify-center px-4 py-2 rounded-lg text-sm font-semibold bg-[var(--accent-primary)] text-[var(--accent-on-primary)] hover:bg-[var(--accent-primary-hover)] active:scale-[0.98] transition-all duration-150"
            >
              Diskusikan Proyek
            </RouteLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
