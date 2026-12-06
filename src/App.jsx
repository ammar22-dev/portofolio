import { About } from './components/About';
import { Contact } from './components/Contact';
import { DevProcess } from './components/DevProcess';
import { Education } from './components/Education';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { TechStack } from './components/TechStack';

export function App() {
  return (
    <div className="min-h-screen bg-[#0C0E10] text-[#F3F4F2] flex flex-col overflow-x-clip">
      <Navbar />
      <main id="main-content" className="flex-1">
        <Hero />
        <Projects />
        <About />
        <TechStack />
        <Education />
        <DevProcess />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
