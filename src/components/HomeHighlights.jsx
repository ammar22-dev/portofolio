import { useState } from 'react';
import { ArrowUpRight, Lock } from 'lucide-react';
import { RouteLink } from '../context/RouterContext';
import { PROFILE, PROJECTS, TECH_STACK } from '../data/portfolioData';
import { SpotlightCard } from './MotionPrimitives';
import { ProjectModal } from './ProjectModal';
import { Reveal } from './Reveal';

const LEAD_PROJECT = PROJECTS.find((p) => p.featured) || PROJECTS[0];
const SECONDARY_PROJECT = PROJECTS.find((p) => p.id !== LEAD_PROJECT.id) || PROJECTS[1];
const TOTAL_TECH_COUNT = TECH_STACK.reduce((sum, group) => sum + group.items.length, 0);
const TOTAL_SCREENSHOTS = PROJECTS.reduce(
  (sum, project) => sum + (project.screenshots?.length || 1),
  0
);

const DIRECTORY_LINKS = [
  {
    code: '01',
    to: '/proyek',
    title: 'Semua Proyek',
    summary: `${PROJECTS.length} studi kasus aplikasi web lengkap dengan ${TOTAL_SCREENSHOTS} tampilan layar.`,
  },
  {
    code: '02',
    to: '/tentang',
    title: 'Tentang & Keahlian',
    summary: `Latar belakang, ${TOTAL_TECH_COUNT} teknologi utama, dan pendidikan di ${PROFILE.universityShort}.`,
  },
  {
    code: '03',
    to: '/kontak',
    title: 'Hubungi Saya',
    summary: 'Diskusi proyek web, kolaborasi, atau kirim pesan langsung via email.',
  },
];

export function HomeHighlights() {
  const [activeProject, setActiveProject] = useState(null);

  return (
    <section
      aria-label="Ringkasan Portofolio"
      className="py-14 sm:py-18 lg:py-20 bg-[#13161A]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Top Bar: Featured Projects Preview Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <span className="font-mono text-xs text-[#8A929F]">01</span>
              <span className="h-px w-6 bg-[#D97745]" aria-hidden="true" />
              <span className="text-xs font-medium text-[#A9B0BA]">
                Proyek Pilihan
              </span>
            </div>
            <h2 className="font-display text-[clamp(1.45rem,2.6vw,1.95rem)] font-semibold text-[#F3F4F2] tracking-tight">
              Karya Terbaru
            </h2>
          </div>

          <RouteLink
            to="/proyek"
            className="inline-flex items-center min-h-[44px] px-3 -mx-3 sm:mx-0 rounded-lg text-sm font-medium text-[#D97745] hover:text-[#E58856] active:bg-[#191D23] transition-colors shrink-0"
          >
            Lihat semua proyek ({PROJECTS.length})
          </RouteLink>
        </div>

        {/* Asymmetric Featured Split: Lead Project (7 cols) + Secondary Project (5 cols) */}
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
            {[
              { project: LEAD_PROJECT, spanClass: 'lg:col-span-7', isLead: true },
              { project: SECONDARY_PROJECT, spanClass: 'lg:col-span-5', isLead: false },
            ].map(({ project, spanClass, isLead }) => (
              <SpotlightCard
                as="article"
                key={project.id}
                className={`${spanClass} group bg-[#191D23] border border-[#262B33] hover:border-[#373E4A] rounded-xl overflow-hidden flex flex-col transition-colors duration-200`}
              >
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  aria-label={`Buka studi kasus untuk ${project.name}`}
                  className="block w-full bg-[#0C0E10] border-b border-[#262B33] p-3 text-left"
                >
                  <div className={`overflow-hidden rounded-lg border border-[#262B33] bg-[#0C0E10] ${project.aspectClass}`}>
                    <img
                      src={project.screenshot}
                      alt={`Tangkapan layar aplikasi ${project.name}`}
                      width={project.imageWidth}
                      height={project.imageHeight}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover block transition-transform duration-300 ease-out group-hover:scale-[1.015]"
                    />
                  </div>
                </button>

                <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between min-w-0">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-medium text-[#A9B0BA]">
                        {isLead ? 'Proyek Utama · ' : ''}
                        {project.category}
                      </span>
                      <span className="font-mono text-xs text-[#8A929F]">
                        {project.year}
                      </span>
                    </div>
                    <h3 className="font-display text-lg sm:text-xl font-semibold text-[#F3F4F2] leading-snug">
                      {project.name}
                    </h3>
                    <p
                      className={`mt-2 text-sm text-[#A9B0BA] leading-relaxed ${
                        isLead ? 'line-clamp-3' : 'line-clamp-2'
                      }`}
                    >
                      {project.shortDescription}
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-[#262B33] flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="group/btn inline-flex items-center gap-1.5 min-h-[44px] px-2 -ml-2 rounded-lg text-sm font-medium text-[#F3F4F2] hover:text-[#D97745] active:bg-[#0C0E10]/50 transition-colors"
                    >
                      <span>Buka Studi Kasus</span>
                      <ArrowUpRight
                        className="w-4 h-4 text-[#D97745] transition-transform duration-150 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </button>
                    {project.repoVisibility === 'private' && (
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#8A929F]">
                        <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Private</span>
                      </span>
                    )}
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </Reveal>

        {/* Open Hairline Indexed Directory Strip (replaces 3 uniform boxed quick-jump cards) */}
        <div className="mt-10 pt-8 border-t border-[#262B33] grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {DIRECTORY_LINKS.map((item, idx) => (
            <Reveal key={item.to} delay={idx * 0.04}>
              <RouteLink
                to={item.to}
                className="group block min-h-[44px] py-2 rounded-lg active:opacity-80 transition-opacity"
              >
                <div className="flex items-center gap-2.5 mb-2">
                  <span className="font-mono text-xs text-[#8A929F] group-hover:text-[#D97745] transition-colors">
                    {item.code}
                  </span>
                  <span
                    className="h-px flex-1 bg-[#262B33] group-hover:bg-[#D97745]/70 transition-colors"
                    aria-hidden="true"
                  />
                </div>
                <p className="font-display text-base font-semibold text-[#F3F4F2] group-hover:text-[#D97745] transition-colors">
                  {item.title}
                </p>
                <p className="mt-1.5 text-sm text-[#A9B0BA] leading-relaxed">
                  {item.summary}
                </p>
              </RouteLink>
            </Reveal>
          ))}
        </div>
      </div>

      <ProjectModal
        key={activeProject?.id || 'closed'}
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
