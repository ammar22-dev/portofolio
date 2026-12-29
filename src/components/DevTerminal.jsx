import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Copy,
  CornerDownLeft,
  Maximize2,
  Minimize2,
  Terminal,
  Trash2,
  X,
} from 'lucide-react';
import { toast } from 'sonner';
import { useRouter } from '../context/useRouter';
import { useSmoothScroll } from '../context/useSmoothScroll';
import { useTheme } from '../context/useTheme';
import { PROFILE, PROJECTS, TECH_STACK } from '../data/portfolioData';

const QUICK_COMMANDS = [
  'neofetch',
  'projects',
  'schema siakad',
  'stack',
  'accent amber',
  'blueprint',
  'contact',
  'help',
];

const PROJECT_ALIASES = {
  siakad: 'siakad-sman3-lamongan',
  sarpras: 'sarpras-peminjaman-sekolah',
  smagapala: 'smagapala-web-cms',
  kelas: 'kelas-teknologi-informasi',
};

const ROUTE_ALIASES = {
  beranda: '/',
  home: '/',
  proyek: '/proyek',
  projects: '/proyek',
  tentang: '/tentang',
  about: '/tentang',
  kontak: '/kontak',
  contact: '/kontak',
};

const AUTOCOMPLETE_POOL = [
  'help',
  'neofetch',
  'whoami',
  'projects',
  'open siakad',
  'open sarpras',
  'open smagapala',
  'open kelas',
  'schema siakad',
  'schema sarpras',
  'schema smagapala',
  'schema kelas',
  'stack',
  'stack frontend',
  'stack backend',
  'stack database',
  'stack tools',
  'goto beranda',
  'goto proyek',
  'goto tentang',
  'goto kontak',
  'theme',
  'accent emerald',
  'accent amber',
  'accent cyan',
  'blueprint',
  'contact',
  'date',
  'pwd',
  'history',
  'clear',
  'exit',
];

const HELP_COMMANDS = [
  { cmd: 'neofetch', desc: 'Kartu profil sistem, status magang & info sesi' },
  { cmd: 'projects', desc: 'Daftar 4 studi kasus nyata dengan tombol buka cepat' },
  { cmd: 'open siakad', desc: 'Buka modal proyek (siakad | sarpras | smagapala | kelas)' },
  { cmd: 'schema siakad', desc: 'Tampilkan tabel & relasi MySQL tiap proyek' },
  { cmd: 'stack', desc: 'Daftar 14 teknologi (opsional: frontend | backend | database | tools)' },
  { cmd: 'goto proyek', desc: 'Pindah halaman (beranda | proyek | tentang | kontak)' },
  { cmd: 'theme', desc: 'Ganti tema Gelap <-> Terang' },
  { cmd: 'accent amber', desc: 'Ubah aksen studio + 3D (emerald | amber | cyan)' },
  { cmd: 'blueprint', desc: 'Aktifkan / matikan mode X-Ray Blueprint' },
  { cmd: 'contact', desc: 'Tampilkan email, WhatsApp, GitHub & LinkedIn interaktif' },
  { cmd: 'date', desc: 'Tampilkan waktu lokal Lamongan (WIB)' },
  { cmd: 'clear', desc: 'Bersihkan layar terminal (atau tekan Ctrl+L)' },
];

const ASCII_LOGO = [
  '  __  __   ___  ',
  ' |  \\/  | / _ \\ ',
  ' | |\\/| || |_| |',
  ' |_|  |_||_| |_|',
];

const FOCUSABLE_SELECTOR =
  'a[href], button:not(:disabled), textarea:not(:disabled), input:not(:disabled), select:not(:disabled), [tabindex]:not([tabindex="-1"])';

const TOTAL_SCREENSHOTS = PROJECTS.reduce(
  (sum, project) => sum + (project.screenshots?.length || 1),
  0
);

const TOTAL_TECH = TECH_STACK.reduce((sum, group) => sum + group.items.length, 0);

function getAliasForProject(projectId) {
  return (
    Object.keys(PROJECT_ALIASES).find((key) => PROJECT_ALIASES[key] === projectId) ||
    projectId
  );
}

function formatWibDateTime() {
  try {
    return new Intl.DateTimeFormat('id-ID', {
      timeZone: 'Asia/Jakarta',
      weekday: 'long',
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return new Date().toLocaleString('id-ID');
  }
}

function createWelcomeEntries() {
  return [
    {
      id: 'welcome-neofetch',
      kind: 'neofetch',
    },
    {
      id: 'welcome-hint',
      kind: 'text',
      tone: 'system',
      lines: [
        'Tips: ketik "help" untuk daftar perintah, tekan Tab untuk autocomplete, atau klik chip di bawah.',
      ],
    },
  ];
}

export function DevTerminal({ open, onClose }) {
  const { currentPath, navigate, openProject } = useRouter();
  const { theme, toggleTheme, accent, setAccent, blueprint, toggleBlueprint } = useTheme();
  const { stop, start } = useSmoothScroll();
  const prefersReducedMotion = useReducedMotion();

  const [entries, setEntries] = useState(createWelcomeEntries);
  const [input, setInput] = useState('');
  const [cmdHistory, setCmdHistory] = useState([]);
  const [historyCursor, setHistoryCursor] = useState(-1);
  const [expanded, setExpanded] = useState(false);

  const dialogRef = useRef(null);
  const inputRef = useRef(null);
  const scrollEndRef = useRef(null);

  const suggestion = useMemo(() => {
    const query = input.trimStart().toLowerCase();
    if (!query) return '';
    const match = AUTOCOMPLETE_POOL.find(
      (candidate) => candidate.startsWith(query) && candidate !== query
    );
    return match || '';
  }, [input]);

  const handleClear = useCallback(() => {
    setEntries([
      {
        id: `cleared-${Date.now()}`,
        kind: 'text',
        tone: 'system',
        lines: ['Terminal dibersihkan. Ketik "help" atau "neofetch" untuk memulai lagi.'],
      },
    ]);
  }, []);

  useEffect(() => {
    if (!open) return undefined;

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

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'l') {
        e.preventDefault();
        handleClear();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        if (document.activeElement === inputRef.current && suggestion) {
          return;
        }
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
  }, [open, onClose, stop, start, handleClear, suggestion]);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: 'auto', block: 'end' });
  }, [entries]);

  const handleOpenProjectFromCli = (project) => {
    onClose();
    openProject(project, 0);
    toast.success(`Membuka studi kasus: ${project.name}`);
  };

  const handleCopyEmailFromCli = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.links.email);
      toast.success('Email disalin', { description: PROFILE.links.email });
    } catch {
      toast.error('Gagal menyalin otomatis', {
        description: `Salin manual: ${PROFILE.links.email}`,
      });
    }
  };

  const executeCommand = (rawCommand) => {
    const trimmed = String(rawCommand || '').trim();
    if (!trimmed) return;

    const parts = trimmed.split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const rawArg = parts.slice(1).join(' ');
    const arg = rawArg.toLowerCase();

    setCmdHistory((prev) => [trimmed, ...prev.slice(0, 29)]);
    setHistoryCursor(-1);
    setInput('');

    if (cmd === 'clear' || cmd === 'cls') {
      handleClear();
      return;
    }

    if (cmd === 'exit' || cmd === 'quit') {
      onClose();
      return;
    }

    const inputEntry = {
      id: `cmd-${Date.now()}-${Math.random()}`,
      kind: 'input',
      text: trimmed,
      path: currentPath === '/' ? '~' : `~${currentPath}`,
    };

    let outputEntry = null;

    if (cmd === 'help') {
      outputEntry = {
        id: `out-${Date.now()}-${Math.random()}`,
        kind: 'help',
      };
    } else if (cmd === 'neofetch' || cmd === 'whoami') {
      outputEntry = {
        id: `out-${Date.now()}-${Math.random()}`,
        kind: 'neofetch',
      };
    } else if (cmd === 'projects' || cmd === 'ls') {
      outputEntry = {
        id: `out-${Date.now()}-${Math.random()}`,
        kind: 'projects',
      };
    } else if (cmd === 'open') {
      const targetId = PROJECT_ALIASES[arg] || arg;
      const found = PROJECTS.find(
        (p) => p.id === targetId || p.name.toLowerCase().includes(arg)
      );
      if (arg && found) {
        handleOpenProjectFromCli(found);
        return;
      }
      outputEntry = {
        id: `out-${Date.now()}-${Math.random()}`,
        kind: 'text',
        tone: 'error',
        lines: [
          `Proyek "${arg || '(kosong)'}" tidak ditemukan.`,
          'Gunakan: open siakad | open sarpras | open smagapala | open kelas',
        ],
      };
    } else if (cmd === 'schema' || cmd === 'db' || cmd === 'mysql') {
      const targetId = PROJECT_ALIASES[arg] || arg;
      const found = arg
        ? PROJECTS.find(
            (p) => p.id === targetId || p.name.toLowerCase().includes(arg)
          )
        : PROJECTS[0];

      if (found && found.schemaEntities?.length) {
        outputEntry = {
          id: `out-${Date.now()}-${Math.random()}`,
          kind: 'schema',
          project: found,
        };
      } else {
        outputEntry = {
          id: `out-${Date.now()}-${Math.random()}`,
          kind: 'text',
          tone: 'error',
          lines: [
            `Skema untuk "${arg}" tidak ditemukan.`,
            'Gunakan: schema siakad | schema sarpras | schema smagapala | schema kelas',
          ],
        };
      }
    } else if (cmd === 'stack') {
      const groups = arg
        ? TECH_STACK.filter(
            (g) => g.id === arg || g.category.toLowerCase() === arg
          )
        : TECH_STACK;
      if (groups.length === 0) {
        outputEntry = {
          id: `out-${Date.now()}-${Math.random()}`,
          kind: 'text',
          tone: 'error',
          lines: [
            `Kategori "${arg}" tidak ditemukan. Pilih: frontend, backend, database, tools.`,
          ],
        };
      } else {
        outputEntry = {
          id: `out-${Date.now()}-${Math.random()}`,
          kind: 'stack',
          groups,
        };
      }
    } else if (cmd === 'goto' || cmd === 'cd') {
      const path = ROUTE_ALIASES[arg];
      if (path) {
        onClose();
        navigate(path);
        return;
      }
      outputEntry = {
        id: `out-${Date.now()}-${Math.random()}`,
        kind: 'text',
        tone: 'error',
        lines: [
          `Halaman "${arg || '(kosong)'}" tidak dikenal. Pilih: beranda, proyek, tentang, kontak.`,
        ],
      };
    } else if (cmd === 'theme') {
      const nextLabel = theme === 'dark' ? 'Mode Terang' : 'Mode Gelap';
      toggleTheme();
      outputEntry = {
        id: `out-${Date.now()}-${Math.random()}`,
        kind: 'text',
        tone: 'success',
        lines: [`OK · Tema diubah ke ${nextLabel}.`],
      };
    } else if (cmd === 'accent') {
      if (['emerald', 'amber', 'cyan'].includes(arg)) {
        setAccent(arg);
        outputEntry = {
          id: `out-${Date.now()}-${Math.random()}`,
          kind: 'text',
          tone: 'success',
          lines: [
            `OK · Palet aksen studio diubah ke "${arg}" (UI + 3D Vanta + 3D Orb + Globe).`,
          ],
        };
      } else {
        outputEntry = {
          id: `out-${Date.now()}-${Math.random()}`,
          kind: 'text',
          tone: 'error',
          lines: [
            `Aksen aktif: "${accent}". Pilih: accent emerald | accent amber | accent cyan`,
          ],
        };
      }
    } else if (cmd === 'blueprint' || cmd === 'xray') {
      toggleBlueprint();
      outputEntry = {
        id: `out-${Date.now()}-${Math.random()}`,
        kind: 'text',
        tone: 'success',
        lines: [
          blueprint
            ? 'OK · Mode Blueprint X-Ray dimatikan.'
            : 'OK · Mode Blueprint X-Ray diaktifkan. Lihat garis struktur & HUD di kiri bawah.',
        ],
      };
    } else if (cmd === 'contact') {
      outputEntry = {
        id: `out-${Date.now()}-${Math.random()}`,
        kind: 'contact',
      };
    } else if (cmd === 'date' || cmd === 'time') {
      outputEntry = {
        id: `out-${Date.now()}-${Math.random()}`,
        kind: 'text',
        tone: 'output',
        lines: [`Waktu lokal Lamongan (WIB): ${formatWibDateTime()}`],
      };
    } else if (cmd === 'pwd') {
      outputEntry = {
        id: `out-${Date.now()}-${Math.random()}`,
        kind: 'text',
        tone: 'output',
        lines: [`/home/ammar/portfolio${currentPath === '/' ? '' : currentPath}`],
      };
    } else if (cmd === 'echo') {
      outputEntry = {
        id: `out-${Date.now()}-${Math.random()}`,
        kind: 'text',
        tone: 'output',
        lines: [rawArg || ''],
      };
    } else if (cmd === 'history') {
      outputEntry = {
        id: `out-${Date.now()}-${Math.random()}`,
        kind: 'history',
        items: cmdHistory.slice(0, 12),
      };
    } else {
      outputEntry = {
        id: `out-${Date.now()}-${Math.random()}`,
        kind: 'text',
        tone: 'error',
        lines: [
          `ammar-sh: perintah "${cmd}" tidak dikenali. Ketik "help" untuk daftar perintah.`,
        ],
      };
    }

    setEntries((prev) => [...prev, inputEntry, outputEntry]);
  };

  const handleInputKeyDown = (e) => {
    if (e.key === 'Tab' && suggestion) {
      e.preventDefault();
      setInput(suggestion);
      return;
    }

    if (e.key === 'ArrowRight' && suggestion && e.currentTarget.selectionStart === input.length) {
      e.preventDefault();
      setInput(suggestion);
      return;
    }

    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const nextCursor = Math.min(cmdHistory.length - 1, historyCursor + 1);
      setHistoryCursor(nextCursor);
      setInput(cmdHistory[nextCursor]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyCursor <= 0) {
        setHistoryCursor(-1);
        setInput('');
      } else {
        const nextCursor = historyCursor - 1;
        setHistoryCursor(nextCursor);
        setInput(cmdHistory[nextCursor]);
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    executeCommand(input);
  };

  const promptPath = currentPath === '/' ? '~' : `~${currentPath}`;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Mode Terminal Interaktif Portofolio"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-[65] flex items-center justify-center p-2.5 sm:p-6 bg-[var(--surface-scrim)]"
        >
          <motion.div
            ref={dialogRef}
            data-lenis-prevent
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.98, y: 8 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            style={{ boxShadow: 'var(--dialog-shadow)' }}
            className={`w-full rounded-2xl overflow-hidden bg-[var(--surface-elevated)] border border-[var(--border-strong)] flex flex-col transition-[max-width,height] duration-200 ${
              expanded
                ? 'max-w-5xl h-[90dvh]'
                : 'max-w-3xl max-h-[84dvh] min-h-[460px]'
            }`}
          >
            {/* Studio Window Header Bar */}
            <div className="px-3.5 sm:px-4 py-2.5 bg-[var(--surface-band)] border-b border-[var(--border-subtle)] flex items-center justify-between gap-2 shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <span
                  aria-hidden="true"
                  className="hidden sm:inline-flex items-center gap-1.5 mr-1 shrink-0"
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-[var(--status-error)]/75" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent-primary)]/75" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[var(--status-success)]/75" />
                </span>
                <Terminal className="w-4 h-4 text-[var(--accent-text)] shrink-0" aria-hidden="true" />
                <span className="font-mono text-xs font-semibold text-[var(--ink-primary)] truncate">
                  ammar@portfolio:{promptPath}
                </span>
                <span className="hidden md:inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-[var(--surface-card)] border border-[var(--border-subtle)] font-mono text-[10px] text-[var(--ink-muted)] shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--status-success)]" aria-hidden="true" />
                  <span>{theme} · {accent}</span>
                </span>
              </div>

              <div className="flex items-center gap-0.5 shrink-0">
                <button
                  type="button"
                  onClick={handleClear}
                  aria-label="Bersihkan layar terminal (Ctrl+L)"
                  title="Bersihkan layar (Ctrl+L)"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-lg text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-hover)] active:scale-95 transition-all"
                >
                  <Trash2 className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setExpanded((prev) => !prev)}
                  aria-label={expanded ? 'Perkecil jendela terminal' : 'Perluas jendela terminal'}
                  title={expanded ? 'Ukuran standar' : 'Perluas layar'}
                  className="hidden sm:inline-flex items-center justify-center w-11 h-11 rounded-lg text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-hover)] active:scale-95 transition-all"
                >
                  {expanded ? (
                    <Minimize2 className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <Maximize2 className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Tutup mode terminal"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-lg text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-hover)] active:scale-95 transition-all"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Interactive Rich Terminal Output Stream */}
            <div
              onClick={() => {
                if (window.getSelection()?.toString()) return;
                inputRef.current?.focus();
              }}
              className="flex-1 overflow-y-auto p-4 sm:p-5 bg-[var(--surface-ground)] font-mono text-xs sm:text-[13px] space-y-4 leading-relaxed"
            >
              {entries.map((entry) => {
                if (entry.kind === 'input') {
                  return (
                    <div key={entry.id} className="flex items-center gap-2 pt-1 text-[var(--ink-primary)]">
                      <span className="text-[var(--accent-text)] font-bold shrink-0">
                        ammar:{entry.path}$
                      </span>
                      <span className="break-all">{entry.text}</span>
                    </div>
                  );
                }

                if (entry.kind === 'neofetch') {
                  return (
                    <div
                      key={entry.id}
                      className="p-4 rounded-xl bg-[var(--surface-card)] border border-[var(--border-subtle)] grid grid-cols-1 sm:grid-cols-[auto_1fr] gap-4 sm:gap-6 items-center"
                    >
                      <pre
                        aria-hidden="true"
                        className="text-[11px] sm:text-xs leading-[1.2] font-bold text-[var(--accent-text)] select-none"
                      >
                        {ASCII_LOGO.join('\n')}
                      </pre>
                      <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-xs">
                        <dt className="text-[var(--accent-text)] font-semibold">User</dt>
                        <dd className="text-[var(--ink-primary)] font-semibold">{PROFILE.name}</dd>
                        <dt className="text-[var(--accent-text)] font-semibold">Role</dt>
                        <dd className="text-[var(--ink-secondary)]">{PROFILE.role}</dd>
                        <dt className="text-[var(--accent-text)] font-semibold">Campus</dt>
                        <dd className="text-[var(--ink-secondary)]">
                          S1 {PROFILE.major} ({PROFILE.semester}) · {PROFILE.universityShort}
                        </dd>
                        <dt className="text-[var(--accent-text)] font-semibold">Build</dt>
                        <dd className="text-[var(--ink-secondary)]">
                          {PROJECTS.length} Proyek · {TOTAL_SCREENSHOTS} Layar UI · {TOTAL_TECH} Tools
                        </dd>
                        <dt className="text-[var(--accent-text)] font-semibold">Status</dt>
                        <dd className="text-[var(--status-success)] font-semibold">
                          {PROFILE.availability}
                        </dd>
                        <dt className="text-[var(--accent-text)] font-semibold">Session</dt>
                        <dd className="text-[var(--ink-muted)]">
                          {theme} / {accent} · {blueprint ? 'blueprint:on' : 'blueprint:off'}
                        </dd>
                      </dl>
                    </div>
                  );
                }

                if (entry.kind === 'help') {
                  return (
                    <div
                      key={entry.id}
                      className="p-3.5 rounded-xl bg-[var(--surface-card)] border border-[var(--border-subtle)] space-y-2"
                    >
                      <p className="text-[11px] text-[var(--accent-text)] font-semibold">
                        Daftar Perintah (klik salah satu untuk langsung menjalankan):
                      </p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-1.5">
                        {HELP_COMMANDS.map((item) => (
                          <button
                            key={item.cmd}
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              executeCommand(item.cmd);
                            }}
                            className="min-h-[44px] px-2.5 py-2 rounded-lg text-left bg-[var(--surface-band)]/70 hover:bg-[var(--surface-hover)] border border-transparent hover:border-[var(--accent-primary)] transition-colors flex flex-col justify-center"
                          >
                            <span className="text-[var(--accent-text)] font-semibold text-xs">
                              {item.cmd}
                            </span>
                            <span className="text-[11px] text-[var(--ink-secondary)] leading-snug">
                              {item.desc}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                }

                if (entry.kind === 'projects') {
                  return (
                    <div key={entry.id} className="space-y-2">
                      <p className="text-[11px] text-[var(--ink-muted)]">
                        Ditemukan {PROJECTS.length} studi kasus nyata (klik untuk buka modal atau inspect schema):
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {PROJECTS.map((project, idx) => {
                          const alias = getAliasForProject(project.id);
                          return (
                            <div
                              key={project.id}
                              className="p-3 rounded-xl bg-[var(--surface-card)] border border-[var(--border-subtle)] flex flex-col justify-between gap-2.5"
                            >
                              <div className="flex items-start gap-2.5 min-w-0">
                                <img
                                  src={project.screenshot}
                                  alt=""
                                  width={project.imageWidth}
                                  height={project.imageHeight}
                                  className="w-14 h-9 rounded object-cover border border-[var(--border-subtle)] shrink-0 mt-0.5"
                                />
                                <div className="min-w-0">
                                  <p className="text-xs font-semibold text-[var(--ink-primary)] truncate">
                                    0{idx + 1} · {project.name}
                                  </p>
                                  <p className="text-[11px] text-[var(--ink-muted)] truncate">
                                    [{alias}] · {project.screenshots?.length || 1} layar · {project.year}
                                  </p>
                                </div>
                              </div>
                              <div className="flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleOpenProjectFromCli(project);
                                  }}
                                  className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-1 px-2.5 rounded-lg bg-[var(--accent-primary)] text-[var(--accent-on-primary)] text-[11px] font-semibold hover:bg-[var(--accent-primary-hover)] active:scale-[0.98] transition-all"
                                >
                                  <span>Buka</span>
                                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                                </button>
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    executeCommand(`schema ${alias}`);
                                  }}
                                  className="min-h-[44px] px-2.5 rounded-lg bg-[var(--surface-band)] text-[var(--ink-secondary)] border border-[var(--border-subtle)] hover:text-[var(--ink-primary)] hover:border-[var(--border-strong)] text-[11px] active:scale-[0.98] transition-all"
                                >
                                  MySQL
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                }

                if (entry.kind === 'schema') {
                  const project = entry.project;
                  return (
                    <div
                      key={entry.id}
                      className="p-3.5 rounded-xl bg-[var(--surface-card)] border border-[var(--border-subtle)] space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--border-subtle)]">
                        <span className="text-xs font-semibold text-[var(--accent-text)]">
                          MySQL Schema · {project.name}
                        </span>
                        <span className="text-[11px] text-[var(--ink-muted)]">
                          {project.schemaEntities.length} tabel inti
                        </span>
                      </div>
                      <div className="space-y-2">
                        {project.schemaEntities.map((entity) => (
                          <div
                            key={entity.table}
                            className="p-2.5 rounded-lg bg-[var(--surface-ground)] border border-[var(--border-subtle)] space-y-1.5"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="font-semibold text-[var(--ink-primary)]">
                                {entity.table}
                              </span>
                              <span className="text-[11px] text-[var(--accent-text)]">
                                {entity.relations}
                              </span>
                            </div>
                            <div className="flex flex-wrap gap-1">
                              {entity.columns.map((col) => (
                                <span
                                  key={col}
                                  className="px-2 py-0.5 rounded bg-[var(--surface-band)] text-[11px] text-[var(--ink-secondary)]"
                                >
                                  {col}
                                </span>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                }

                if (entry.kind === 'stack') {
                  return (
                    <div
                      key={entry.id}
                      className="p-3.5 rounded-xl bg-[var(--surface-card)] border border-[var(--border-subtle)] space-y-2.5"
                    >
                      {entry.groups.map((group) => (
                        <div key={group.id} className="space-y-1.5">
                          <p className="text-[11px] text-[var(--accent-text)] font-semibold">
                            {group.code} · {group.category}
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {group.items.map((tool) => (
                              <span
                                key={tool.name}
                                className="px-2.5 py-1 rounded-md bg-[var(--surface-band)] border border-[var(--border-subtle)] text-[11px] text-[var(--ink-primary)]"
                              >
                                {tool.name}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  );
                }

                if (entry.kind === 'contact') {
                  return (
                    <div
                      key={entry.id}
                      className="p-3.5 rounded-xl bg-[var(--surface-card)] border border-[var(--border-subtle)] space-y-2.5"
                    >
                      <p className="text-[11px] text-[var(--accent-text)] font-semibold">
                        Saluran Kontak Langsung
                      </p>
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleCopyEmailFromCli();
                          }}
                          className="min-h-[44px] inline-flex items-center gap-2 px-3 rounded-lg bg-[var(--surface-band)] border border-[var(--border-subtle)] hover:border-[var(--accent-primary)] text-xs text-[var(--ink-primary)] active:scale-[0.98] transition-all"
                        >
                          <Copy className="w-3.5 h-3.5 text-[var(--accent-text)]" aria-hidden="true" />
                          <span>{PROFILE.links.email}</span>
                        </button>
                        <a
                          href={PROFILE.links.whatsapp}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="min-h-[44px] inline-flex items-center gap-1.5 px-3 rounded-lg bg-[var(--surface-band)] border border-[var(--border-subtle)] hover:border-[var(--accent-primary)] text-xs text-[var(--ink-primary)]"
                        >
                          <span>WhatsApp</span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-[var(--accent-text)]" aria-hidden="true" />
                        </a>
                        <a
                          href={PROFILE.links.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="min-h-[44px] inline-flex items-center gap-1.5 px-3 rounded-lg bg-[var(--surface-band)] border border-[var(--border-subtle)] hover:border-[var(--accent-primary)] text-xs text-[var(--ink-primary)]"
                        >
                          <span>GitHub</span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-[var(--accent-text)]" aria-hidden="true" />
                        </a>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onClose();
                            navigate('/kontak');
                          }}
                          className="min-h-[44px] inline-flex items-center gap-1.5 px-3 rounded-lg bg-[var(--accent-primary)] text-[var(--accent-on-primary)] text-xs font-semibold hover:bg-[var(--accent-primary-hover)]"
                        >
                          <span>Buka Halaman Kontak</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  );
                }

                if (entry.kind === 'history') {
                  return (
                    <div
                      key={entry.id}
                      className="p-3 rounded-xl bg-[var(--surface-card)] border border-[var(--border-subtle)] space-y-1.5"
                    >
                      {entry.items.length === 0 ? (
                        <p className="text-[var(--ink-muted)]">Belum ada riwayat perintah.</p>
                      ) : (
                        <div className="flex flex-wrap gap-1.5">
                          {entry.items.map((cmd, idx) => (
                            <button
                              key={`${cmd}-${idx}`}
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                executeCommand(cmd);
                              }}
                              className="min-h-[44px] px-2.5 rounded-lg bg-[var(--surface-band)] border border-[var(--border-subtle)] hover:border-[var(--accent-primary)] text-[11px] text-[var(--ink-primary)]"
                            >
                              {idx + 1}. {cmd}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }

                const textClass =
                  entry.tone === 'error'
                    ? 'text-[var(--status-error)]'
                    : entry.tone === 'success'
                      ? 'text-[var(--status-success)]'
                      : entry.tone === 'system'
                        ? 'text-[var(--ink-muted)]'
                        : 'text-[var(--ink-secondary)]';

                return (
                  <div key={entry.id} className={`space-y-0.5 whitespace-pre-wrap break-words ${textClass}`}>
                    {entry.lines.map((line, i) => (
                      <p key={i}>{line}</p>
                    ))}
                  </div>
                );
              })}
              <div ref={scrollEndRef} />
            </div>

            {/* One-Tap Quick Command Chips */}
            <div className="px-3.5 sm:px-4 py-2 bg-[var(--surface-band)] border-t border-[var(--border-subtle)] flex items-center gap-1.5 overflow-x-auto no-scrollbar shrink-0">
              {QUICK_COMMANDS.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => executeCommand(cmd)}
                  className="min-h-[44px] px-3 py-1.5 rounded-lg font-mono text-[11px] bg-[var(--surface-card)] text-[var(--ink-secondary)] border border-[var(--border-subtle)] hover:text-[var(--ink-primary)] hover:border-[var(--accent-primary)] active:scale-95 transition-colors whitespace-nowrap shrink-0"
                >
                  {cmd}
                </button>
              ))}
            </div>

            {/* Interactive Prompt Input with Inline Ghost Autocomplete */}
            <form
              onSubmit={handleSubmit}
              className="px-3.5 sm:px-4 py-2 bg-[var(--surface-elevated)] border-t border-[var(--border-subtle)] flex items-center gap-2.5 shrink-0 focus-within:ring-2 focus-within:ring-inset focus-within:ring-[var(--accent-secondary)]"
            >
              <label
                htmlFor="dev-terminal-input"
                className="font-mono text-xs font-bold text-[var(--accent-text)] shrink-0"
              >
                $
              </label>

              <div className="relative flex-1 min-w-0 flex items-center">
                {suggestion && input.length > 0 && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 flex items-center font-mono text-base sm:text-xs text-[var(--ink-muted)]/60 whitespace-pre overflow-hidden"
                  >
                    <span className="invisible">{input}</span>
                    <span>{suggestion.slice(input.trimStart().length)}</span>
                  </span>
                )}
                <input
                  ref={inputRef}
                  id="dev-terminal-input"
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleInputKeyDown}
                  autoComplete="off"
                  spellCheck="false"
                  placeholder="Ketik perintah (mis. neofetch, schema siakad, accent cyan)..."
                  className="relative z-10 w-full min-h-[44px] bg-transparent font-mono text-base sm:text-xs text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] outline-none"
                />
              </div>

              {suggestion && (
                <button
                  type="button"
                  onClick={() => {
                    setInput(suggestion);
                    inputRef.current?.focus();
                  }}
                  aria-label={`Lengkapi perintah menjadi ${suggestion}`}
                  className="hidden sm:inline-flex items-center min-h-[44px] px-2.5 rounded-lg font-mono text-[11px] bg-[var(--surface-band)] text-[var(--accent-text)] border border-[var(--border-subtle)] hover:border-[var(--accent-primary)] shrink-0"
                >
                  Tab
                </button>
              )}

              <button
                type="submit"
                aria-label="Jalankan perintah"
                className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[var(--accent-primary)] text-[var(--accent-on-primary)] hover:bg-[var(--accent-primary-hover)] active:scale-95 transition-all duration-150 shrink-0"
              >
                <CornerDownLeft className="w-4 h-4" aria-hidden="true" />
              </button>
            </form>

            {/* Bottom Keyboard Legend Bar */}
            <div className="hidden sm:flex px-4 py-1.5 bg-[var(--surface-band)] border-t border-[var(--border-subtle)] items-center justify-between font-mono text-[10px] text-[var(--ink-muted)] shrink-0">
              <span>Tab: autocomplete · ↑↓: riwayat · Ctrl+L: bersihkan</span>
              <span>ammar-sh v2.0 · Esc untuk tutup</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
