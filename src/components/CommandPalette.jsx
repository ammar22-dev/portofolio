import { useEffect, useRef } from 'react';
import { Command } from 'cmdk';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Compass,
  Copy,
  ExternalLink,
  FileText,
  FolderKanban,
  Home,
  Mail,
  MessageCircle,
  Moon,
  Palette,
  Play,
  Search,
  Sun,
  Terminal,
  User,
  X,
} from 'lucide-react';
import { toast } from 'sonner';
import { useRouter } from '../context/useRouter';
import { useSmoothScroll } from '../context/useSmoothScroll';
import { useTheme } from '../context/useTheme';
import { ACCENT_PALETTES, getAccentPalette } from '../data/accentPalettes';
import { NAV_ITEMS, PROFILE, PROJECTS } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

const NAV_ICONS = {
  '/': Home,
  '/proyek': FolderKanban,
  '/tentang': User,
  '/kontak': Mail,
};

const FOCUSABLE_SELECTOR =
  'a[href], button:not(:disabled), textarea:not(:disabled), input:not(:disabled), select:not(:disabled), [tabindex]:not([tabindex="-1"])';

export function CommandPalette({
  open,
  onClose,
  onSelectProject,
  onOpenTerminal,
  onReplayIntro,
}) {
  const { currentPath, navigate } = useRouter();
  const { stop, start } = useSmoothScroll();
  const { theme, toggleTheme, accent, setAccent, blueprint, toggleBlueprint } = useTheme();
  const prefersReducedMotion = useReducedMotion();
  const dialogRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (!open) return;

    const previouslyFocused = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    stop();

    const focusTimer = window.requestAnimationFrame(() => {
      inputRef.current?.focus();
    });

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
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
  }, [open, onClose, stop, start]);

  const handleNavigate = (path) => {
    onClose();
    navigate(path);
  };

  const handleOpenProject = (project) => {
    onClose();
    if (onSelectProject) {
      onSelectProject(project);
    }
  };

  const handleToggleTheme = () => {
    const nextLabel = theme === 'dark' ? 'Mode Terang' : 'Mode Gelap';
    toggleTheme();
    onClose();
    toast.success(`Tema diganti ke ${nextLabel}`);
  };

  const handleCycleAccent = () => {
    const currentIdx = ACCENT_PALETTES.findIndex((p) => p.id === accent);
    const next = ACCENT_PALETTES[(currentIdx + 1) % ACCENT_PALETTES.length];
    setAccent(next.id);
    onClose();
    toast.success(`Warna aksen diganti ke ${next.name}`);
  };

  const handleToggleBlueprint = () => {
    const nextState = !blueprint;
    toggleBlueprint();
    onClose();
    toast.info(nextState ? 'Mode X-Ray Blueprint aktif' : 'Mode X-Ray Blueprint dimatikan');
  };

  const handleCopyEmail = async () => {
    onClose();
    try {
      if (!navigator.clipboard || typeof navigator.clipboard.writeText !== 'function') {
        throw new Error('Clipboard API tidak tersedia');
      }
      await navigator.clipboard.writeText(PROFILE.links.email);
      toast.success('Alamat email disalin', {
        description: PROFILE.links.email,
      });
    } catch {
      toast.error('Gagal menyalin otomatis', {
        description: `Salin manual: ${PROFILE.links.email}`,
      });
    }
  };

  const handleOpenExternal = (url, label) => {
    onClose();
    window.open(url, '_blank', 'noopener,noreferrer');
    toast.info(`Membuka ${label} di tab baru`);
  };

  const handleRequestCv = () => {
    onClose();
    window.location.href = PROFILE.cvRequestMailto;
  };

  const isDark = theme === 'dark';

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Pencarian cepat dan navigasi portofolio"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-[60] flex items-start justify-center pt-[10vh] sm:pt-[14vh] px-3 sm:px-4 bg-[var(--surface-scrim)]"
        >
          <motion.div
            ref={dialogRef}
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.98, y: 6 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            style={{ boxShadow: 'var(--dialog-shadow)' }}
            className="w-full max-w-xl bg-[var(--surface-elevated)] border border-[var(--border-strong)] rounded-xl overflow-hidden"
          >
            <Command label="Pencarian cepat portofolio" className="w-full">
              {/* Search Input Header */}
              <div className="flex items-center gap-3 px-4 border-b border-[var(--border-subtle)] bg-[var(--surface-band)] focus-within:ring-2 focus-within:ring-inset focus-within:ring-[var(--accent-secondary)] rounded-t-xl">
                <Search className="w-4 h-4 text-[var(--ink-muted)] shrink-0" aria-hidden="true" />
                <Command.Input
                  ref={inputRef}
                  placeholder="Cari halaman, studi kasus, tema, atau aksi cepat..."
                  aria-label="Cari halaman, studi kasus, tema, atau aksi cepat"
                  className="w-full min-h-[52px] bg-transparent text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] outline-none"
                />
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Tutup pencarian cepat"
                  className="inline-flex items-center justify-center w-11 h-11 -mr-2 rounded-lg text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-hover)] active:scale-95 transition-all duration-150 shrink-0"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {/* Command List */}
              <Command.List
                data-lenis-prevent
                className="max-h-[60dvh] sm:max-h-[380px] overflow-y-auto p-2 space-y-2"
              >
                <Command.Empty className="py-10 px-4 text-center">
                  <p className="font-display text-sm font-semibold text-[var(--ink-primary)]">
                    Tidak ada hasil ditemukan
                  </p>
                  <p className="mt-1 text-xs text-[var(--ink-secondary)]">
                    Coba kata kunci seperti Proyek, SIAKAD, Tema, Mode Terang, atau Email.
                  </p>
                </Command.Empty>

                {/* Navigation Group */}
                <Command.Group heading="Navigasi Halaman" className="cmdk-group">
                  {NAV_ITEMS.map((item) => {
                    const Icon = NAV_ICONS[item.path] || ArrowRight;
                    const isCurrent = currentPath === item.path;
                    return (
                      <Command.Item
                        key={item.path}
                        value={`halaman ${item.label} ${item.path}`}
                        onSelect={() => handleNavigate(item.path)}
                        className="cmdk-item"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <Icon className="w-4 h-4 text-[var(--ink-secondary)] shrink-0" aria-hidden="true" />
                          <span className="truncate">{item.label}</span>
                        </div>
                        {isCurrent && (
                          <span className="font-mono text-xs text-[var(--accent-text)] shrink-0">
                            Aktif
                          </span>
                        )}
                      </Command.Item>
                    );
                  })}
                </Command.Group>

                {/* Projects Group */}
                <Command.Group heading="Buka Studi Kasus" className="cmdk-group">
                  {PROJECTS.map((project, idx) => (
                    <Command.Item
                      key={project.id}
                      value={`proyek studi kasus ${project.name} ${project.category} ${project.stack.join(' ')}`}
                      onSelect={() => handleOpenProject(project)}
                      className="cmdk-item"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="font-mono text-xs text-[var(--ink-muted)] shrink-0">
                          0{idx + 1}
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-[var(--ink-primary)] truncate">
                            {project.name}
                          </p>
                          <p className="text-xs text-[var(--ink-muted)] truncate">
                            {project.category} · {project.screenshots?.length || 1} tampilan layar
                          </p>
                        </div>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-[var(--ink-muted)] shrink-0" aria-hidden="true" />
                    </Command.Item>
                  ))}
                </Command.Group>

                {/* Quick Actions Group */}
                <Command.Group heading="Tampilan & Aksi Cepat" className="cmdk-group">
                  <Command.Item
                    value="tema theme mode gelap terang dark light tampilan"
                    onSelect={handleToggleTheme}
                    className="cmdk-item"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      {isDark ? (
                        <Sun className="w-4 h-4 text-[var(--ink-secondary)] shrink-0" aria-hidden="true" />
                      ) : (
                        <Moon className="w-4 h-4 text-[var(--ink-secondary)] shrink-0" aria-hidden="true" />
                      )}
                      <span className="truncate">
                        {isDark ? 'Beralih ke Mode Terang' : 'Beralih ke Mode Gelap'}
                      </span>
                    </div>
                    <span className="font-mono text-xs text-[var(--ink-muted)] shrink-0">
                      {isDark ? 'Gelap' : 'Terang'} · {getAccentPalette(accent).name}
                    </span>
                  </Command.Item>

                  <Command.Item
                    value="aksen accent warna palet emerald cobalt amber rose indigo studio"
                    onSelect={handleCycleAccent}
                    className="cmdk-item"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Palette className="w-4 h-4 text-[var(--accent-text)] shrink-0" aria-hidden="true" />
                      <span className="truncate">Ganti Warna Aksen Studio (5 Palet + 3D)</span>
                    </div>
                    <span className="font-mono text-xs text-[var(--ink-muted)] shrink-0">
                      {getAccentPalette(accent).name}
                    </span>
                  </Command.Item>

                  <Command.Item
                    value="blueprint xray grid arsitektur inspektor wireframe"
                    onSelect={handleToggleBlueprint}
                    className="cmdk-item"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Compass className="w-4 h-4 text-[var(--ink-secondary)] shrink-0" aria-hidden="true" />
                      <span className="truncate">
                        {blueprint ? 'Matikan Mode X-Ray Blueprint' : 'Aktifkan Mode X-Ray Blueprint'}
                      </span>
                    </div>
                    <kbd className="hidden sm:inline-flex px-1.5 py-0.5 rounded-md bg-[var(--surface-band)] border border-[var(--border-subtle)] font-mono text-[11px] text-[var(--ink-muted)] shrink-0">
                      Shift B
                    </kbd>
                  </Command.Item>

                  {onReplayIntro && (
                    <Command.Item
                      value="intro pembuka animasi replay putar ulang tirai"
                      onSelect={() => {
                        onClose();
                        onReplayIntro();
                      }}
                      className="cmdk-item"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <Play className="w-4 h-4 text-[var(--accent-text)] shrink-0" aria-hidden="true" />
                        <span className="truncate">Putar Ulang Intro Pembuka</span>
                      </div>
                      <span className="font-mono text-xs text-[var(--ink-muted)] shrink-0">
                        ~4s
                      </span>
                    </Command.Item>
                  )}

                  {onOpenTerminal && (
                    <Command.Item
                      value="terminal cli console dev command easter egg"
                      onSelect={() => {
                        onClose();
                        onOpenTerminal();
                      }}
                      className="cmdk-item"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <Terminal className="w-4 h-4 text-[var(--ink-secondary)] shrink-0" aria-hidden="true" />
                        <span className="truncate">Buka Mode Terminal (CLI)</span>
                      </div>
                      <kbd className="hidden sm:inline-flex px-1.5 py-0.5 rounded-md bg-[var(--surface-band)] border border-[var(--border-subtle)] font-mono text-[11px] text-[var(--ink-muted)] shrink-0">
                        Ctrl `
                      </kbd>
                    </Command.Item>
                  )}

                  <Command.Item
                    value={`salin copy email ${PROFILE.links.email}`}
                    onSelect={handleCopyEmail}
                    className="cmdk-item"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Copy className="w-4 h-4 text-[var(--ink-secondary)] shrink-0" aria-hidden="true" />
                      <span className="truncate">Salin Alamat Email</span>
                    </div>
                    <span className="font-mono text-xs text-[var(--ink-muted)] hidden sm:inline shrink-0">
                      {PROFILE.links.email}
                    </span>
                  </Command.Item>

                  <Command.Item
                    value="minta cv resume email"
                    onSelect={handleRequestCv}
                    className="cmdk-item"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <FileText className="w-4 h-4 text-[var(--ink-secondary)] shrink-0" aria-hidden="true" />
                      <span className="truncate">Minta CV via Email</span>
                    </div>
                    <Mail className="w-3.5 h-3.5 text-[var(--ink-muted)] shrink-0" aria-hidden="true" />
                  </Command.Item>

                  <Command.Item
                    value={`github kode repositori ${PROFILE.links.githubHandle}`}
                    onSelect={() => handleOpenExternal(PROFILE.links.github, 'GitHub')}
                    className="cmdk-item"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <GithubIcon className="w-4 h-4 text-[var(--ink-secondary)] shrink-0" />
                      <span className="truncate">Buka Profil GitHub</span>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-[var(--ink-muted)] shrink-0" aria-hidden="true" />
                  </Command.Item>

                  <Command.Item
                    value="linkedin profil profesional"
                    onSelect={() => handleOpenExternal(PROFILE.links.linkedin, 'LinkedIn')}
                    className="cmdk-item"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <LinkedinIcon className="w-4 h-4 text-[var(--ink-secondary)] shrink-0" />
                      <span className="truncate">Buka Profil LinkedIn</span>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-[var(--ink-muted)] shrink-0" aria-hidden="true" />
                  </Command.Item>

                  <Command.Item
                    value="whatsapp chat pesan langsung"
                    onSelect={() => handleOpenExternal(PROFILE.links.whatsapp, 'WhatsApp')}
                    className="cmdk-item"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <MessageCircle className="w-4 h-4 text-[var(--ink-secondary)] shrink-0" aria-hidden="true" />
                      <span className="truncate">Hubungi via WhatsApp</span>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-[var(--ink-muted)] shrink-0" aria-hidden="true" />
                  </Command.Item>
                </Command.Group>
              </Command.List>

              {/* Keyboard Legend Footer */}
              <div className="px-4 py-2.5 border-t border-[var(--border-subtle)] bg-[var(--surface-band)] flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--ink-muted)]">
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1.5">
                    <kbd className="px-1.5 py-0.5 rounded-md bg-[var(--surface-card)] border border-[var(--border-subtle)] font-mono text-[11px] text-[var(--ink-secondary)]">
                      ↑↓
                    </kbd>
                    <span>Pilih</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <kbd className="px-1.5 py-0.5 rounded-md bg-[var(--surface-card)] border border-[var(--border-subtle)] font-mono text-[11px] text-[var(--ink-secondary)]">
                      Enter
                    </kbd>
                    <span>Buka</span>
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5">
                  <kbd className="px-1.5 py-0.5 rounded-md bg-[var(--surface-card)] border border-[var(--border-subtle)] font-mono text-[11px] text-[var(--ink-secondary)]">
                    Esc
                  </kbd>
                  <span>Tutup</span>
                </span>
              </div>
            </Command>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
