import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolioData';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);

      const scrollPos = window.scrollY + 160;
      let current = '';
      for (const item of NAV_ITEMS) {
        const id = item.href.replace('#', '');
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = item.href;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[#0C0E10]/94 backdrop-blur-md border-b border-[#262B33] shadow-lg shadow-black/20'
          : 'bg-[#0C0E10]/75 backdrop-blur-sm border-b border-[#262B33]/50'
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#D97745] focus:text-[#0C0E10] focus:rounded-lg text-sm font-medium"
      >
        Lewati ke konten utama
      </a>

      <nav
        aria-label="Navigasi Utama"
        className="max-w-7xl mx-auto px-4 sm:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-3"
      >
        {/* Brand Monogram */}
        <a
          href="#top"
          onClick={handleNavClick}
          className="group flex items-center gap-2.5 sm:gap-3 min-w-0 focus-visible:outline-2 focus-visible:outline-[#67B7B2] rounded-lg"
        >
          <span className="w-9 h-9 rounded-lg bg-[#191D23] border border-[#262B33] group-hover:border-[#67B7B2]/70 group-hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center font-mono text-xs font-semibold text-[#67B7B2] shrink-0">
            MA
          </span>
          <div className="flex flex-col min-w-0">
            <span className="font-display text-sm font-semibold text-[#F3F4F2] tracking-tight leading-none truncate">
              {PROFILE.shortName}
            </span>
            <span className="font-mono text-[10px] tracking-[0.14em] text-[#A1A7B0] uppercase mt-1 leading-none truncate">
              Full Stack Dev
            </span>
          </div>
        </a>

        {/* Desktop Links with Fluid Shared Spring Indicator */}
        <ul className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.href;
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`relative isolate px-3.5 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? 'text-[#F3F4F2]'
                      : 'text-[#A1A7B0] hover:text-[#F3F4F2]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      aria-hidden="true"
                      className="absolute inset-0 z-0 rounded-lg bg-[#191D23] border border-[#262B33]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right Actions */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <a
            href={PROFILE.cvPath}
            download={PROFILE.cvFilename}
            className="group inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-mono font-medium tracking-wide uppercase bg-[#191D23] text-[#F3F4F2] border border-[#262B33] hover:border-[#67B7B2]/70 hover:text-[#67B7B2] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
          >
            <Download className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-y-0.5" aria-hidden="true" />
            Unduh CV
          </a>
        </div>

        {/* Mobile Toggle (44x44px touch target) */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[#13161A] border border-[#262B33] text-[#F3F4F2] hover:border-[#D97745] active:scale-95 transition-all duration-200 shrink-0 cursor-pointer"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Subtle Reading Progress Bar */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
          className="h-[2px] w-full bg-[#67B7B2]/80"
        />
      )}

      {/* Animated Mobile Backdrop & Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="lg:hidden fixed inset-0 top-16 sm:top-[72px] bg-[#0C0E10]/70 backdrop-blur-[2px] z-40"
            />
            <motion.div
              id="mobile-menu"
              initial={prefersReducedMotion ? false : { opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="lg:hidden relative z-50 bg-[#0C0E10] border-b border-[#262B33] px-4 sm:px-8 pb-6 pt-3 max-h-[calc(100dvh-4rem)] sm:max-h-[calc(100dvh-4.5rem)] overflow-y-auto shadow-xl shadow-black/40"
            >
              <ul className="space-y-1.5">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.href;
                  return (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        onClick={handleNavClick}
                        className={`flex items-center justify-between px-4 min-h-[44px] py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                          isActive
                            ? 'bg-[#191D23] text-[#F3F4F2] border-l-2 border-[#67B7B2]'
                            : 'text-[#A1A7B0] hover:text-[#F3F4F2] hover:bg-[#13161A] hover:translate-x-1'
                        }`}
                      >
                        <span>{item.label}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-4 pt-4 border-t border-[#262B33]">
                <a
                  href={PROFILE.cvPath}
                  download={PROFILE.cvFilename}
                  onClick={handleNavClick}
                  className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-mono font-semibold tracking-wide uppercase bg-[#D97745] text-[#0C0E10] hover:bg-[#E58856] active:scale-[0.99] transition-all duration-200"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  Unduh CV (PDF)
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
