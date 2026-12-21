import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { FileText, Menu, Search, X } from 'lucide-react';
import { RouteLink } from '../context/RouterContext';
import { useRouter } from '../context/useRouter';
import { NAV_ITEMS, PROFILE } from '../data/portfolioData';

export function Navbar({ onOpenCommand }) {
  const { currentPath } = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const toggleBtnRef = useRef(null);
  const firstDrawerLinkRef = useRef(null);
  const wasOpenRef = useRef(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };
    const onResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (mobileOpen) {
      wasOpenRef.current = true;
      window.requestAnimationFrame(() => {
        firstDrawerLinkRef.current?.focus();
      });
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      toggleBtnRef.current?.focus();
    }
  }, [mobileOpen]);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'bg-[#0C0E10]/94 backdrop-blur-md border-b border-[#262B33] shadow-lg shadow-black/25'
          : 'bg-[#0C0E10] border-b border-[#262B33]/60'
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-4 focus:z-50 focus:px-4 focus:py-2.5 focus:bg-[#D97745] focus:text-[#0C0E10] focus:rounded-lg text-sm font-medium"
      >
        Lewati ke konten utama
      </a>

      <nav
        aria-label="Navigasi Utama"
        className="max-w-7xl mx-auto px-4 sm:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-3"
      >
        {/* Brand Monogram */}
        <RouteLink
          to="/"
          onClick={handleNavClick}
          className="group min-h-[44px] flex items-center gap-2.5 sm:gap-3 min-w-0 rounded-lg active:opacity-85 transition-opacity"
        >
          <span className="w-9 h-9 rounded-lg bg-[#191D23] border border-[#262B33] group-hover:border-[#D97745]/70 transition-colors duration-200 flex items-center justify-center font-mono text-xs font-semibold text-[#F3F4F2] shrink-0">
            {PROFILE.monogram}
          </span>
          <div className="flex flex-col min-w-0">
            <span className="font-display text-sm font-semibold text-[#F3F4F2] tracking-tight leading-none truncate">
              {PROFILE.shortName}
            </span>
            <span className="text-xs text-[#8A929F] mt-1 leading-none truncate">
              Full Stack Developer
            </span>
          </div>
        </RouteLink>

        {/* Tablet & Desktop Links (visible from md / 768px upward) */}
        <ul className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = currentPath === item.path;
            return (
              <li key={item.path}>
                <RouteLink
                  to={item.path}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative isolate inline-flex items-center min-h-[44px] px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 active:opacity-80 ${
                    isActive
                      ? 'text-[#F3F4F2]'
                      : 'text-[#A9B0BA] hover:text-[#F3F4F2]'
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
                </RouteLink>
              </li>
            );
          })}
        </ul>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          {onOpenCommand && (
            <button
              type="button"
              onClick={onOpenCommand}
              aria-label="Buka pencarian cepat (Ctrl+K)"
              className="inline-flex items-center gap-2 min-h-[44px] px-3.5 py-2 rounded-lg text-sm font-medium bg-[#13161A] text-[#A9B0BA] border border-[#262B33] hover:text-[#F3F4F2] hover:border-[#373E4A] hover:bg-[#191D23] active:scale-[0.98] transition-all duration-150"
            >
              <Search className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Cari</span>
              <kbd className="hidden lg:inline-flex items-center px-1.5 py-0.5 rounded-md bg-[#0C0E10] border border-[#262B33] font-mono text-[11px] text-[#8A929F]">
                Ctrl K
              </kbd>
            </button>
          )}
          <a
            href={PROFILE.cvRequestMailto}
            title="Kirim email untuk meminta CV"
            className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-lg text-sm font-medium bg-[#191D23] text-[#F3F4F2] border border-[#262B33] hover:border-[#373E4A] hover:bg-[#1F242C] active:scale-[0.98] transition-all duration-150"
          >
            <FileText className="w-4 h-4 text-[#A9B0BA]" aria-hidden="true" />
            <span>Minta CV</span>
          </a>
        </div>

        {/* Mobile Actions: Quick Search + Menu Toggle (44px+ touch targets with gap) */}
        <div className="md:hidden flex items-center gap-2 shrink-0">
          {onOpenCommand && (
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenCommand();
              }}
              aria-label="Buka pencarian cepat"
              className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-lg bg-[#13161A] border border-[#262B33] text-[#A9B0BA] hover:text-[#F3F4F2] hover:border-[#373E4A] active:scale-[0.98] transition-all duration-150 shrink-0"
            >
              <Search className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
          <button
            ref={toggleBtnRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] min-w-[44px] px-3 rounded-lg bg-[#13161A] border border-[#262B33] text-sm font-medium text-[#F3F4F2] hover:border-[#373E4A] active:scale-[0.98] transition-all duration-150 shrink-0"
          >
            {mobileOpen ? (
              <>
                <X className="w-4 h-4" aria-hidden="true" />
                <span>Tutup</span>
              </>
            ) : (
              <>
                <Menu className="w-4 h-4" aria-hidden="true" />
                <span>Menu</span>
              </>
            )}
          </button>
        </div>
      </nav>

      {/* Subtle Reading Progress Bar */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
          className="h-[2px] w-full bg-[#D97745]/85"
        />
      )}

      {/* Animated Mobile Backdrop & Drawer (solid translucent scrim, no extra blur) */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setMobileOpen(false)}
              className="md:hidden fixed inset-0 top-16 sm:top-[72px] bg-[#0C0E10]/75 z-40"
            />
            <motion.div
              id="mobile-menu"
              initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="md:hidden relative z-50 bg-[#0C0E10] border-b border-[#262B33] px-4 sm:px-8 pb-6 pt-3 max-h-[calc(100dvh-4rem)] sm:max-h-[calc(100dvh-4.5rem)] overflow-y-auto shadow-xl shadow-black/40"
            >
              <ul className="space-y-1.5">
                {NAV_ITEMS.map((item, idx) => {
                  const isActive = currentPath === item.path;
                  return (
                    <li key={item.path}>
                      <RouteLink
                        ref={idx === 0 ? firstDrawerLinkRef : undefined}
                        to={item.path}
                        aria-current={isActive ? 'page' : undefined}
                        onClick={handleNavClick}
                        className={`flex items-center justify-between px-4 min-h-[44px] py-2.5 rounded-lg text-sm font-medium transition-colors duration-150 active:bg-[#191D23] ${
                          isActive
                            ? 'bg-[#191D23] text-[#F3F4F2] border-l-2 border-[#D97745]'
                            : 'text-[#A9B0BA] hover:text-[#F3F4F2] hover:bg-[#13161A]'
                        }`}
                      >
                        <span>{item.label}</span>
                      </RouteLink>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-4 pt-4 border-t border-[#262B33]">
                <a
                  href={PROFILE.cvRequestMailto}
                  onClick={handleNavClick}
                  className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold bg-[#D97745] text-[#0C0E10] hover:bg-[#E58856] active:scale-[0.99] transition-all duration-150"
                >
                  <FileText className="w-4 h-4" aria-hidden="true" />
                  <span>Minta CV via Email</span>
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
