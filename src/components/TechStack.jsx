import { ArrowUpRight } from 'lucide-react';
import { RouteLink } from '../context/RouterContext';
import { useTheme } from '../context/useTheme';
import { TECH_STACK } from '../data/portfolioData';
import { GsapStaggerGroup } from './GsapEffects';
import { HairlineDraw } from './MotionPrimitives';
import { SectionHeader } from './SectionHeader';
import { TechIcon } from './TechIcons';

/**
 * Concise, scannable 4-layer technology matrix for /tentang.
 * Avoids repeating the full interactive TechExplorer workbench already featured on Home,
 * giving visitors a fast architectural overview of every tool's role.
 */
export function TechStack() {
  const { theme } = useTheme();

  return (
    <section
      id="stack"
      aria-labelledby="stack-heading"
      className="py-14 sm:py-18 bg-[var(--surface-band)] border-b border-[var(--border-subtle)] transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <SectionHeader
          as="h2"
          id="stack-heading"
          index="02"
          eyebrow="Teknologi"
          title="Ringkasan Stack per Lapisan"
          description="Peran masing-masing teknologi dari tampilan depan, logika server, basis data, sampai alat kerja harian."
        />

        <HairlineDraw />

        <div className="pt-8 divide-y divide-[var(--border-subtle)]">
          {TECH_STACK.map((group) => (
            <div
              key={group.id}
              className="py-6 first:pt-0 last:pb-0 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start"
            >
              <div className="lg:col-span-4 min-w-0">
                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono text-xs font-semibold text-[var(--accent-text)]">
                    {group.code}
                  </span>
                  <h3 className="font-display text-lg font-bold text-[var(--ink-primary)]">
                    {group.category}
                  </h3>
                </div>
                <p className="mt-1.5 text-sm text-[var(--ink-secondary)] leading-relaxed">
                  {group.summary}
                </p>
              </div>

              <GsapStaggerGroup
                as="ul"
                y={14}
                stagger={0.045}
                className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5 min-w-0"
              >
                {group.items.map((item) => (
                  <li
                    key={item.name}
                    className="flex items-center gap-3 py-1 min-w-0"
                  >
                    <TechIcon
                      name={item.icon}
                      colored
                      theme={theme}
                      className="w-5 h-5 shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[var(--ink-primary)] leading-tight truncate">
                        {item.name}
                      </p>
                      <p className="text-xs text-[var(--ink-muted)] truncate">
                        {item.role}
                      </p>
                    </div>
                  </li>
                ))}
              </GsapStaggerGroup>
            </div>
          ))}
        </div>

        <div className="mt-8 pt-6 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs sm:text-sm text-[var(--ink-secondary)]">
            Ingin melihat bukti proyek nyata untuk tiap teknologi secara interaktif?
          </p>
          <RouteLink
            to="/proyek"
            className="group min-h-[44px] inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-text)] hover:underline underline-offset-4"
          >
            <span>Lihat Penerapan di Proyek</span>
            <ArrowUpRight
              className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </RouteLink>
        </div>
      </div>
    </section>
  );
}
