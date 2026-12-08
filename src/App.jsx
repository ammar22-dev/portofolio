import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { DevProcess } from './components/DevProcess';
import { Education } from './components/Education';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { HomeHighlights } from './components/HomeHighlights';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { TechStack } from './components/TechStack';
import { RouterProvider } from './context/RouterContext';
import { useRouter } from './context/useRouter';

function PageView() {
  const { currentPath } = useRouter();
  const prefersReducedMotion = useReducedMotion();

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
    <div className="min-h-screen bg-[#0C0E10] text-[#F3F4F2] flex flex-col overflow-x-clip">
      <Navbar />
      <main id="main-content" className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPath}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}

export function App() {
  return (
    <RouterProvider>
      <PageView />
    </RouterProvider>
  );
}

export default App;
