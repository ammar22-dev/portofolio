import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Code2, GraduationCap, Lock, Mail } from 'lucide-react';
import { RouteLink } from '../context/RouterContext';
import { PROFILE, PROJECTS, TECH_STACK } from '../data/portfolioData';
import { ProjectModal } from './ProjectModal';
import { Reveal } from './Reveal';

const FEATURED_PREVIEW = PROJECTS.slice(0, 2);
const TOTAL_TECH_COUNT = TECH_STACK.reduce((sum, group) => sum + group.items.length, 0);

export function HomeHighlights() {
  const [activeProject, setActiveProject] = useState(null);

  return (
    <section
      aria-label="Ringkasan Portofolio"
      className="py-12 sm:py-14 bg-[#13161A]/65"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Top Bar: Featured Projects Preview Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
          <div>
            <p className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#67B7B2] uppercase mb-1.5">
              PROYEK UNGGULAN
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#F3F4F2] tracking-tight">
              Karya Terbaru
            </h2>
          </div>

          <RouteLink
            to="/proyek"
            className="group inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#D97745] hover:text-[#E58856] transition-colors shrink-0"
          >
            <span>Lihat Semua Proyek ({PROJECTS.length})</span>
            <ArrowRight
              className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </RouteLink>
        </div>

        {/* 2 Featured Project Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {FEATURED_PREVIEW.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 0.05} className="min-w-0">
              <article className="group h-full bg-[#191D23] border border-[#262B33] hover:border-[#373E4A] hover:-translate-y-0.5 hover:shadow-xl hover:shadow-black/30 rounded-xl overflow-hidden flex flex-col transition-all duration-300">
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  aria-label={`Buka studi kasus untuk ${project.name}`}
                  className="block w-full bg-[#0C0E10] border-b border-[#262B33] p-2.5 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#67B7B2]"
                >
                  <div className="overflow-hidden rounded-lg border border-[#262B33]">
                    <img
                      src={project.screenshot}
                      alt={`Tangkapan layar aplikasi ${project.name}`}
                      className="w-full h-auto block transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    />
                  </div>
                </button>

                <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between min-w-0">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#67B7B2]">
                        {project.category}
                      </span>
                      <span className="font-mono text-[11px] text-[#6E7580]">
                        {project.year}
                      </span>
                    </div>
                    <h3 className="font-display text-base sm:text-lg font-semibold text-[#F3F4F2] leading-snug">
                      {project.name}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#A1A7B0] leading-relaxed line-clamp-2">
                      {project.shortDescription}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#262B33] flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="group/btn inline-flex items-center gap-1.5 py-1 text-xs font-mono uppercase tracking-wider font-medium text-[#67B7B2] hover:text-[#F3F4F2] transition-colors cursor-pointer"
                    >
                      <span>Studi Kasus</span>
                      <ArrowUpRight
                        className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </button>
                    {project.repoVisibility === 'private' && (
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#6E7580]">
                        <Lock className="w-3 h-3 text-[#67B7B2]" aria-hidden="true" />
                        <span>Private Repo</span>
                      </span>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Compact Quick-Jump Cards to Other Pages */}
        <div className="mt-8 pt-7 border-t border-[#262B33] grid grid-cols-1 md:grid-cols-3 gap-4">
          <RouteLink
            to="/proyek"
            className="group p-4 rounded-xl bg-[#0C0E10]/70 border border-[#262B33] hover:border-[#67B7B2]/50 transition-all duration-200 flex items-start gap-3.5"
          >
            <div className="w-9 h-9 rounded-lg bg-[#191D23] border border-[#262B33] flex items-center justify-center shrink-0">
              <Code2 className="w-4 h-4 text-[#67B7B2]" aria-hidden="true" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <p className="font-display text-sm font-semibold text-[#F3F4F2] group-hover:text-[#67B7B2] transition-colors">
                  Semua Proyek
                </p>
                <ArrowRight className="w-3.5 h-3.5 text-[#6E7580] group-hover:text-[#67B7B2] group-hover:translate-x-0.5 transition-all" aria-hidden="true" />
              </div>
              <p className="mt-1 text-xs text-[#A1A7B0] leading-relaxed">
                {PROJECTS.length} aplikasi web nyata lengkap dengan 21 tampilan layar & filter kategori.
              </p>
            </div>
          </RouteLink>

          <RouteLink
            to="/tentang"
            className="group p-4 rounded-xl bg-[#0C0E10]/70 border border-[#262B33] hover:border-[#67B7B2]/50 transition-all duration-200 flex items-start gap-3.5"
          >
            <div className="w-9 h-9 rounded-lg bg-[#191D23] border border-[#262B33] flex items-center justify-center shrink-0">
              <GraduationCap className="w-4 h-4 text-[#67B7B2]" aria-hidden="true" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <p className="font-display text-sm font-semibold text-[#F3F4F2] group-hover:text-[#67B7B2] transition-colors">
                  Tentang & Keahlian
                </p>
                <ArrowRight className="w-3.5 h-3.5 text-[#6E7580] group-hover:text-[#67B7B2] group-hover:translate-x-0.5 transition-all" aria-hidden="true" />
              </div>
              <p className="mt-1 text-xs text-[#A1A7B0] leading-relaxed">
                {TOTAL_TECH_COUNT} teknologi, pendidikan {PROFILE.universityShort}, dan alur kerja.
              </p>
            </div>
          </RouteLink>

          <RouteLink
            to="/kontak"
            className="group p-4 rounded-xl bg-[#0C0E10]/70 border border-[#262B33] hover:border-[#D97745]/60 transition-all duration-200 flex items-start gap-3.5"
          >
            <div className="w-9 h-9 rounded-lg bg-[#191D23] border border-[#262B33] flex items-center justify-center shrink-0">
              <Mail className="w-4 h-4 text-[#D97745]" aria-hidden="true" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <p className="font-display text-sm font-semibold text-[#F3F4F2] group-hover:text-[#D97745] transition-colors">
                  Hubungi Saya
                </p>
                <ArrowRight className="w-3.5 h-3.5 text-[#6E7580] group-hover:text-[#D97745] group-hover:translate-x-0.5 transition-all" aria-hidden="true" />
              </div>
              <p className="mt-1 text-xs text-[#A1A7B0] leading-relaxed">
                Terbuka untuk magang Web Developer, kolaborasi proyek, dan diskusi teknis.
              </p>
            </div>
          </RouteLink>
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
