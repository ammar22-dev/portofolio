import { Suspense, lazy, useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Toaster } from 'sonner';
import { BlueprintHud } from './components/BlueprintHud';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { HomeHighlights } from './components/HomeHighlights';
import { IntroCurtain } from './components/IntroCurtain';
import { Navbar } from './components/Navbar';
import { ScrollProgressButton } from './components/ScrollProgressButton';
import { StudioCursor } from './components/StudioCursor';
import { RouterProvider } from './context/RouterContext';
import { SmoothScrollProvider } from './context/SmoothScrollContext';
import { ThemeProvider } from './context/ThemeContext';
import { useRouter } from './context/useRouter';
import { useTheme } from './context/useTheme';
import { PROJECTS } from './data/portfolioData';

const About = lazy(() =>
  import('./components/About').then((m) => ({ default: m.About }))
);
const CommandPalette = lazy(() =>
  import('./components/CommandPalette').then((m) => ({ default: m.CommandPalette }))
);
const Contact = lazy(() =>
  import('./components/Contact').then((m) => ({ default: m.Contact }))
);
const DevProcess = lazy(() =>
  import('./components/DevProcess').then((m) => ({ default: m.DevProcess }))
);
const DevTerminal = lazy(() =>
  import('./components/DevTerminal').then((m) => ({ default: m.DevTerminal }))
);
const Education = lazy(() =>
  import('./components/Education').then((m) => ({ default: m.Education }))
);
const NotFound = lazy(() =>
  import('./components/NotFound').then((m) => ({ default: m.NotFound }))
);
const ProjectModal = lazy(() =>
  import('./components/ProjectModal').then((m) => ({ default: m.ProjectModal }))
);
const Projects = lazy(() =>
  import('./components/Projects').then((m) => ({ default: m.Projects }))
);
const TechStack = lazy(() =>
  import('./components/TechStack').then((m) => ({ default: m.TechStack }))
);

function PageLoader() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="min-h-[65vh] pt-28 pb-16 px-4 sm:px-8 max-w-7xl mx-auto flex flex-col justify-center gap-4"
    >
      <span className="font-mono text-xs text-[var(--accent-text)]">Memuat halaman...</span>
      <div className="h-9 w-64 max-w-full rounded-lg bg-[var(--surface-band)] animate-pulse" />
      <div className="h-4 w-96 max-w-full rounded-md bg-[var(--surface-band)] animate-pulse" />
      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="h-56 rounded-2xl bg-[var(--surface-band)] animate-pulse" />
        <div className="h-56 rounded-2xl bg-[var(--surface-band)] animate-pulse" />
      </div>
    </div>
  );
}

function PageView() {
  const {
    currentPath,
    unknownPath,
    activeProjectId,
    activeShotIndex,
    openProject,
    switchProject,
    closeProject,
  } = useRouter();
  const { theme, toggleBlueprint } = useTheme();
  const prefersReducedMotion = useReducedMotion();
  const [commandOpen, setCommandOpen] = useState(false);
  const [commandMounted, setCommandMounted] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [terminalMounted, setTerminalMounted] = useState(false);
  const [modalMounted, setModalMounted] = useState(false);
  const [introReplaySeq, setIntroReplaySeq] = useState(0);

  const activeProject = useMemo(
    () => PROJECTS.find((project) => project.id === activeProjectId) || null,
    [activeProjectId]
  );

  if (activeProject && !modalMounted) {
    setModalMounted(true);
  }

  const handleOpenCommand = useCallback(() => {
    setTerminalOpen(false);
    setCommandMounted(true);
    setCommandOpen(true);
  }, []);

  const handleOpenTerminal = useCallback(() => {
    setCommandOpen(false);
    setTerminalMounted(true);
    setTerminalOpen(true);
  }, []);

  const handleReplayIntro = useCallback(() => {
    setCommandOpen(false);
    setTerminalOpen(false);
    setIntroReplaySeq((prev) => prev + 1);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setTerminalOpen(false);
        setCommandMounted(true);
        setCommandOpen((prev) => !prev);
      } else if ((e.ctrlKey || e.metaKey) && e.key === '`') {
        e.preventDefault();
        setCommandOpen(false);
        setTerminalMounted(true);
        setTerminalOpen((prev) => !prev);
      } else if (
        e.shiftKey &&
        !e.ctrlKey &&
        !e.metaKey &&
        !e.altKey &&
        e.key.toLowerCase() === 'b'
      ) {
        const tag = document.activeElement?.tagName;
        if (tag !== 'INPUT' && tag !== 'TEXTAREA' && tag !== 'SELECT') {
          e.preventDefault();
          toggleBlueprint();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [toggleBlueprint]);

  const renderPage = () => {
    switch (currentPath) {
      case '/proyek':
        return <Projects standalone />;
      case '/tentang':
        return (
          <>
            <About standalone />
            <TechStack />
            <Education />
            <DevProcess />
          </>
        );
      case '/kontak':
        return <Contact standalone />;
      case '/404':
        return (
          <NotFound
            path={unknownPath}
            onOpenCommand={handleOpenCommand}
          />
        );
      case '/':
      default:
        return (
          <>
            <Hero />
            <HomeHighlights onOpenTerminal={handleOpenTerminal} />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[var(--surface-ground)] text-[var(--ink-primary)] flex flex-col overflow-x-clip transition-colors duration-200">
      <Navbar
        onOpenCommand={handleOpenCommand}
        onOpenTerminal={handleOpenTerminal}
      />
      <main id="main-content" className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPath}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14, scale: 0.992 }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
              transitionEnd: { transform: 'none' },
            }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8, scale: 0.995 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
          >
            <Suspense fallback={<PageLoader />}>
              {renderPage()}
            </Suspense>
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer onOpenTerminal={handleOpenTerminal} />

      <ScrollProgressButton hidden={Boolean(activeProject) || commandOpen || terminalOpen} />
      <BlueprintHud />
      <StudioCursor />
      <IntroCurtain replaySeq={introReplaySeq} />

      {commandMounted && (
        <Suspense fallback={null}>
          <CommandPalette
            open={commandOpen}
            onClose={() => setCommandOpen(false)}
            onSelectProject={(project) => openProject(project, 0)}
            onOpenTerminal={handleOpenTerminal}
            onReplayIntro={handleReplayIntro}
          />
        </Suspense>
      )}

      {terminalMounted && (
        <Suspense fallback={null}>
          <DevTerminal
            open={terminalOpen}
            onClose={() => setTerminalOpen(false)}
            onReplayIntro={handleReplayIntro}
          />
        </Suspense>
      )}

      {modalMounted && (
        <Suspense fallback={null}>
          <ProjectModal
            project={activeProject}
            initialShot={activeShotIndex}
            onClose={closeProject}
            onSwitchProject={switchProject}
          />
        </Suspense>
      )}

      <Toaster
        position="bottom-right"
        theme={theme}
        mobileOffset={{ bottom: '88px' }}
        toastOptions={{
          style: {
            background: 'var(--surface-elevated)',
            color: 'var(--ink-primary)',
            border: '1px solid var(--border-strong)',
            borderRadius: '0.75rem',
            fontFamily: 'var(--font-sans)',
            boxShadow: 'var(--dialog-shadow)',
          },
        }}
      />
    </div>
  );
}

export function App() {
  return (
    <ThemeProvider>
      <RouterProvider>
        <SmoothScrollProvider>
          <PageView />
        </SmoothScrollProvider>
      </RouterProvider>
    </ThemeProvider>
  );
}

export default App;
