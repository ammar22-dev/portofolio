import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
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
import { ACCENT_PALETTES, VALID_ACCENTS } from '../data/accentPalettes';
import { ABOUT_CONTENT, PROFILE, PROJECTS, TECH_STACK } from '../data/portfolioData';

const QUICK_COMMANDS = [
  'ls -la',
  'tree',
  'cat README.md',
  'mysql siakad',
  'neofetch',
  'git log',
  'accent cobalt',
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

const BASE_COMMANDS = [
  'help',
  'neofetch',
  'ls',
  'ls -la',
  'cd',
  'pwd',
  'tree',
  'cat',
  'grep',
  'mysql',
  'schema',
  'projects',
  'open',
  'stack',
  'git log',
  'git status',
  'whoami',
  'uname -a',
  'goto',
  'theme',
  'accent',
  'blueprint',
  'intro',
  'contact',
  'date',
  'history',
  'echo',
  'clear',
  'exit',
];

const ASCII_LOGO = [
  '   __  __    ___   ',
  '  |  \\/  |  / _ \\  ',
  '  | |\\/| | | |_| | ',
  '  |_|  |_| |_| |_| ',
  '   ammar@lamongan  ',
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

function getTimeStamp() {
  try {
    return new Intl.DateTimeFormat('id-ID', {
      timeZone: 'Asia/Jakarta',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return 'WIB';
  }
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

function buildVirtualFs() {
  const projectFiles = {};
  for (const project of PROJECTS) {
    const alias = getAliasForProject(project.id);
    const roles = (project.accessMatrix || [])
      .map((r) => `  - ${r.role}: ${r.summary}`)
      .join('\n');
    const tables = (project.schemaEntities || [])
      .map((t) => `  - ${t.table} (${t.relations})`)
      .join('\n');

    projectFiles[`${alias}.md`] = {
      type: 'file',
      size: '2.4K',
      date: `Dec ${project.year}`,
      project,
      content: [
        `# ${project.name} (${project.year})`,
        `Kategori : ${project.category}`,
        `Lingkup  : ${project.scope || project.type}`,
        `Stack    : ${project.stack.join(', ')}`,
        `Layar UI : ${project.screenshots?.length || 1} tangkapan layar`,
        '',
        '## Ringkasan',
        project.shortDescription,
        '',
        '## Peta Peran (RBAC)',
        roles || '  - Single Role',
        '',
        '## Tabel MySQL Inti',
        tables || '  - Tidak ada skema',
        '',
        `Tips: jalankan "open ${alias}" untuk membuka modal atau "mysql ${alias}" untuk tabel SQL.`,
      ],
    };
  }

  return {
    '~': {
      'README.md': {
        type: 'file',
        size: '1.8K',
        date: 'Dec 2026',
        content: [
          `# ${PROFILE.name}`,
          `${PROFILE.role}`,
          `S1 ${PROFILE.major} (${PROFILE.semester}), ${PROFILE.university}`,
          `Lokasi : ${PROFILE.location}`,
          `Status : ${PROFILE.availability}`,
          '',
          `Portofolio ini memuat ${PROJECTS.length} studi kasus nyata (${TOTAL_SCREENSHOTS} layar UI) & ${TOTAL_TECH} teknologi.`,
          'Coba: "ls -la", "cd projects", "cat projects/siakad.md", "mysql siakad", atau "grep laravel".',
        ],
      },
      'about.txt': {
        type: 'file',
        size: '1.4K',
        date: 'Dec 2026',
        content: [
          ABOUT_CONTENT.lead,
          '',
          ...ABOUT_CONTENT.paragraphs,
          '',
          'Prinsip Kerja:',
          ...ABOUT_CONTENT.principles.map((p) => `  [${p.code}] ${p.title}: ${p.detail}`),
        ],
      },
      'skills.json': {
        type: 'file',
        size: '1.1K',
        date: 'Dec 2026',
        content: JSON.stringify(
          Object.fromEntries(
            TECH_STACK.map((g) => [g.id, g.items.map((item) => item.name)])
          ),
          null,
          2
        ).split('\n'),
      },
      'contact.env': {
        type: 'file',
        size: '0.4K',
        date: 'Dec 2026',
        content: [
          `EMAIL="${PROFILE.links.email}"`,
          `WHATSAPP="${PROFILE.links.whatsappDisplay}"`,
          `GITHUB="${PROFILE.links.github}"`,
          `LINKEDIN="${PROFILE.links.linkedin}"`,
          `LOCATION="${PROFILE.location}"`,
          `OPEN_FOR_INTERNSHIP=true`,
        ],
      },
      projects: {
        type: 'dir',
        size: '4.0K',
        date: 'Dec 2026',
        children: projectFiles,
      },
    },
    '~/projects': projectFiles,
  };
}

function buildMysqlAsciiTable(project) {
  const col1Width = 18;
  const col2Width = 26;
  const border = `+${'-'.repeat(col1Width + 2)}+${'-'.repeat(col2Width + 2)}+`;
  const pad = (str, width) => {
    const text = String(str || '');
    return text.length > width ? `${text.slice(0, width - 1)}…` : text.padEnd(width, ' ');
  };

  const rows = [
    `mysql> SHOW TABLES FROM \`${getAliasForProject(project.id)}_db\`;`,
    border,
    `| ${pad('Table', col1Width)} | ${pad('Relation', col2Width)} |`,
    border,
    ...project.schemaEntities.map(
      (entity) => `| ${pad(entity.table, col1Width)} | ${pad(entity.relations, col2Width)} |`
    ),
    border,
    `${project.schemaEntities.length} rows in set (0.01 sec)`,
    '',
    'Kolom Kunci:',
    ...project.schemaEntities.map(
      (entity) => `  ${entity.table.padEnd(16, ' ')} -> ${entity.columns.join(', ')}`
    ),
  ];

  return rows;
}

function createBootEntries() {
  return [
    {
      id: 'boot-banner',
      kind: 'text',
      tone: 'muted',
      lines: [
        `Last login: ${formatWibDateTime()} on ttys001`,
        'ammar-sh (zsh 5.9 compatible) · Ketik "help" atau "ls -la" · Tab untuk autocomplete.',
      ],
    },
    {
      id: 'boot-neofetch',
      kind: 'neofetch',
    },
  ];
}

export function DevTerminal({ open, onClose, onReplayIntro }) {
  const { navigate, openProject } = useRouter();
  const { theme, toggleTheme, accent, setAccent, blueprint, toggleBlueprint } = useTheme();
  const { stop, start } = useSmoothScroll();
  const prefersReducedMotion = useReducedMotion();

  const vfs = useMemo(() => buildVirtualFs(), []);
  const [cwd, setCwd] = useState('~');
  const [entries, setEntries] = useState(createBootEntries);
  const [input, setInput] = useState('');
  const [cmdHistory, setCmdHistory] = useState([]);
  const [historyCursor, setHistoryCursor] = useState(-1);
  const [expanded, setExpanded] = useState(false);

  const dialogRef = useRef(null);
  const inputRef = useRef(null);
  const scrollEndRef = useRef(null);

  const cwdEntries = useMemo(() => vfs[cwd] || vfs['~'], [vfs, cwd]);

  // Context-aware Unix autocomplete (commands + files in current directory + aliases)
  const suggestion = useMemo(() => {
    const trimmedStart = input.trimStart();
    if (!trimmedStart) return '';
    const lower = trimmedStart.toLowerCase();

    if (!lower.includes(' ')) {
      const cmdMatch = BASE_COMMANDS.find(
        (candidate) => candidate.startsWith(lower) && candidate !== lower
      );
      return cmdMatch || '';
    }

    const [cmd, ...rest] = lower.split(/\s+/);
    const partial = rest.join(' ');
    if (!partial) return '';

    if (cmd === 'cat' || cmd === 'less') {
      const names = [
        ...Object.keys(cwdEntries).filter((k) => cwdEntries[k].type === 'file'),
        ...(cwd === '~'
          ? Object.keys(vfs['~/projects']).map((f) => `projects/${f}`)
          : []),
      ];
      const match = names.find((n) => n.toLowerCase().startsWith(partial) && n.toLowerCase() !== partial);
      return match ? `${cmd} ${match}` : '';
    }

    if (cmd === 'cd') {
      const dirs = cwd === '~' ? ['projects'] : ['..', '~'];
      const match = dirs.find((d) => d.startsWith(partial) && d !== partial);
      return match ? `cd ${match}` : '';
    }

    if (cmd === 'open' || cmd === 'mysql' || cmd === 'schema') {
      const aliases = Object.keys(PROJECT_ALIASES);
      const match = aliases.find((a) => a.startsWith(partial) && a !== partial);
      return match ? `${cmd} ${match}` : '';
    }

    if (cmd === 'accent') {
      const match = VALID_ACCENTS.find((a) => a.startsWith(partial) && a !== partial);
      return match ? `accent ${match}` : '';
    }

    if (cmd === 'goto') {
      const pages = ['beranda', 'proyek', 'tentang', 'kontak'];
      const match = pages.find((p) => p.startsWith(partial) && p !== partial);
      return match ? `goto ${match}` : '';
    }

    const fullMatch = BASE_COMMANDS.find(
      (candidate) => candidate.startsWith(lower) && candidate !== lower
    );
    return fullMatch || '';
  }, [input, cwd, cwdEntries, vfs]);

  const handleClear = useCallback(() => {
    setEntries([]);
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

  const resolveFile = (targetPath) => {
    if (!targetPath) return null;
    const clean = targetPath.replace(/^\.\//, '');

    if (cwdEntries[clean] && cwdEntries[clean].type === 'file') {
      return { name: clean, node: cwdEntries[clean] };
    }

    if (clean.startsWith('projects/')) {
      const sub = clean.slice('projects/'.length);
      const node = vfs['~/projects'][sub];
      if (node) return { name: clean, node };
    }

    // Case-insensitive lookup in current directory
    const lowerClean = clean.toLowerCase();
    const matchedKey = Object.keys(cwdEntries).find(
      (k) => k.toLowerCase() === lowerClean && cwdEntries[k].type === 'file'
    );
    if (matchedKey) return { name: matchedKey, node: cwdEntries[matchedKey] };

    return null;
  };

  const executeCommand = (rawCommand) => {
    const trimmed = String(rawCommand || '').trim();
    if (!trimmed) return;

    const parts = trimmed.split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const args = parts.slice(1);
    const rawArg = args.join(' ');
    const arg = rawArg.toLowerCase();

    setCmdHistory((prev) => [trimmed, ...prev.slice(0, 39)]);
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
      cwd,
      time: getTimeStamp(),
    };

    let outputEntry = null;

    if (cmd === 'help') {
      outputEntry = {
        id: `out-${Date.now()}-${Math.random()}`,
        kind: 'help',
      };
    } else if (cmd === 'neofetch') {
      outputEntry = {
        id: `out-${Date.now()}-${Math.random()}`,
        kind: 'neofetch',
      };
    } else if (cmd === 'ls' || cmd === 'll') {
      const detailed = cmd === 'll' || args.some((a) => a.includes('l') || a.includes('a'));
      const targetArg = args.find((a) => !a.startsWith('-'));
      let listDir = cwdEntries;
      if (targetArg === 'projects' || targetArg === './projects' || targetArg === '~/projects') {
        listDir = vfs['~/projects'];
      } else if (targetArg === '~' || targetArg === '..') {
        listDir = vfs['~'];
      } else if (targetArg) {
        outputEntry = {
          id: `out-${Date.now()}-${Math.random()}`,
          kind: 'text',
          tone: 'error',
          lines: [`ls: cannot access '${targetArg}': No such file or directory`],
        };
      }

      if (!outputEntry) {
        outputEntry = {
          id: `out-${Date.now()}-${Math.random()}`,
          kind: 'ls',
          detailed,
          items: Object.entries(listDir).map(([name, meta]) => ({
            name,
            type: meta.type,
            size: meta.size,
            date: meta.date,
          })),
        };
      }
    } else if (cmd === 'cd') {
      if (!arg || arg === '~' || arg === '/' || (arg === '..' && cwd === '~/projects')) {
        setCwd('~');
        outputEntry = {
          id: `out-${Date.now()}-${Math.random()}`,
          kind: 'text',
          tone: 'muted',
          lines: [''],
        };
      } else if (arg === 'projects' || arg === './projects' || arg === '~/projects') {
        setCwd('~/projects');
        outputEntry = {
          id: `out-${Date.now()}-${Math.random()}`,
          kind: 'text',
          tone: 'muted',
          lines: [''],
        };
      } else if (arg === '..' && cwd === '~') {
        outputEntry = {
          id: `out-${Date.now()}-${Math.random()}`,
          kind: 'text',
          tone: 'muted',
          lines: ['Sudah berada di root direktori ~/portfolio.'],
        };
      } else {
        outputEntry = {
          id: `out-${Date.now()}-${Math.random()}`,
          kind: 'text',
          tone: 'error',
          lines: [`cd: no such file or directory: ${rawArg}`],
        };
      }
    } else if (cmd === 'pwd') {
      const fullPath = cwd === '~' ? '/home/ammar/portfolio' : '/home/ammar/portfolio/projects';
      outputEntry = {
        id: `out-${Date.now()}-${Math.random()}`,
        kind: 'text',
        tone: 'output',
        lines: [fullPath],
      };
    } else if (cmd === 'tree') {
      const projectNames = Object.keys(vfs['~/projects']);
      outputEntry = {
        id: `out-${Date.now()}-${Math.random()}`,
        kind: 'text',
        tone: 'output',
        lines: [
          '~/portfolio',
          '├── README.md',
          '├── about.txt',
          '├── skills.json',
          '├── contact.env',
          '└── projects/',
          ...projectNames.map((file, idx) =>
            `${idx === projectNames.length - 1 ? '    └── ' : '    ├── '}${file}`
          ),
          '',
          `1 directory, ${4 + projectNames.length} files`,
        ],
      };
    } else if (cmd === 'cat' || cmd === 'less') {
      const resolved = resolveFile(rawArg);
      if (resolved) {
        outputEntry = {
          id: `out-${Date.now()}-${Math.random()}`,
          kind: 'text',
          tone: 'output',
          lines: resolved.node.content,
        };
      } else {
        outputEntry = {
          id: `out-${Date.now()}-${Math.random()}`,
          kind: 'text',
          tone: 'error',
          lines: [
            `cat: ${rawArg || '(kosong)'}: No such file or directory`,
            'Coba: cat README.md | cat skills.json | cat projects/siakad.md',
          ],
        };
      }
    } else if (cmd === 'grep') {
      if (!arg) {
        outputEntry = {
          id: `out-${Date.now()}-${Math.random()}`,
          kind: 'text',
          tone: 'error',
          lines: ['Usage: grep <kata-kunci> (contoh: grep laravel atau grep mysql)'],
        };
      } else {
        const matches = [];
        for (const project of PROJECTS) {
          const alias = getAliasForProject(project.id);
          const haystack = [
            project.name,
            project.category,
            project.shortDescription,
            project.stack.join(' '),
          ].join(' ');
          if (haystack.toLowerCase().includes(arg)) {
            matches.push(`projects/${alias}.md: ${project.name} [${project.stack.join(', ')}]`);
          }
        }
        for (const group of TECH_STACK) {
          const hitItems = group.items.filter(
            (i) =>
              i.name.toLowerCase().includes(arg) || i.role.toLowerCase().includes(arg)
          );
          for (const item of hitItems) {
            matches.push(`skills.json: "${item.name}" (${group.category}) -> ${item.role}`);
          }
        }
        outputEntry = {
          id: `out-${Date.now()}-${Math.random()}`,
          kind: 'text',
          tone: matches.length ? 'output' : 'muted',
          lines:
            matches.length > 0
              ? matches
              : [`grep: tidak ditemukan kecocokan untuk "${rawArg}".`],
        };
      }
    } else if (cmd === 'mysql' || cmd === 'schema' || cmd === 'db') {
      const targetId = PROJECT_ALIASES[arg] || arg;
      const found = arg
        ? PROJECTS.find((p) => p.id === targetId || p.name.toLowerCase().includes(arg))
        : PROJECTS[0];

      if (found && found.schemaEntities?.length) {
        outputEntry = {
          id: `out-${Date.now()}-${Math.random()}`,
          kind: 'text',
          tone: 'output',
          lines: buildMysqlAsciiTable(found),
        };
      } else {
        outputEntry = {
          id: `out-${Date.now()}-${Math.random()}`,
          kind: 'text',
          tone: 'error',
          lines: [
            `ERROR 1049 (42000): Unknown database '${arg}'`,
            'Gunakan: mysql siakad | mysql sarpras | mysql smagapala | mysql kelas',
          ],
        };
      }
    } else if (cmd === 'projects') {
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
          `open: proyek "${arg || '(kosong)'}" tidak ditemukan.`,
          'Gunakan: open siakad | open sarpras | open smagapala | open kelas',
        ],
      };
    } else if (cmd === 'stack') {
      const groups = arg
        ? TECH_STACK.filter((g) => g.id === arg || g.category.toLowerCase() === arg)
        : TECH_STACK;
      if (groups.length === 0) {
        outputEntry = {
          id: `out-${Date.now()}-${Math.random()}`,
          kind: 'text',
          tone: 'error',
          lines: [`stack: kategori "${arg}" tidak ditemukan (frontend | backend | database | tools).`],
        };
      } else {
        outputEntry = {
          id: `out-${Date.now()}-${Math.random()}`,
          kind: 'text',
          tone: 'output',
          lines: groups.map(
            (g) => `${g.code} ${g.category.padEnd(10, ' ')} | ${g.items.map((i) => i.name).join(', ')}`
          ),
        };
      }
    } else if (cmd === 'git') {
      if (arg === 'status') {
        outputEntry = {
          id: `out-${Date.now()}-${Math.random()}`,
          kind: 'text',
          tone: 'output',
          lines: [
            'On branch main',
            "Your branch is up to date with 'origin/main'.",
            '',
            'nothing to commit, working tree clean',
          ],
        };
      } else if (arg === 'log' || arg === 'log --oneline') {
        outputEntry = {
          id: `out-${Date.now()}-${Math.random()}`,
          kind: 'text',
          tone: 'output',
          lines: [
            '9dec33b (HEAD -> main, origin/main) feat: 3D WebGL, CLI, MySQL map & live accents',
            'a9730cd feat: sticky deck Projects, circular theme reveal & scroll parallax',
            '7769dca feat: deep-linking, mobile TechExplorer sheet, 404 & security CSP',
            '313e93e feat: kinetic studio portfolio with cutout portrait',
          ],
        };
      } else {
        outputEntry = {
          id: `out-${Date.now()}-${Math.random()}`,
          kind: 'text',
          tone: 'muted',
          lines: ['Subcommand tersedia: git status | git log'],
        };
      }
    } else if (cmd === 'whoami') {
      outputEntry = {
        id: `out-${Date.now()}-${Math.random()}`,
        kind: 'text',
        tone: 'output',
        lines: [`${PROFILE.name} (${PROFILE.role} · ${PROFILE.location})`],
      };
    } else if (cmd === 'uname') {
      outputEntry = {
        id: `out-${Date.now()}-${Math.random()}`,
        kind: 'text',
        tone: 'output',
        lines: ['PortfolioOS 2.0 ammar-lamongan React19/Vite8 ThreeJS/GSAP/Lenis x86_64'],
      };
    } else if (cmd === 'goto') {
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
        lines: [`goto: halaman "${arg || '(kosong)'}" tidak dikenal (beranda | proyek | tentang | kontak).`],
      };
    } else if (cmd === 'theme') {
      const nextLabel = theme === 'dark' ? 'light' : 'dark';
      toggleTheme();
      outputEntry = {
        id: `out-${Date.now()}-${Math.random()}`,
        kind: 'text',
        tone: 'success',
        lines: [`[ok] theme switched -> ${nextLabel}`],
      };
    } else if (cmd === 'accent') {
      if (VALID_ACCENTS.includes(arg)) {
        setAccent(arg);
        outputEntry = {
          id: `out-${Date.now()}-${Math.random()}`,
          kind: 'text',
          tone: 'success',
          lines: [`[ok] accent palette -> ${arg} (synced across UI & 3D WebGL)`],
        };
      } else {
        outputEntry = {
          id: `out-${Date.now()}-${Math.random()}`,
          kind: 'text',
          tone: 'error',
          lines: [
            `accent: aktif="${accent}". Pilihan: ${VALID_ACCENTS.join(' | ')}`,
          ],
        };
      }
    } else if (cmd === 'blueprint' || cmd === 'xray') {
      toggleBlueprint();
      outputEntry = {
        id: `out-${Date.now()}-${Math.random()}`,
        kind: 'text',
        tone: 'success',
        lines: [blueprint ? '[ok] blueprint x-ray -> off' : '[ok] blueprint x-ray -> on'],
      };
    } else if (cmd === 'intro' || cmd === 'replay') {
      if (onReplayIntro) {
        onReplayIntro();
        return;
      }
      outputEntry = {
        id: `out-${Date.now()}-${Math.random()}`,
        kind: 'text',
        tone: 'muted',
        lines: ['Intro pembuka tidak tersedia di sesi ini.'],
      };
    } else if (cmd === 'contact') {
      outputEntry = {
        id: `out-${Date.now()}-${Math.random()}`,
        kind: 'text',
        tone: 'output',
        lines: [
          `EMAIL     ${PROFILE.links.email}`,
          `WHATSAPP  ${PROFILE.links.whatsappDisplay}`,
          `GITHUB    ${PROFILE.links.githubHandle}`,
          `LINKEDIN  ${PROFILE.links.linkedinHandle}`,
          '',
          'Ketik "goto kontak" untuk langsung membuka formulir pesan.',
        ],
      };
    } else if (cmd === 'date' || cmd === 'time') {
      outputEntry = {
        id: `out-${Date.now()}-${Math.random()}`,
        kind: 'text',
        tone: 'output',
        lines: [`${formatWibDateTime()} WIB (Asia/Jakarta)`],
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
        kind: 'text',
        tone: 'output',
        lines:
          cmdHistory.length > 0
            ? cmdHistory
                .slice(0, 15)
                .reverse()
                .map((item, i) => `  ${String(i + 1).padStart(3, ' ')}  ${item}`)
            : ['(riwayat masih kosong)'],
      };
    } else if (cmd === 'sudo') {
      if (arg.includes('hire') || arg.includes('magang')) {
        outputEntry = {
          id: `out-${Date.now()}-${Math.random()}`,
          kind: 'text',
          tone: 'success',
          lines: [
            '[sudo] akses rekrutmen diterima.',
            `${PROFILE.name} siap bergabung untuk magang / kolaborasi Web Developer.`,
            `Hubungi: ${PROFILE.links.email} atau ketik "goto kontak".`,
          ],
        };
      } else {
        outputEntry = {
          id: `out-${Date.now()}-${Math.random()}`,
          kind: 'text',
          tone: 'error',
          lines: ['ammar is not in the sudoers file. Coba: sudo hire ammar'],
        };
      }
    } else {
      outputEntry = {
        id: `out-${Date.now()}-${Math.random()}`,
        kind: 'text',
        tone: 'error',
        lines: [`zsh: command not found: ${cmd}. Ketik "help" untuk daftar perintah.`],
      };
    }

    setEntries((prev) =>
      outputEntry && (outputEntry.kind !== 'text' || outputEntry.lines.some((l) => l !== ''))
        ? [...prev, inputEntry, outputEntry]
        : [...prev, inputEntry]
    );
  };

  const handleInputKeyDown = (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'c') {
      e.preventDefault();
      if (input) {
        setEntries((prev) => [
          ...prev,
          {
            id: `sigint-${Date.now()}-${Math.random()}`,
            kind: 'input',
            text: `${input}^C`,
            cwd,
            time: getTimeStamp(),
          },
        ]);
        setInput('');
      }
      return;
    }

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
          className="fixed inset-0 z-[65] flex items-center justify-center p-2 sm:p-6 bg-[var(--surface-scrim)]"
        >
          <motion.div
            ref={dialogRef}
            data-lenis-prevent
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.98, y: 6 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            style={{ boxShadow: 'var(--dialog-shadow)' }}
            className={`w-full rounded-xl overflow-hidden bg-[var(--surface-ground)] border border-[var(--border-strong)] flex flex-col transition-[max-width,height] duration-200 ${
              expanded
                ? 'max-w-5xl h-[90dvh]'
                : 'max-w-3xl h-[82dvh] sm:h-[580px]'
            }`}
          >
            {/* Authentic Terminal Window Titlebar */}
            <div className="px-3.5 py-2 bg-[var(--surface-band)] border-b border-[var(--border-subtle)] flex items-center justify-between gap-2 shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <span
                  aria-hidden="true"
                  className="hidden sm:inline-flex items-center gap-1.5 shrink-0"
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]/80" />
                </span>
                <Terminal className="w-3.5 h-3.5 text-[var(--accent-text)] shrink-0" aria-hidden="true" />
                <span className="font-mono text-xs text-[var(--ink-primary)] font-semibold truncate">
                  zsh · ammar@lamongan:{cwd}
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
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setExpanded((prev) => !prev)}
                  aria-label={expanded ? 'Perkecil jendela terminal' : 'Perluas jendela terminal'}
                  title={expanded ? 'Ukuran standar' : 'Perluas layar'}
                  className="hidden sm:inline-flex items-center justify-center w-11 h-11 rounded-lg text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-hover)] active:scale-95 transition-all"
                >
                  {expanded ? (
                    <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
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

            {/* Pure Monospace Unix Output Stream (Zero bulky web boxes) */}
            <div
              onClick={() => {
                if (window.getSelection()?.toString()) return;
                inputRef.current?.focus();
              }}
              className="flex-1 overflow-y-auto px-4 py-3.5 sm:px-5 sm:py-4 bg-[var(--surface-ground)] font-mono text-xs sm:text-[13px] space-y-2.5 leading-[1.6]"
            >
              {entries.map((entry) => {
                if (entry.kind === 'input') {
                  return (
                    <div
                      key={entry.id}
                      className="flex items-baseline justify-between gap-2 pt-1.5"
                    >
                      <div className="flex flex-wrap items-baseline gap-x-1.5 min-w-0">
                        <span className="text-[var(--accent-text)] font-semibold">
                          ammar@lamongan
                        </span>
                        <span className="text-[var(--ink-muted)]">{entry.cwd}</span>
                        <span className="text-[var(--ink-muted)] hidden sm:inline">
                          git:(<span className="text-[var(--accent-text)]">main</span>)
                        </span>
                        <span className="text-[var(--accent-text)] font-bold">❯</span>
                        <span className="text-[var(--ink-primary)] break-all">{entry.text}</span>
                      </div>
                      <span className="hidden sm:inline text-[10px] text-[var(--ink-muted)] shrink-0 tabular-nums">
                        [{entry.time}]
                      </span>
                    </div>
                  );
                }

                if (entry.kind === 'neofetch') {
                  return (
                    <div
                      key={entry.id}
                      className="py-1 grid grid-cols-1 sm:grid-cols-[auto_1fr] gap-3 sm:gap-6 items-start"
                    >
                      <pre
                        aria-hidden="true"
                        className="text-[11px] sm:text-xs leading-[1.25] font-bold text-[var(--accent-text)] select-none"
                      >
                        {ASCII_LOGO.join('\n')}
                      </pre>
                      <div className="space-y-0.5 text-xs">
                        <p className="text-[var(--ink-primary)] font-bold">
                          ammar<span className="text-[var(--ink-muted)]">@</span>portfolio
                        </p>
                        <p className="text-[var(--border-strong)]" aria-hidden="true">
                          -----------------------
                        </p>
                        <p>
                          <span className="text-[var(--accent-text)] font-semibold">OS</span>
                          <span className="text-[var(--ink-muted)]">: </span>
                          <span className="text-[var(--ink-secondary)]">React 19 · Vite 8 · Three.js</span>
                        </p>
                        <p>
                          <span className="text-[var(--accent-text)] font-semibold">Host</span>
                          <span className="text-[var(--ink-muted)]">: </span>
                          <span className="text-[var(--ink-secondary)]">{PROFILE.universityShort}</span>
                        </p>
                        <p>
                          <span className="text-[var(--accent-text)] font-semibold">Role</span>
                          <span className="text-[var(--ink-muted)]">: </span>
                          <span className="text-[var(--ink-secondary)]">{PROFILE.role}</span>
                        </p>
                        <p>
                          <span className="text-[var(--accent-text)] font-semibold">Packages</span>
                          <span className="text-[var(--ink-muted)]">: </span>
                          <span className="text-[var(--ink-secondary)]">
                            {PROJECTS.length} projects ({TOTAL_SCREENSHOTS} views), {TOTAL_TECH} tools
                          </span>
                        </p>
                        <p>
                          <span className="text-[var(--accent-text)] font-semibold">Theme</span>
                          <span className="text-[var(--ink-muted)]">: </span>
                          <span className="text-[var(--ink-secondary)]">
                            {theme} / {accent} {blueprint ? '[x-ray]' : ''}
                          </span>
                        </p>
                        {/* Authentic Clickable ANSI Terminal Color Swatch Blocks */}
                        <div className="pt-2 flex items-center gap-1" role="group" aria-label="Pilih aksen warna terminal">
                          {ACCENT_PALETTES.map((pal) => {
                            const color = theme === 'light' ? pal.swatchLight : pal.swatchDark;
                            const isSelected = accent === pal.id;
                            return (
                              <button
                                key={pal.id}
                                type="button"
                                aria-label={pal.label}
                                title={`accent ${pal.id}`}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setAccent(pal.id);
                                }}
                                className="inline-flex items-center justify-center min-h-[44px] px-0.5 active:scale-90 transition-transform"
                              >
                                <span
                                  style={{ backgroundColor: color }}
                                  className={`block w-5 h-3.5 rounded-[2px] ${
                                    isSelected ? 'ring-2 ring-[var(--ink-primary)] ring-offset-1 ring-offset-[var(--surface-ground)]' : 'opacity-80 hover:opacity-100'
                                  }`}
                                />
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  );
                }

                if (entry.kind === 'ls') {
                  return (
                    <div key={entry.id} className="space-y-0.5">
                      {entry.detailed ? (
                        <>
                          <p className="text-[var(--ink-muted)]">total {entry.items.length * 4}</p>
                          {entry.items.map((item) => {
                            const isDir = item.type === 'dir';
                            return (
                              <div key={item.name} className="flex items-center gap-3 whitespace-pre">
                                <span className="text-[var(--ink-muted)]">
                                  {isDir ? 'drwxr-xr-x' : '-rw-r--r--'}  1 ammar  {item.size.padStart(4, ' ')}  {item.date}
                                </span>
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    executeCommand(isDir ? `cd ${item.name}` : `cat ${item.name}`);
                                  }}
                                  className={`text-left hover:underline underline-offset-4 ${
                                    isDir
                                      ? 'text-[var(--accent-text)] font-bold'
                                      : 'text-[var(--ink-primary)]'
                                  }`}
                                >
                                  {isDir ? `${item.name}/` : item.name}
                                </button>
                              </div>
                            );
                          })}
                        </>
                      ) : (
                        <div className="flex flex-wrap gap-x-5 gap-y-1">
                          {entry.items.map((item) => {
                            const isDir = item.type === 'dir';
                            return (
                              <button
                                key={item.name}
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  executeCommand(isDir ? `cd ${item.name}` : `cat ${item.name}`);
                                }}
                                className={`hover:underline underline-offset-4 ${
                                  isDir
                                    ? 'text-[var(--accent-text)] font-bold'
                                    : 'text-[var(--ink-primary)]'
                                }`}
                              >
                                {isDir ? `${item.name}/` : item.name}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                }

                if (entry.kind === 'projects') {
                  return (
                    <div key={entry.id} className="space-y-1">
                      <p className="text-[var(--ink-muted)]">
                        ID    ALIAS       PROYEK                              AKSI
                      </p>
                      {PROJECTS.map((project, idx) => {
                        const alias = getAliasForProject(project.id);
                        return (
                          <div
                            key={project.id}
                            className="flex flex-wrap items-center justify-between gap-2 py-0.5 border-b border-[var(--border-subtle)]/40 last:border-b-0"
                          >
                            <div className="flex items-baseline gap-2.5 min-w-0">
                              <span className="text-[var(--ink-muted)]">0{idx + 1}</span>
                              <span className="text-[var(--accent-text)] font-semibold w-22 shrink-0">
                                {alias}
                              </span>
                              <span className="text-[var(--ink-primary)] truncate">
                                {project.name}
                              </span>
                            </div>
                            <div className="flex items-center gap-3 shrink-0">
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleOpenProjectFromCli(project);
                                }}
                                className="min-h-[44px] inline-flex items-center text-[var(--accent-text)] hover:underline underline-offset-4"
                              >
                                [open]
                              </button>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  executeCommand(`mysql ${alias}`);
                                }}
                                className="min-h-[44px] inline-flex items-center text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:underline underline-offset-4"
                              >
                                [mysql]
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  );
                }

                if (entry.kind === 'help') {
                  const commands = [
                    ['ls / ls -la', 'Daftar file & folder (klik nama untuk membuka)'],
                    ['cd <dir>', 'Pindah direktori (cd projects / cd ..)'],
                    ['cat <file>', 'Baca isi file (README.md, about.txt, skills.json, contact.env)'],
                    ['tree', 'Tampilkan struktur direktori portofolio'],
                    ['grep <kata>', 'Cari teknologi atau proyek (mis. grep laravel)'],
                    ['mysql <alias>', 'Query skema tabel SQL (siakad | sarpras | smagapala | kelas)'],
                    ['projects / open', 'Daftar studi kasus & buka modal detail proyek'],
                    ['neofetch / git log', 'Info sistem & riwayat commit portofolio'],
                    ['theme / accent', 'Ganti tema Gelap/Terang & 5 aksen (emerald|cobalt|amber|rose|indigo)'],
                    ['blueprint / intro', 'Mode X-Ray struktur & putar ulang intro pembuka'],
                    ['clear / exit', 'Bersihkan layar (Ctrl+L), batal (Ctrl+C), tutup (Esc)'],
                  ];

                  return (
                    <div key={entry.id} className="space-y-1">
                      <p className="text-[var(--accent-text)] font-semibold">
                        ammar-sh · Daftar Perintah:
                      </p>
                      {commands.map(([cmdText, desc]) => (
                        <div key={cmdText} className="grid grid-cols-1 sm:grid-cols-[155px_1fr] gap-x-3">
                          <span className="text-[var(--ink-primary)] font-semibold">{cmdText}</span>
                          <span className="text-[var(--ink-secondary)]">{desc}</span>
                        </div>
                      ))}
                    </div>
                  );
                }

                const textClass =
                  entry.tone === 'error'
                    ? 'text-[var(--status-error)]'
                    : entry.tone === 'success'
                      ? 'text-[var(--status-success)]'
                      : entry.tone === 'muted'
                        ? 'text-[var(--ink-muted)]'
                        : 'text-[var(--ink-secondary)]';

                return (
                  <div
                    key={entry.id}
                    className={`whitespace-pre-wrap break-words ${textClass}`}
                  >
                    {entry.lines.map((line, i) => (
                      <p key={i} className="min-h-[1.2em]">
                        {line}
                      </p>
                    ))}
                  </div>
                );
              })}
              <div ref={scrollEndRef} />
            </div>

            {/* Minimal Monospace Quick-Run Bar (No bulky boxes, 1-tap for mobile) */}
            <div className="px-4 py-1 bg-[var(--surface-ground)] border-t border-[var(--border-subtle)]/70 flex items-center gap-3 overflow-x-auto no-scrollbar shrink-0">
              {QUICK_COMMANDS.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => executeCommand(cmd)}
                  className="min-h-[44px] font-mono text-[11px] text-[var(--ink-muted)] hover:text-[var(--accent-text)] whitespace-nowrap shrink-0 transition-colors"
                >
                  $ {cmd}
                </button>
              ))}
            </div>

            {/* Authentic Zsh Interactive Prompt Line with Ghost Autocomplete */}
            <form
              onSubmit={handleSubmit}
              className="px-4 py-2 bg-[var(--surface-band)] border-t border-[var(--border-subtle)] flex items-center gap-2 shrink-0 focus-within:ring-2 focus-within:ring-inset focus-within:ring-[var(--accent-secondary)]"
            >
              <label
                htmlFor="dev-terminal-input"
                className="font-mono text-xs flex items-center gap-1.5 shrink-0"
              >
                <span className="hidden sm:inline text-[var(--accent-text)] font-semibold">
                  {cwd}
                </span>
                <span className="text-[var(--accent-text)] font-bold">❯</span>
              </label>

              <div className="relative flex-1 min-w-0 flex items-center">
                {suggestion && input.length > 0 && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 flex items-center font-mono text-base sm:text-xs text-[var(--ink-muted)]/55 whitespace-pre overflow-hidden"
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
                  placeholder="ls -la · cat README.md · mysql siakad · grep laravel"
                  className="relative z-10 w-full min-h-[44px] bg-transparent font-mono text-base sm:text-xs text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]/70 outline-none caret-[var(--accent-primary)]"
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
                  className="hidden sm:inline-flex items-center min-h-[44px] px-2 font-mono text-[11px] text-[var(--accent-text)] hover:underline shrink-0"
                >
                  [Tab]
                </button>
              )}

              <button
                type="submit"
                aria-label="Jalankan perintah"
                className="inline-flex items-center justify-center w-11 h-11 rounded-lg text-[var(--accent-text)] hover:bg-[var(--surface-hover)] active:scale-95 transition-all shrink-0"
              >
                <CornerDownLeft className="w-4 h-4" aria-hidden="true" />
              </button>
            </form>

            {/* Compact Status Bar */}
            <div className="hidden sm:flex px-4 py-1 bg-[var(--surface-elevated)] border-t border-[var(--border-subtle)] items-center justify-between font-mono text-[10px] text-[var(--ink-muted)] shrink-0">
              <span>Tab: autocomplete · ↑↓: history · Ctrl+C: cancel · Ctrl+L: clear</span>
              <span>git:(main) · {theme}/{accent} · Esc: exit</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
