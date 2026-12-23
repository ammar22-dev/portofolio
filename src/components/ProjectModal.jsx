import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Layers,
  Lock,
  Mail,
  Maximize2,
  Wrench,
  X,
} from 'lucide-react';
import { RouteLink } from '../context/RouterContext';
import { useSmoothScroll } from '../context/useSmoothScroll';
import { GithubIcon } from './SocialIcons';

const FOCUSABLE_SELECTOR =
  'a[href], button:not(:disabled), textarea:not(:disabled), input:not(:disabled), select:not(:disabled), [tabindex]:not([tabindex="-1"])';

export function ProjectModal({ project, initialShot = 0, onClose }) {
  const [shotIndex, setShotIndex] = useState(initialShot);
  const [zoomOpen, setZoomOpen] = useState(false);
  const { stop, start } = useSmoothScroll();
  const prefersReducedMotion = useReducedMotion();
  const dialogRef = useRef(null);
  const closeBtnRef = useRef(null);
  const zoomCloseRef = useRef(null);
  const tabRefs = useRef([]);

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

  useEffect(() => {
    if (!project) return;

    const previouslyFocused = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    stop();

    const focusTimer = window.requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        if (zoomOpen) {
          setZoomOpen(false);
        } else {
          onClose();
        }
        return;
      }

      if (
        shots.length > 1 &&
        (e.key === 'ArrowRight' || e.key === 'ArrowLeft') &&
        document.activeElement?.getAttribute('role') !== 'tab'
      ) {
        e.preventDefault();
        setShotIndex((prev) =>
          e.key === 'ArrowRight'
            ? (prev + 1) % shots.length
            : (prev - 1 + shots.length) % shots.length
        );
        return;
      }

      if (e.key === 'Tab' && !zoomOpen && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll(FOCUSABLE_SELECTOR)
        ).filter((el) => el.offsetParent !== null);
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey) {
          if (
            document.activeElement === first ||
            !dialogRef.current.contains(document.activeElement)
          ) {
            e.preventDefault();
            last.focus();
          }
        } else if (
          document.activeElement === last ||
          !dialogRef.current.contains(document.activeElement)
        ) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.cancelAnimationFrame(focusTimer);
      document.body.style.overflow = prevOverflow;
      start();
      window.removeEventListener('keydown', handleKeyDown);
      if (previouslyFocused && typeof previouslyFocused.focus === 'function') {
        previouslyFocused.focus();
      }
    };
  }, [project, onClose, shots.length, stop, start, zoomOpen]);

  useEffect(() => {
    if (zoomOpen) {
      window.requestAnimationFrame(() => {
        zoomCloseRef.current?.focus();
      });
    }
  }, [zoomOpen]);

  const safeIndex = shotIndex < shots.length ? shotIndex : 0;
  const currentShot = shots[safeIndex];
  const hasMultipleShots = shots.length > 1;
  const counterText = `${String(safeIndex + 1).padStart(2, '0')} / ${String(
    shots.length
  ).padStart(2, '0')}`;

  const handlePrev = () => {
    setShotIndex((prev) => (prev === 0 ? shots.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setShotIndex((prev) => (prev + 1) % shots.length);
  };

  const handleTabKeyDown = (e, currentIdx) => {
    let nextIdx = null;
    if (e.key === 'ArrowRight') nextIdx = (currentIdx + 1) % shots.length;
    else if (e.key === 'ArrowLeft') nextIdx = (currentIdx - 1 + shots.length) % shots.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = shots.length - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      setShotIndex(nextIdx);
      tabRefs.current[nextIdx]?.focus();
    }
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
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-[60] flex items-center justify-center p-2.5 sm:p-6 bg-[var(--surface-scrim)]"
          onClick={onClose}
        >
          <motion.div
            ref={dialogRef}
            data-lenis-prevent
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.98, y: 8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            style={{ boxShadow: 'var(--dialog-shadow)' }}
            className="relative w-full max-w-4xl max-h-[92dvh] sm:max-h-[90dvh] overflow-y-auto bg-[var(--surface-elevated)] border border-[var(--border-strong)] rounded-xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Sticky Header */}
            <div className="sticky top-0 z-10 px-4 py-3 sm:px-6 sm:py-4 bg-[var(--surface-elevated)] border-b border-[var(--border-subtle)] flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                <span className="text-xs font-medium text-[var(--ink-primary)] px-2.5 py-1 rounded-md bg-[var(--surface-band)] border border-[var(--border-subtle)] shrink-0">
                  Studi Kasus
                </span>
                <span className="font-mono text-xs text-[var(--ink-secondary)] truncate">
                  {project.type} · {project.year}
                </span>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Tutup studi kasus"
                className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[var(--surface-band)] border border-[var(--border-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:border-[var(--border-strong)] active:scale-95 transition-all duration-150 shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-4 sm:p-8 space-y-6 sm:space-y-8">
              {/* Title & Description */}
              <div>
                <h2
                  id="case-study-title"
                  className="font-display text-xl sm:text-3xl font-bold text-[var(--ink-primary)] tracking-tight leading-snug"
                >
                  {project.name}
                </h2>
                <p className="mt-2.5 sm:mt-3 text-[var(--ink-secondary)] text-sm sm:text-base leading-relaxed">
                  {project.shortDescription}
                </p>
              </div>

              {/* Interactive Screenshot Stage + Filmstrip + Fullscreen Inspect */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  {hasMultipleShots ? (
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
                            ref={(el) => {
                              tabRefs.current[idx] = el;
                            }}
                            id={`modal-shot-tab-${idx}`}
                            type="button"
                            role="tab"
                            aria-selected={isSelected}
                            aria-controls="modal-shot-panel"
                            tabIndex={isSelected ? 0 : -1}
                            onClick={() => setShotIndex(idx)}
                            onKeyDown={(e) => handleTabKeyDown(e, idx)}
                            className={`min-h-[44px] px-3.5 py-2 rounded-lg text-xs font-medium border transition-colors duration-150 active:scale-[0.98] ${
                              isSelected
                                ? 'bg-[var(--accent-primary)] text-[var(--accent-on-primary)] font-semibold border-[var(--accent-primary)]'
                                : 'bg-[var(--surface-band)] text-[var(--ink-secondary)] border-[var(--border-subtle)] hover:text-[var(--ink-primary)] hover:border-[var(--border-strong)]'
                            }`}
                          >
                            {shot.label}
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <span className="font-mono text-xs text-[var(--ink-muted)]">
                      Pratinjau Antarmuka
                    </span>
                  )}

                  <div className="flex items-center gap-2">
                    {hasMultipleShots && (
                      <>
                        <span className="font-mono text-xs text-[var(--ink-muted)] mr-1">
                          {counterText}
                        </span>
                        <button
                          type="button"
                          onClick={handlePrev}
                          aria-label="Tampilan sebelumnya"
                          className="w-11 h-11 rounded-lg bg-[var(--surface-band)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] active:scale-95 flex items-center justify-center transition-all duration-150"
                        >
                          <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={handleNext}
                          aria-label="Tampilan berikutnya"
                          className="w-11 h-11 rounded-lg bg-[var(--surface-band)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] active:scale-95 flex items-center justify-center transition-all duration-150"
                        >
                          <ChevronRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </>
                    )}
                    <button
                      type="button"
                      onClick={() => setZoomOpen(true)}
                      aria-label={`Perbesar gambar ${currentShot.label}`}
                      title="Perbesar tampilan layar"
                      className="w-11 h-11 rounded-lg bg-[var(--surface-band)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] active:scale-95 flex items-center justify-center transition-all duration-150"
                    >
                      <Maximize2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* Main Image Stage */}
                <div
                  id="modal-shot-panel"
                  role={hasMultipleShots ? 'tabpanel' : undefined}
                  aria-labelledby={hasMultipleShots ? `modal-shot-tab-${safeIndex}` : undefined}
                  className={`relative rounded-xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--surface-ground)] ${
                    project.aspectClass || 'aspect-[1024/486]'
                  }`}
                >
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={currentShot.src}
                      src={currentShot.src}
                      alt={`Tangkapan layar antarmuka ${project.name} - ${currentShot.label}`}
                      width={project.imageWidth || 1024}
                      height={project.imageHeight || 486}
                      decoding="async"
                      initial={prefersReducedMotion ? false : { opacity: 0.25, x: 8 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={prefersReducedMotion ? undefined : { opacity: 0.25, x: -8 }}
                      transition={{ duration: 0.18, ease: 'easeOut' }}
                      className="w-full h-full object-cover block"
                    />
                  </AnimatePresence>
                </div>

                {/* Visual Thumbnail Filmstrip */}
                {hasMultipleShots && (
                  <div
                    aria-label="Filmstrip tampilan layar"
                    className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
                  >
                    {shots.map((shot, idx) => {
                      const isSelected = idx === safeIndex;
                      return (
                        <button
                          key={`thumb-${shot.label}`}
                          type="button"
                          onClick={() => setShotIndex(idx)}
                          aria-label={`Tampilkan layar ${shot.label}`}
                          aria-pressed={isSelected}
                          className={`group/thumb relative shrink-0 w-24 sm:w-28 rounded-lg overflow-hidden border transition-all duration-150 ${
                            isSelected
                              ? 'border-[var(--accent-primary)] ring-1 ring-[var(--accent-primary)]'
                              : 'border-[var(--border-subtle)] opacity-75 hover:opacity-100 hover:border-[var(--border-strong)]'
                          }`}
                        >
                          <div className="aspect-[1024/486] bg-[var(--surface-ground)]">
                            <img
                              src={shot.src}
                              alt=""
                              aria-hidden="true"
                              width={project.imageWidth || 1024}
                              height={project.imageHeight || 486}
                              loading="lazy"
                              decoding="async"
                              className="w-full h-full object-cover block"
                            />
                          </div>
                          <span className="block px-1.5 py-1 text-[11px] font-mono text-center truncate bg-[var(--surface-band)] text-[var(--ink-primary)] border-t border-[var(--border-subtle)]">
                            {shot.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}

                {currentShot.caption && (
                  <p className="text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed">
                    {currentShot.caption}
                  </p>
                )}
              </div>

              {/* Problem & Architecture Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
                <div className="p-5 rounded-xl bg-[var(--surface-band)] border border-[var(--border-subtle)]">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[var(--ink-primary)] mb-2.5">
                    <Wrench className="w-4 h-4 text-[var(--ink-secondary)]" aria-hidden="true" />
                    <h3>Masalah yang Diselesaikan</h3>
                  </div>
                  <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                    {project.problem}
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-[var(--surface-band)] border border-[var(--border-subtle)]">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[var(--ink-primary)] mb-2.5">
                    <Layers className="w-4 h-4 text-[var(--ink-secondary)]" aria-hidden="true" />
                    <h3>Arsitektur Teknis</h3>
                  </div>
                  <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                    {project.architecture}
                  </p>
                </div>
              </div>

              {/* Main Features */}
              <div>
                <h3 className="text-sm font-semibold text-[var(--ink-primary)] mb-3.5">
                  Fitur Utama
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {project.features.map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 p-3.5 rounded-lg bg-[var(--surface-band)] border border-[var(--border-subtle)] text-sm text-[var(--ink-primary)] leading-relaxed"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-[var(--accent-text)] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Stack & Direct Links */}
              <div className="pt-6 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
                <div>
                  <p className="text-xs font-medium text-[var(--ink-muted)] mb-2">
                    Stack Teknologi
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md text-xs font-mono text-[var(--ink-tag)] bg-[var(--surface-band)] border border-[var(--border-subtle)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  {project.repoVisibility === 'private' ? (
                    <>
                      <span className="min-h-[44px] inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-lg text-xs font-mono bg-[var(--surface-band)] text-[var(--ink-secondary)] border border-[var(--border-subtle)]">
                        <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Repositori Privat</span>
                      </span>
                      <RouteLink
                        to="/kontak"
                        onClick={onClose}
                        className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold bg-[var(--accent-primary)] text-[var(--accent-on-primary)] hover:bg-[var(--accent-primary-hover)] active:scale-[0.98] transition-all duration-150"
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
                        className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-[var(--surface-band)] text-[var(--ink-primary)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] active:scale-[0.98] transition-all duration-150"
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
                      className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold bg-[var(--accent-primary)] text-[var(--accent-on-primary)] hover:bg-[var(--accent-primary-hover)] active:scale-[0.98] transition-all duration-150"
                    >
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Fullscreen Zoom Inspect Overlay */}
          <AnimatePresence>
            {zoomOpen && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label={`Tampilan penuh ${project.name} - ${currentShot.label}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.16 }}
                onClick={(e) => {
                  e.stopPropagation();
                  setZoomOpen(false);
                }}
                className="fixed inset-0 z-[70] bg-[var(--surface-scrim)] flex flex-col items-center justify-center p-3 sm:p-6"
              >
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="w-full max-w-6xl space-y-3"
                >
                  <div className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-[var(--surface-elevated)] border border-[var(--border-strong)]">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="font-mono text-xs text-[var(--accent-text)] shrink-0">
                        {counterText}
                      </span>
                      <span className="text-sm font-semibold text-[var(--ink-primary)] truncate">
                        {project.name} · {currentShot.label}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      {hasMultipleShots && (
                        <>
                          <button
                            type="button"
                            onClick={handlePrev}
                            aria-label="Layar sebelumnya"
                            className="w-11 h-11 rounded-lg bg-[var(--surface-band)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-[var(--ink-primary)] flex items-center justify-center"
                          >
                            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={handleNext}
                            aria-label="Layar berikutnya"
                            className="w-11 h-11 rounded-lg bg-[var(--surface-band)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-[var(--ink-primary)] flex items-center justify-center"
                          >
                            <ChevronRight className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </>
                      )}
                      <button
                        ref={zoomCloseRef}
                        type="button"
                        onClick={() => setZoomOpen(false)}
                        aria-label="Tutup tampilan penuh"
                        className="w-11 h-11 rounded-lg bg-[var(--surface-band)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-[var(--ink-primary)] flex items-center justify-center"
                      >
                        <X className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <div className="rounded-xl overflow-hidden border border-[var(--border-strong)] bg-[var(--surface-ground)] shadow-2xl">
                    <img
                      src={currentShot.src}
                      alt={`Tampilan penuh ${project.name} - ${currentShot.label}`}
                      width={project.imageWidth || 1024}
                      height={project.imageHeight || 486}
                      className="w-full h-auto max-h-[76dvh] object-contain block mx-auto"
                    />
                  </div>

                  {currentShot.caption && (
                    <p className="px-4 py-2.5 rounded-xl bg-[var(--surface-elevated)] border border-[var(--border-subtle)] text-xs sm:text-sm text-[var(--ink-secondary)]">
                      {currentShot.caption}
                    </p>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
