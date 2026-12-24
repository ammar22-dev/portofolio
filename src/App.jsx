import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Toaster } from 'sonner';
import { About } from './components/About';
import { CommandPalette } from './components/CommandPalette';
import { Contact } from './components/Contact';
import { DevProcess } from './components/DevProcess';
import { Education } from './components/Education';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { HomeHighlights } from './components/HomeHighlights';
import { Navbar } from './components/Navbar';
import { NotFound } from './components/NotFound';
import { ProjectModal } from './components/ProjectModal';
import { Projects } from './components/Projects';
import { ScrollProgressButton } from './components/ScrollProgressButton';
import { TechStack } from './components/TechStack';
import { RouterProvider } from './context/RouterContext';
import { SmoothScrollProvider } from './context/SmoothScrollContext';
import { ThemeProvider } from './context/ThemeContext';
import { useRouter } from './context/useRouter';
import { useTheme } from './context/useTheme';
import { PROJECTS } from './data/portfolioData';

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
  const { theme } = useTheme();
  const prefersReducedMotion = useReducedMotion();
  const [commandOpen, setCommandOpen] = useState(false);

  const activeProject = useMemo(
    () => PROJECTS.find((project) => project.id === activeProjectId) || null,
    [activeProjectId]
  );

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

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
            onOpenCommand={() => setCommandOpen(true)}
          />
        );
      case '/':
      default:
        return (
          <>
            <Hero />
            <HomeHighlights />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[var(--surface-ground)] text-[var(--ink-primary)] flex flex-col overflow-x-clip transition-colors duration-200">
      <Navbar onOpenCommand={() => setCommandOpen(true)} />
      <main id="main-content" className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPath}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0, transitionEnd: { transform: 'none' } }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />

      <ScrollProgressButton hidden={Boolean(activeProject) || commandOpen} />

      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onSelectProject={(project) => openProject(project, 0)}
      />

      <ProjectModal
        project={activeProject}
        initialShot={activeShotIndex}
        onClose={closeProject}
        onSwitchProject={switchProject}
      />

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
