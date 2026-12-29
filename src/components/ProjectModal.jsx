import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Columns2,
  Database,
  ExternalLink,
  Layers,
  Link2,
  Lock,
  Mail,
  Maximize2,
  MoveHorizontal,
  ShieldCheck,
  Wrench,
  X,
} from 'lucide-react';
import { toast } from 'sonner';
import { RouteLink } from '../context/RouterContext';
import { useSmoothScroll } from '../context/useSmoothScroll';
import { PROJECTS } from '../data/portfolioData';
import { ProgressiveImage } from './ProgressiveImage';
import { GithubIcon } from './SocialIcons';

const FOCUSABLE_SELECTOR =
  'a[href], button:not(:disabled), textarea:not(:disabled), input:not(:disabled), select:not(:disabled), [tabindex]:not([tabindex="-1"])';

export function ProjectModal({
  project,
  initialShot = 0,
  onClose,
  onSwitchProject,
}) {
  const [shotIndex, setShotIndex] = useState(initialShot);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);
  const [compareMode, setCompareMode] = useState(false);
  const [compareLeftIdx, setCompareLeftIdx] = useState(0);
  const [compareRightIdx, setCompareRightIdx] = useState(1);
  const [splitPercent, setSplitPercent] = useState(50);
  const [activeSchemaIdx, setActiveSchemaIdx] = useState(0);
  const { stop, start } = useSmoothScroll();
  const prefersReducedMotion = useReducedMotion();
  const dialogRef = useRef(null);
  const closeBtnRef = useRef(null);
  const zoomCloseRef = useRef(null);
  const tabRefs = useRef([]);
  const wasDraggedRef = useRef(false);
  const compareStageRef = useRef(null);
  const isSlidingCompareRef = useRef(false);

  const isOpen = Boolean(project);
  const projectId = project?.id || null;
  const projectSyncKey = projectId ? `${projectId}:${initialShot}` : null;
  const [syncedKey, setSyncedKey] = useState(projectSyncKey);

  if (projectSyncKey !== syncedKey) {
    setSyncedKey(projectSyncKey);
    setShotIndex(initialShot);
    setZoomOpen(false);
    setLinkCopied(false);
    setCompareMode(false);
    setCompareLeftIdx(0);
    setCompareRightIdx(Math.max(0, (project?.screenshots?.length || 1) - 1));
    setSplitPercent(50);
    setActiveSchemaIdx(0);
  }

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

  // Scroll modal back to top when switching between case studies
  useEffect(() => {
    if (!projectId) return;
    if (dialogRef.current) {
      dialogRef.current.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    }
  }, [projectId, prefersReducedMotion]);

  // Body scroll lock, Lenis pause, initial focus, and focus restoration (once per open/close lifecycle)
  useEffect(() => {
    if (!isOpen) return;

    const previouslyFocused = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    stop();

    const focusTimer = window.requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    return () => {
      window.cancelAnimationFrame(focusTimer);
      document.body.style.overflow = prevOverflow;
      start();
      if (previouslyFocused && typeof previouslyFocused.focus === 'function') {
        previouslyFocused.focus();
      }
    };
  }, [isOpen, stop, start]);

  // Keyboard navigation & focus trap while open
  useEffect(() => {
    if (!isOpen) return;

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
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, shots.length, zoomOpen]);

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

  const projectIdx = project
    ? PROJECTS.findIndex((item) => item.id === project.id)
    : -1;
  const prevProject =
    projectIdx >= 0
      ? PROJECTS[(projectIdx - 1 + PROJECTS.length) % PROJECTS.length]
      : null;
  const nextProject =
    projectIdx >= 0 ? PROJECTS[(projectIdx + 1) % PROJECTS.length] : null;
  const projectPositionLabel =
    projectIdx >= 0
      ? `${String(projectIdx + 1).padStart(2, '0')} / ${String(
          PROJECTS.length
        ).padStart(2, '0')}`
      : '';

  const handlePrev = () => {
    setShotIndex((prev) => (prev === 0 ? shots.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setShotIndex((prev) => (prev + 1) % shots.length);
  };

  const handleDragStart = () => {
    wasDraggedRef.current = true;
  };

  const handleDragEnd = (_, info) => {
    const offset = info?.offset?.x || 0;
    const velocity = info?.velocity?.x || 0;
    if (hasMultipleShots) {
      if (offset <= -55 || velocity <= -300) {
        handleNext();
      } else if (offset >= 55 || velocity >= 300) {
        handlePrev();
      }
    }
    window.setTimeout(() => {
      wasDraggedRef.current = false;
    }, 60);
  };

  const handleStageClick = () => {
    if (wasDraggedRef.current) return;
    setZoomOpen(true);
  };

  const updateSplitFromClientX = (clientX) => {
    const el = compareStageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const rawPct = ((clientX - rect.left) / rect.width) * 100;
    setSplitPercent(Math.round(Math.min(92, Math.max(8, rawPct))));
  };

  const handleComparePointerDown = (e) => {
    isSlidingCompareRef.current = true;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    updateSplitFromClientX(e.clientX);
  };

  const handleComparePointerMove = (e) => {
    if (!isSlidingCompareRef.current) return;
    updateSplitFromClientX(e.clientX);
  };

  const handleComparePointerUp = (e) => {
    isSlidingCompareRef.current = false;
    e.currentTarget.releasePointerCapture?.(e.pointerId);
  };

  const handleToggleCompare = () => {
    if (!hasMultipleShots) return;
    setCompareMode((prev) => {
      const next = !prev;
      if (next) {
        setCompareLeftIdx(0);
        setCompareRightIdx(shots.length - 1);
        setSplitPercent(50);
      }
      return next;
    });
  };

  const leftCompareShot = shots[compareLeftIdx] || shots[0];
  const rightCompareShot = shots[compareRightIdx] || shots[shots.length - 1] || shots[0];
  const schemaEntities = project?.schemaEntities || [];
  const activeSchemaEntity = schemaEntities[activeSchemaIdx] || schemaEntities[0] || null;

  const handleCopyProjectLink = async () => {
    if (!project) return;
    const shareUrl = `${window.location.origin}/proyek/${encodeURIComponent(project.id)}`;
    try {
      if (!navigator.clipboard || typeof navigator.clipboard.writeText !== 'function') {
        throw new Error('Clipboard API tidak tersedia');
      }
      await navigator.clipboard.writeText(shareUrl);
      setLinkCopied(true);
      toast.success('Tautan studi kasus disalin', {
        description: shareUrl,
      });
      window.setTimeout(() => setLinkCopied(false), 2200);
    } catch {
      toast.error('Gagal menyalin otomatis', {
        description: `Salin manual: ${shareUrl}`,
      });
    }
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

  const demoContactHref = project
    ? `/kontak?proyek=${encodeURIComponent(project.id)}`
    : '/kontak';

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
                {projectPositionLabel && (
                  <span className="font-mono text-xs text-[var(--accent-text)] font-semibold shrink-0">
                    {projectPositionLabel}
                  </span>
                )}
                <span className="font-mono text-xs text-[var(--ink-secondary)] truncate hidden min-[420px]:inline">
                  {project.type} · {project.year}
                </span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleCopyProjectLink}
                  aria-label={`Salin tautan studi kasus ${project.name}`}
                  title="Salin tautan langsung studi kasus"
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] min-w-[44px] sm:px-3.5 rounded-lg text-xs font-medium bg-[var(--surface-band)] border border-[var(--border-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:border-[var(--border-strong)] active:scale-95 transition-all duration-150 shrink-0"
                >
                  {linkCopied ? (
                    <>
                      <Check className="w-4 h-4 text-[var(--status-success)] shrink-0" aria-hidden="true" />
                      <span className="hidden sm:inline text-[var(--status-success)] font-semibold">
                        Tersalin
                      </span>
                    </>
                  ) : (
                    <>
                      <Link2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span className="hidden sm:inline">Salin Link</span>
                    </>
                  )}
                </button>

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
                      <button
                        type="button"
                        onClick={handleToggleCompare}
                        aria-pressed={compareMode}
                        aria-label={
                          compareMode
                            ? 'Kembali ke tampilan galeri tunggal'
                            : 'Bandingkan dua tampilan peran secara berdampingan'
                        }
                        className={`min-h-[44px] inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border transition-colors duration-150 active:scale-[0.98] ${
                          compareMode
                            ? 'bg-[var(--surface-invert)] text-[var(--ink-on-invert)] border-[var(--surface-invert)] font-semibold'
                            : 'bg-[var(--surface-band)] text-[var(--ink-secondary)] border-[var(--border-subtle)] hover:text-[var(--ink-primary)] hover:border-[var(--border-strong)]'
                        }`}
                      >
                        <Columns2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{compareMode ? 'Tutup Bandingkan' : 'Bandingkan'}</span>
                      </button>
                    )}

                    {hasMultipleShots && !compareMode && (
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
                    {!compareMode && (
                      <button
                        type="button"
                        onClick={() => setZoomOpen(true)}
                        aria-label={`Perbesar gambar ${currentShot.label}`}
                        title="Perbesar tampilan layar"
                        className="w-11 h-11 rounded-lg bg-[var(--surface-band)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] active:scale-95 flex items-center justify-center transition-all duration-150"
                      >
                        <Maximize2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Split-Screen Role Comparison Mode OR Main Single Image Stage */}
                {compareMode && hasMultipleShots ? (
                  <div className="space-y-3">
                    {/* Left & Right Screen Selectors */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 p-3 rounded-xl bg-[var(--surface-band)] border border-[var(--border-subtle)]">
                      <label className="flex items-center justify-between gap-2 text-xs text-[var(--ink-secondary)]">
                        <span className="font-mono text-[var(--accent-text)] font-semibold shrink-0">
                          Sisi Kiri
                        </span>
                        <select
                          value={compareLeftIdx}
                          onChange={(e) => setCompareLeftIdx(Number(e.target.value))}
                          className="min-h-[44px] flex-1 max-w-[200px] px-3 py-1.5 rounded-lg text-xs font-medium bg-[var(--surface-card)] text-[var(--ink-primary)] border border-[var(--border-subtle)] focus:border-[var(--accent-secondary)]"
                        >
                          {shots.map((shot, idx) => (
                            <option key={`left-${shot.label}`} value={idx}>
                              {shot.label}
                            </option>
                          ))}
                        </select>
                      </label>

                      <label className="flex items-center justify-between gap-2 text-xs text-[var(--ink-secondary)]">
                        <span className="font-mono text-[var(--ink-primary)] font-semibold shrink-0">
                          Sisi Kanan
                        </span>
                        <select
                          value={compareRightIdx}
                          onChange={(e) => setCompareRightIdx(Number(e.target.value))}
                          className="min-h-[44px] flex-1 max-w-[200px] px-3 py-1.5 rounded-lg text-xs font-medium bg-[var(--surface-card)] text-[var(--ink-primary)] border border-[var(--border-subtle)] focus:border-[var(--accent-secondary)]"
                        >
                          {shots.map((shot, idx) => (
                            <option key={`right-${shot.label}`} value={idx}>
                              {shot.label}
                            </option>
                          ))}
                        </select>
                      </label>
                    </div>

                    {/* Draggable Split Comparison Canvas */}
                    <div
                      ref={compareStageRef}
                      onPointerDown={handleComparePointerDown}
                      onPointerMove={handleComparePointerMove}
                      onPointerUp={handleComparePointerUp}
                      onPointerCancel={handleComparePointerUp}
                      className={`relative rounded-xl overflow-hidden border border-[var(--border-strong)] bg-[var(--surface-ground)] select-none touch-none cursor-ew-resize ${
                        project.aspectClass || 'aspect-[1024/486]'
                      }`}
                    >
                      {/* Base Right Image */}
                      <div className="absolute inset-0">
                        <ProgressiveImage
                          src={rightCompareShot.src}
                          alt={`Perbandingan sisi kanan ${project.name} - ${rightCompareShot.label}`}
                          width={project.imageWidth || 1024}
                          height={project.imageHeight || 486}
                          loading="eager"
                          draggable={false}
                          className="w-full h-full object-cover block pointer-events-none"
                        />
                      </div>

                      {/* Clipped Left Image */}
                      <div
                        style={{ clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }}
                        className="absolute inset-0"
                      >
                        <ProgressiveImage
                          src={leftCompareShot.src}
                          alt={`Perbandingan sisi kiri ${project.name} - ${leftCompareShot.label}`}
                          width={project.imageWidth || 1024}
                          height={project.imageHeight || 486}
                          loading="eager"
                          draggable={false}
                          className="w-full h-full object-cover block pointer-events-none"
                        />
                      </div>

                      {/* Corner Labels */}
                      <span className="pointer-events-none absolute top-3 left-3 px-2.5 py-1 rounded-md font-mono text-[11px] font-semibold bg-[var(--surface-elevated)] text-[var(--accent-text)] border border-[var(--border-strong)]">
                        {leftCompareShot.label}
                      </span>
                      <span className="pointer-events-none absolute top-3 right-3 px-2.5 py-1 rounded-md font-mono text-[11px] font-semibold bg-[var(--surface-elevated)] text-[var(--ink-primary)] border border-[var(--border-strong)]">
                        {rightCompareShot.label}
                      </span>

                      {/* Vertical Split Line & Tactile Grab Handle */}
                      <div
                        style={{ left: `${splitPercent}%` }}
                        className="pointer-events-none absolute inset-y-0 -translate-x-1/2 w-0.5 bg-[var(--accent-primary)] flex items-center justify-center"
                      >
                        <span className="w-10 h-10 rounded-full bg-[var(--accent-primary)] text-[var(--accent-on-primary)] border-2 border-[var(--surface-elevated)] shadow-lg flex items-center justify-center">
                          <MoveHorizontal className="w-4 h-4" aria-hidden="true" />
                        </span>
                      </div>
                    </div>

                    {/* Accessible Keyboard Range Control for Split Position (R-32) */}
                    <div className="flex items-center justify-between gap-3 text-xs text-[var(--ink-secondary)]">
                      <label htmlFor="compare-split-range" className="shrink-0">
                        Geser pemisah:
                      </label>
                      <input
                        id="compare-split-range"
                        type="range"
                        min={8}
                        max={92}
                        value={splitPercent}
                        onChange={(e) => setSplitPercent(Number(e.target.value))}
                        aria-label={`Posisi garis pemisah antara ${leftCompareShot.label} dan ${rightCompareShot.label}`}
                        className="flex-1 accent-[var(--accent-primary)] h-2 cursor-pointer"
                      />
                      <span className="font-mono text-[11px] text-[var(--ink-muted)] tabular-nums shrink-0">
                        {splitPercent}%
                      </span>
                    </div>
                  </div>
                ) : (
                  <>
                    {/* Main Image Stage: Supports Horizontal Swipe + Tap-to-Zoom */}
                    <div
                      id="modal-shot-panel"
                      role={hasMultipleShots ? 'tabpanel' : undefined}
                      aria-labelledby={hasMultipleShots ? `modal-shot-tab-${safeIndex}` : undefined}
                      className={`group/stage relative rounded-xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--surface-ground)] ${
                        project.aspectClass || 'aspect-[1024/486]'
                      }`}
                    >
                      <motion.div
                        drag={hasMultipleShots && !prefersReducedMotion ? 'x' : false}
                        dragConstraints={{ left: 0, right: 0 }}
                        dragElastic={0.2}
                        onDragStart={handleDragStart}
                        onDragEnd={handleDragEnd}
                        className="w-full h-full touch-pan-y"
                      >
                        <button
                          type="button"
                          onClick={handleStageClick}
                          aria-label={`Perbesar tampilan penuh ${project.name} - ${currentShot.label}`}
                          className="block w-full h-full text-left cursor-zoom-in"
                        >
                          <AnimatePresence mode="wait">
                            <motion.div
                              key={currentShot.src}
                              initial={prefersReducedMotion ? false : { opacity: 0.25, x: 8 }}
                              animate={{ opacity: 1, x: 0 }}
                              exit={prefersReducedMotion ? undefined : { opacity: 0.25, x: -8 }}
                              transition={{ duration: 0.18, ease: 'easeOut' }}
                              className="w-full h-full"
                            >
                              <ProgressiveImage
                                src={currentShot.src}
                                alt={`Tangkapan layar antarmuka ${project.name} - ${currentShot.label}`}
                                width={project.imageWidth || 1024}
                                height={project.imageHeight || 486}
                                loading="eager"
                                draggable={false}
                                className="w-full h-full object-cover block select-none"
                              />
                            </motion.div>
                          </AnimatePresence>
                        </button>
                      </motion.div>

                      {/* Restrained Solid Hint Chip (Zero blur, R-10) */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none hidden sm:inline-flex items-center gap-1.5 absolute bottom-3 right-3 px-2.5 py-1 rounded-md text-[11px] font-mono bg-[var(--surface-elevated)] text-[var(--ink-primary)] border border-[var(--border-strong)] opacity-0 group-hover/stage:opacity-100 transition-opacity duration-150"
                      >
                        <Maximize2 className="w-3 h-3 text-[var(--accent-text)]" aria-hidden="true" />
                        <span>{hasMultipleShots ? 'Geser · Klik perbesar' : 'Klik perbesar'}</span>
                      </span>
                    </div>

                    {/* Clean Unobstructed Mobile Action Strip below Wide Screenshot */}
                    <div className="sm:hidden flex items-center justify-between gap-2 text-[11px] font-mono text-[var(--ink-muted)]">
                      <span>{hasMultipleShots ? 'Geser gambar untuk ganti layar' : 'Ketuk gambar untuk perbesar'}</span>
                      <button
                        type="button"
                        onClick={() => setZoomOpen(true)}
                        className="min-h-[44px] inline-flex items-center gap-1.5 px-2 -mr-2 text-[var(--accent-text)] font-semibold active:opacity-80 shrink-0"
                      >
                        <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Perbesar</span>
                      </button>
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
                                <ProgressiveImage
                                  src={shot.src}
                                  alt=""
                                  aria-hidden="true"
                                  width={project.imageWidth || 1024}
                                  height={project.imageHeight || 486}
                                  loading="lazy"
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
                  </>
                )}
              </div>

              {/* Project Meta Strip (Scannable Technical Overview) */}
              <dl
                aria-label="Ringkasan teknis proyek"
                className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-xl bg-[var(--surface-band)] border border-[var(--border-subtle)]"
              >
                <div className="min-w-0">
                  <dt className="font-mono text-[11px] text-[var(--ink-muted)]">Peran</dt>
                  <dd className="mt-1 text-xs sm:text-sm font-semibold text-[var(--ink-primary)] leading-snug">
                    {project.developerRole || 'Full Stack Web Developer'}
                  </dd>
                </div>
                <div className="min-w-0">
                  <dt className="font-mono text-[11px] text-[var(--ink-muted)]">Lingkup</dt>
                  <dd className="mt-1 text-xs sm:text-sm font-medium text-[var(--ink-primary)] leading-snug">
                    {project.scope || project.category}
                  </dd>
                </div>
                <div className="min-w-0">
                  <dt className="font-mono text-[11px] text-[var(--ink-muted)]">Aktor & Layar</dt>
                  <dd className="mt-1 font-mono text-xs sm:text-sm font-semibold text-[var(--accent-text)] leading-snug">
                    {project.accessMatrix?.length || 1} peran · {shots.length} layar
                  </dd>
                </div>
                <div className="min-w-0">
                  <dt className="font-mono text-[11px] text-[var(--ink-muted)]">Tahun & Repo</dt>
                  <dd className="mt-1 font-mono text-xs sm:text-sm text-[var(--ink-primary)] leading-snug">
                    {project.year} · {project.repoVisibility === 'private' ? 'Privat' : 'Publik'}
                  </dd>
                </div>
              </dl>

              {/* Visual Role & Access Control Matrix */}
              {project.accessMatrix && project.accessMatrix.length > 0 && (
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2 text-sm font-semibold text-[var(--ink-primary)]">
                      <ShieldCheck
                        className="w-4 h-4 text-[var(--accent-text)]"
                        aria-hidden="true"
                      />
                      <h3>Peta Peran & Hak Akses</h3>
                    </div>
                    <span className="font-mono text-xs text-[var(--ink-muted)]">
                      {project.accessMatrix.length} aktor utama
                    </span>
                  </div>
                  <div
                    className={`grid grid-cols-1 gap-5 pt-3 border-t border-[var(--border-subtle)] ${
                      project.accessMatrix.length >= 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'
                    }`}
                  >
                    {project.accessMatrix.map((entry, idx) => (
                      <div
                        key={entry.role}
                        className="flex flex-col gap-1.5"
                      >
                        <div className="flex items-baseline gap-2">
                          <span className="font-mono text-xs font-semibold text-[var(--accent-text)]">
                            0{idx + 1}
                          </span>
                          <h4 className="font-display text-sm font-bold text-[var(--ink-primary)] leading-snug">
                            {entry.role}
                          </h4>
                        </div>
                        <p className="text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed">
                          {entry.summary}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Interactive MySQL Database Schema & Relation Map */}
              {schemaEntities.length > 0 && activeSchemaEntity && (
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2 text-sm font-semibold text-[var(--ink-primary)]">
                      <Database
                        className="w-4 h-4 text-[var(--accent-text)]"
                        aria-hidden="true"
                      />
                      <h3>Skema Relasi Database (MySQL)</h3>
                    </div>
                    <span className="font-mono text-xs text-[var(--ink-muted)]">
                      Klik tabel untuk melihat kolom & relasi
                    </span>
                  </div>

                  {/* Interactive Table Flow Nodes */}
                  <div
                    role="group"
                    aria-label="Pilih tabel database untuk inspeksi"
                    className="flex flex-wrap items-center gap-1.5 mb-3"
                  >
                    {schemaEntities.map((entity, idx) => {
                      const isSelected = idx === activeSchemaIdx;
                      return (
                        <div key={entity.table} className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            aria-pressed={isSelected}
                            onClick={() => setActiveSchemaIdx(idx)}
                            className={`min-h-[44px] px-3 py-1.5 rounded-lg font-mono text-xs border transition-colors duration-150 active:scale-[0.98] ${
                              isSelected
                                ? 'bg-[var(--accent-primary)] text-[var(--accent-on-primary)] border-[var(--accent-primary)] font-semibold'
                                : 'bg-[var(--surface-band)] text-[var(--ink-primary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                            }`}
                          >
                            {entity.table}
                          </button>
                          {idx < schemaEntities.length - 1 && (
                            <span
                              aria-hidden="true"
                              className="font-mono text-xs text-[var(--ink-muted)]"
                            >
                              →
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Active Table Schema Spec Box */}
                  <div className="p-4 sm:p-5 rounded-xl bg-[var(--surface-band)] border border-[var(--border-subtle)] space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--border-subtle)]">
                      <span className="font-mono text-sm font-bold text-[var(--accent-text)]">
                        {activeSchemaEntity.table}
                      </span>
                      <span className="font-mono text-[11px] text-[var(--ink-secondary)]">
                        Relasi: {activeSchemaEntity.relations}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {activeSchemaEntity.columns.map((col) => (
                        <span
                          key={col}
                          className="px-2.5 py-1 rounded-md font-mono text-[11px] bg-[var(--surface-card)] text-[var(--ink-primary)] border border-[var(--border-subtle)]"
                        >
                          {col}
                        </span>
                      ))}
                    </div>

                    <p className="text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed">
                      {activeSchemaEntity.purpose}
                    </p>
                  </div>
                </div>
              )}

              {/* Problem & Architecture Grid (Open hairline split, zero boxed panels) */}
              <div className="pt-6 border-t border-[var(--border-subtle)] grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                <div>
                  <div className="flex items-center gap-2 text-sm font-semibold text-[var(--ink-primary)] mb-2.5">
                    <Wrench className="w-4 h-4 text-[var(--accent-text)]" aria-hidden="true" />
                    <h3>Masalah yang Diselesaikan</h3>
                  </div>
                  <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                    {project.problem}
                  </p>
                </div>

                <div className="md:border-l md:border-[var(--border-subtle)] md:pl-8">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[var(--ink-primary)] mb-2.5">
                    <Layers className="w-4 h-4 text-[var(--accent-text)]" aria-hidden="true" />
                    <h3>Arsitektur Teknis</h3>
                  </div>
                  <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                    {project.architecture}
                  </p>
                </div>
              </div>

              {/* Main Features (Open editorial checklist, zero boxed rows) */}
              <div className="pt-6 border-t border-[var(--border-subtle)]">
                <h3 className="text-sm font-semibold text-[var(--ink-primary)] mb-3.5">
                  Fitur Utama
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
                  {project.features.map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-[var(--ink-primary)] leading-relaxed"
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
                        to={demoContactHref}
                        className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold bg-[var(--accent-primary)] text-[var(--accent-on-primary)] hover:bg-[var(--accent-primary-hover)] active:scale-[0.98] transition-all duration-150"
                      >
                        <Mail className="w-4 h-4" aria-hidden="true" />
                        <span>Minta Demo Proyek Ini</span>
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

              {/* Case Study Cross-Project Navigation */}
              {onSwitchProject && prevProject && nextProject && PROJECTS.length > 1 && (
                <nav
                  aria-label="Navigasi antar studi kasus"
                  className="pt-6 border-t border-[var(--border-subtle)] grid grid-cols-1 sm:grid-cols-2 gap-3"
                >
                  <button
                    type="button"
                    onClick={() => onSwitchProject(prevProject)}
                    className="group min-h-[56px] p-3.5 rounded-xl bg-[var(--surface-band)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-hover)] active:scale-[0.99] transition-all duration-150 flex items-center gap-3 text-left min-w-0"
                  >
                    <span className="w-9 h-9 rounded-lg bg-[var(--surface-card)] border border-[var(--border-subtle)] group-hover:border-[var(--accent-primary)] flex items-center justify-center shrink-0 transition-colors">
                      <ArrowLeft
                        className="w-4 h-4 text-[var(--ink-secondary)] group-hover:text-[var(--accent-text)] transition-colors"
                        aria-hidden="true"
                      />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] text-[var(--ink-muted)]">
                        Proyek Sebelumnya
                      </p>
                      <p className="text-sm font-semibold text-[var(--ink-primary)] group-hover:text-[var(--accent-text)] transition-colors truncate">
                        {prevProject.name}
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => onSwitchProject(nextProject)}
                    className="group min-h-[56px] p-3.5 rounded-xl bg-[var(--surface-band)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-hover)] active:scale-[0.99] transition-all duration-150 flex items-center justify-between gap-3 text-right min-w-0"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="font-mono text-[11px] text-[var(--ink-muted)]">
                        Proyek Berikutnya
                      </p>
                      <p className="text-sm font-semibold text-[var(--ink-primary)] group-hover:text-[var(--accent-text)] transition-colors truncate">
                        {nextProject.name}
                      </p>
                    </div>
                    <span className="w-9 h-9 rounded-lg bg-[var(--surface-card)] border border-[var(--border-subtle)] group-hover:border-[var(--accent-primary)] flex items-center justify-center shrink-0 transition-colors">
                      <ArrowRight
                        className="w-4 h-4 text-[var(--ink-secondary)] group-hover:text-[var(--accent-text)] transition-colors"
                        aria-hidden="true"
                      />
                    </span>
                  </button>
                </nav>
              )}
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

                  <motion.div
                    drag={hasMultipleShots && !prefersReducedMotion ? 'x' : false}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.2}
                    onDragStart={handleDragStart}
                    onDragEnd={handleDragEnd}
                    className="rounded-xl overflow-hidden border border-[var(--border-strong)] bg-[var(--surface-ground)] shadow-2xl touch-pan-y"
                  >
                    <ProgressiveImage
                      src={currentShot.src}
                      alt={`Tampilan penuh ${project.name} - ${currentShot.label}`}
                      width={project.imageWidth || 1024}
                      height={project.imageHeight || 486}
                      loading="eager"
                      draggable={false}
                      wrapperClassName="bg-[var(--surface-ground)]"
                      className="w-full h-auto max-h-[76dvh] object-contain block mx-auto select-none"
                    />
                  </motion.div>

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
