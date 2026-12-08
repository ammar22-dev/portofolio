import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Layers,
  Lock,
  Mail,
  Wrench,
  X,
} from 'lucide-react';
import { RouteLink } from '../context/RouterContext';
import { GithubIcon } from './SocialIcons';

export function ProjectModal({ project, onClose }) {
  const [shotIndex, setShotIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!project) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  const shots =
    project?.screenshots && project.screenshots.length > 0
      ? project.screenshots
      : project
        ? [
            {
              label: 'Preview',
              src: project.screenshot,
              caption: '',
            },
          ]
        : [];

  const safeIndex = shotIndex < shots.length ? shotIndex : 0;
  const currentShot = shots[safeIndex];
  const hasMultipleShots = shots.length > 1;

  const handlePrev = () => {
    setShotIndex((prev) => (prev === 0 ? shots.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setShotIndex((prev) => (prev + 1) % shots.length);
  };

  return (
    <AnimatePresence>
      {project && currentShot && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-6 bg-[#0C0E10]/82 backdrop-blur-xs"
          onClick={onClose}
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-4xl max-h-[92dvh] sm:max-h-[90vh] overflow-y-auto bg-[#13161A] border border-[#373E4A] rounded-xl shadow-2xl shadow-black/60"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Sticky Header */}
            <div className="sticky top-0 z-10 px-4 py-3 sm:px-6 sm:py-4 bg-[#13161A]/96 backdrop-blur-sm border-b border-[#262B33] flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#67B7B2] px-2.5 py-1 rounded-md bg-[#191D23] border border-[#262B33] shrink-0">
                  Studi Kasus
                </span>
                <span className="font-mono text-[11px] sm:text-xs text-[#A1A7B0] truncate">
                  {project.type} · {project.year}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup studi kasus"
                className="inline-flex items-center justify-center w-10 h-10 sm:w-9 sm:h-9 rounded-lg bg-[#191D23] border border-[#262B33] text-[#A1A7B0] hover:text-[#F3F4F2] hover:border-[#67B7B2] active:scale-95 transition-all duration-200 shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-4 sm:p-8 space-y-6 sm:space-y-8">
              {/* Title & Description */}
              <div>
                <h3
                  id="case-study-title"
                  className="font-display text-xl sm:text-3xl font-bold text-[#F3F4F2] tracking-tight leading-snug"
                >
                  {project.name}
                </h3>
                <p className="mt-2.5 sm:mt-3 text-[#A1A7B0] text-sm sm:text-base leading-relaxed">
                  {project.shortDescription}
                </p>
              </div>

              {/* High-Res Screenshot & Smooth Gallery */}
              <div className="space-y-3">
                {hasMultipleShots && (
                  <div className="flex flex-wrap items-center justify-between gap-2.5">
                    <div
                      role="tablist"
                      aria-label="Pilih tampilan layar"
                      className="inline-flex flex-wrap items-center gap-1.5"
                    >
                      {shots.map((shot, idx) => {
                        const isSelected = idx === safeIndex;
                        return (
                          <button
                            key={shot.label}
                            type="button"
                            role="tab"
                            aria-selected={isSelected}
                            onClick={() => setShotIndex(idx)}
                            className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-mono uppercase tracking-wider border transition-all duration-200 cursor-pointer ${
                              isSelected
                                ? 'bg-[#D97745] text-[#0C0E10] font-semibold border-[#D97745] shadow-sm'
                                : 'bg-[#0C0E10] text-[#A1A7B0] border-[#262B33] hover:text-[#F3F4F2] hover:border-[#373E4A]'
                            }`}
                          >
                            {shot.label}
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={handlePrev}
                        aria-label="Tampilan sebelumnya"
                        className="w-9 h-9 rounded-lg bg-[#0C0E10] border border-[#262B33] hover:border-[#67B7B2] text-[#A1A7B0] hover:text-[#F3F4F2] active:scale-95 flex items-center justify-center transition-all duration-200 cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNext}
                        aria-label="Tampilan berikutnya"
                        className="w-9 h-9 rounded-lg bg-[#0C0E10] border border-[#262B33] hover:border-[#67B7B2] text-[#A1A7B0] hover:text-[#F3F4F2] active:scale-95 flex items-center justify-center transition-all duration-200 cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}

                <div className="rounded-xl overflow-hidden border border-[#262B33] bg-[#0C0E10]">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={currentShot.src}
                      src={currentShot.src}
                      alt={`Tangkapan layar antarmuka ${project.name} — ${currentShot.label}`}
                      initial={prefersReducedMotion ? false : { opacity: 0.25 }}
                      animate={{ opacity: 1 }}
                      exit={prefersReducedMotion ? undefined : { opacity: 0.25 }}
                      transition={{ duration: 0.2, ease: 'easeOut' }}
                      className="w-full h-auto block"
                    />
                  </AnimatePresence>
                </div>

                {currentShot.caption && (
                  <p className="text-xs sm:text-sm text-[#A1A7B0] leading-relaxed">
                    {currentShot.caption}
                  </p>
                )}
              </div>

              {/* Problem & Architecture Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
                <div className="p-5 rounded-xl bg-[#191D23] border border-[#262B33]">
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[#67B7B2] mb-2.5">
                    <Wrench className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Masalah yang Diselesaikan</span>
                  </div>
                  <p className="text-sm text-[#A1A7B0] leading-relaxed">
                    {project.problem}
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-[#191D23] border border-[#262B33]">
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[#67B7B2] mb-2.5">
                    <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Arsitektur Teknis</span>
                  </div>
                  <p className="text-sm text-[#A1A7B0] leading-relaxed">
                    {project.architecture}
                  </p>
                </div>
              </div>

              {/* Main Features */}
              <div>
                <h4 className="font-mono text-xs uppercase tracking-[0.14em] text-[#67B7B2] mb-3.5">
                  Fitur Utama
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {project.features.map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 p-3.5 rounded-lg bg-[#0C0E10] border border-[#262B33] text-sm text-[#F3F4F2] leading-relaxed"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-[#67B7B2] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Stack & Direct Links */}
              <div className="pt-6 border-t border-[#262B33] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6E7580] mb-2">
                    Stack Teknologi
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md text-xs font-mono text-[#F3F4F2] bg-[#191D23] border border-[#262B33]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 shrink-0">
                  {project.repoVisibility === 'private' ? (
                    <>
                      <span className="min-h-[42px] inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-lg text-xs font-mono uppercase tracking-wider bg-[#0C0E10] text-[#A1A7B0] border border-[#262B33]">
                        <Lock className="w-3.5 h-3.5 text-[#67B7B2]" aria-hidden="true" />
                        <span>Repositori Privat</span>
                      </span>
                      <RouteLink
                        to="/kontak"
                        onClick={onClose}
                        className="min-h-[42px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold bg-[#D97745] text-[#0C0E10] hover:bg-[#E58856] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
                      >
                        <Mail className="w-4 h-4" aria-hidden="true" />
                        <span>Minta Demo</span>
                      </RouteLink>
                    </>
                  ) : (
                    project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[42px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-[#191D23] text-[#F3F4F2] border border-[#262B33] hover:border-[#67B7B2] hover:text-[#67B7B2] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
                      >
                        <GithubIcon className="w-4 h-4" />
                        <span>Repositori GitHub</span>
                      </a>
                    )
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[42px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold bg-[#D97745] text-[#0C0E10] hover:bg-[#E58856] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
                    >
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
