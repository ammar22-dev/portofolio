import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import {
  FileText,
  FolderKanban,
  Home,
  Mail,
  Moon,
  Search,
  Sun,
  Terminal,
  User,
} from 'lucide-react';
import { RouteLink } from '../context/RouterContext';
import { useRouter } from '../context/useRouter';
import { useTheme } from '../context/useTheme';
import { NAV_ITEMS, PROFILE } from '../data/portfolioData';
import { BrandLogo } from './BrandLogo';
import { ScrambleText } from './MotionPrimitives';

const MOBILE_NAV_ICONS = {
  '/': Home,
  '/proyek': FolderKanban,
  '/tentang': User,
  '/kontak': Mail,
};

export function Navbar({ onOpenCommand, onOpenTerminal }) {
  const { currentPath } = useRouter();
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileHidden, setMobileHidden] = useState(false);
  const lastScrollYRef = useRef(0);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      const delta = y - lastScrollYRef.current;

      setScrolled((prev) => {
        if (!prev && y > 56) return true;
        if (prev && y < 24) return false;
        return prev;
      });

      if (y <= 48) {
        setMobileHidden(false);
      } else if (delta > 6 && y > 80) {
        setMobileHidden(true);
      } else if (delta < -6) {
        setMobileHidden(false);
      }

      lastScrollYRef.current = y;
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isDark = theme === 'dark';
  const themeActionLabel = isDark ? 'Beralih ke mode terang' : 'Beralih ke mode gelap';

  return (
    <>
      {/* Ultra-slim Top Viewport Reading Progress Hairline */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
          className="fixed top-0 inset-x-0 z-50 h-[2px] bg-[var(--accent-primary)] pointer-events-none"
        />
      )}

      {/* Top Header: Clean Editorial Bar at Top -> Sleek Centered Liquid Glass Capsule on Desktop Scroll / Auto-Hide on Mobile Scroll */}
      <header
        className={`fixed top-0 inset-x-0 z-40 pointer-events-none transition-[transform,padding,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          mobileHidden
            ? '-translate-y-full opacity-0 md:translate-y-0 md:opacity-100'
            : 'translate-y-0 opacity-100'
        } ${scrolled ? 'md:px-6 md:pt-3.5' : 'md:px-0 md:pt-0'}`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:pointer-events-auto focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:px-4 focus:py-2.5 focus:bg-[var(--accent-primary)] focus:text-[var(--accent-on-primary)] focus:rounded-lg text-sm font-semibold"
        >
          Lewati ke konten utama
        </a>

        <div
          data-scrolled={scrolled ? 'true' : 'false'}
          className={`pointer-events-auto mx-auto nav-top-shell transition-[max-width,border-radius,background-color,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
            scrolled
              ? 'w-full md:w-fit md:max-w-[540px] md:rounded-full'
              : 'w-full md:rounded-none'
          }`}
        >
          <nav
            aria-label="Navigasi Utama"
            className={`mx-auto flex items-center transition-[height,padding,gap] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
              scrolled
                ? 'justify-between md:justify-center max-w-7xl px-4 h-14 md:max-w-none md:px-2 md:h-12 md:gap-1.5'
                : 'justify-between max-w-7xl px-4 sm:px-8 h-14 md:h-[68px] gap-3'
            }`}
          >
            {/* Brand Identity (Bespoke MA geometric ligature logo) */}
            <RouteLink
              to="/"
              aria-label={`Beranda ${PROFILE.name}`}
              className={`group min-h-[44px] inline-flex items-center gap-2.5 rounded-full text-[var(--ink-primary)] hover:text-[var(--accent-text)] active:opacity-80 transition-colors shrink-0 ${
                scrolled ? 'md:px-2.5 md:hover:bg-[var(--surface-hover)]/70' : ''
              }`}
            >
              <BrandLogo
                className={`w-auto shrink-0 transition-transform duration-200 group-hover:scale-105 ${
                  scrolled ? 'h-5' : 'h-6'
                }`}
              />

              <span
                className={`font-display text-sm font-semibold text-[var(--ink-primary)] tracking-tight leading-none ${
                  scrolled ? 'md:hidden' : ''
                }`}
              >
                <ScrambleText text={PROFILE.shortName} />
              </span>
            </RouteLink>

            {scrolled && (
              <span
                aria-hidden="true"
                className="hidden md:block h-4 w-px bg-[var(--border-subtle)] shrink-0"
              />
            )}

            {/* Desktop Primary Navigation (Clean links with soft pill highlight, zero border boxes) */}
            <ul className={`hidden md:flex items-center ${scrolled ? 'gap-0.5' : 'gap-1'}`}>
              {NAV_ITEMS.map((item) => {
                const isActive = currentPath === item.path;
                return (
                  <li key={item.path}>
                    <RouteLink
                      to={item.path}
                      aria-current={isActive ? 'page' : undefined}
                      className={`relative isolate inline-flex items-center min-h-[44px] md:min-h-[44px] rounded-full font-medium transition-colors duration-150 active:opacity-80 ${
                        scrolled ? 'px-3.5 py-1.5 text-xs' : 'px-4 py-2 text-sm'
                      } ${
                        isActive
                          ? 'text-[var(--ink-primary)] font-semibold'
                          : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="nav-active-pill"
                          transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                          aria-hidden="true"
                          className={`absolute inset-x-0.5 inset-y-1.5 z-0 rounded-full ${
                            scrolled
                              ? 'bg-[var(--surface-card)]/90'
                              : 'bg-[var(--surface-band)]'
                          }`}
                        />
                      )}
                      <span className="relative z-10">{item.label}</span>
                    </RouteLink>
                  </li>
                );
              })}
            </ul>

            {scrolled && (
              <span
                aria-hidden="true"
                className="hidden md:block h-4 w-px bg-[var(--border-subtle)] shrink-0"
              />
            )}

            {/* Desktop Utility Actions (Borderless ghost buttons + single clean CV pill at top) */}
            <div className="hidden md:flex items-center gap-0.5 shrink-0">
              {!scrolled && onOpenCommand && (
                <button
                  type="button"
                  onClick={onOpenCommand}
                  aria-label="Buka pencarian cepat (Ctrl+K)"
                  title="Pencarian cepat (Ctrl+K)"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-3 rounded-full text-sm font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-band)] active:scale-95 transition-all duration-150"
                >
                  <Search className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="hidden lg:inline font-mono text-xs text-[var(--ink-muted)]">
                    Ctrl K
                  </span>
                </button>
              )}

              {!scrolled && onOpenTerminal && (
                <button
                  type="button"
                  onClick={onOpenTerminal}
                  aria-label="Buka mode terminal interaktif (Ctrl+`)"
                  title="Mode Terminal (Ctrl+`)"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-full text-[var(--ink-secondary)] hover:text-[var(--accent-text)] hover:bg-[var(--surface-band)] active:scale-95 transition-all duration-150 shrink-0"
                >
                  <Terminal className="w-4 h-4" aria-hidden="true" />
                </button>
              )}

              <button
                type="button"
                onClick={(e) => toggleTheme(e)}
                aria-label={themeActionLabel}
                aria-pressed={!isDark}
                title={themeActionLabel}
                className={`inline-flex items-center justify-center w-11 h-11 rounded-full text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] active:scale-95 transition-all duration-150 shrink-0 ${
                  scrolled
                    ? 'hover:bg-[var(--surface-hover)]/70'
                    : 'hover:bg-[var(--surface-band)]'
                }`}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={theme}
                    initial={prefersReducedMotion ? false : { rotate: -30, opacity: 0, scale: 0.8 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={prefersReducedMotion ? undefined : { rotate: 30, opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.16, ease: 'easeOut' }}
                    className="inline-flex"
                  >
                    {isDark ? (
                      <Sun className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <Moon className="w-4 h-4" aria-hidden="true" />
                    )}
                  </motion.span>
                </AnimatePresence>
              </button>

              {!scrolled && (
                <a
                  href={PROFILE.cvRequestMailto}
                  aria-label="Minta CV via email"
                  title="Kirim email untuk meminta salinan CV"
                  className="ml-1.5 inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-full text-sm font-medium bg-[var(--surface-band)] text-[var(--ink-primary)] hover:bg-[var(--accent-primary)] hover:text-[var(--accent-on-primary)] active:scale-[0.98] transition-all duration-150"
                >
                  <FileText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Minta CV</span>
                </a>
              )}
            </div>

            {/* Mobile Top Actions (Ultra-clean borderless ghost icons, auto-hides on scroll down) */}
            <div className="md:hidden flex items-center gap-0.5 -mr-1.5 shrink-0">
              {onOpenCommand && (
                <button
                  type="button"
                  onClick={onOpenCommand}
                  aria-label="Buka pencarian cepat"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-full text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-band)] active:scale-95 transition-all duration-150 shrink-0"
                >
                  <Search className="w-4 h-4" aria-hidden="true" />
                </button>
              )}

              {onOpenTerminal && (
                <button
                  type="button"
                  onClick={onOpenTerminal}
                  aria-label="Buka mode terminal interaktif"
                  className="hidden sm:inline-flex items-center justify-center w-11 h-11 rounded-full text-[var(--ink-secondary)] hover:text-[var(--accent-text)] hover:bg-[var(--surface-band)] active:scale-95 transition-all duration-150 shrink-0"
                >
                  <Terminal className="w-4 h-4" aria-hidden="true" />
                </button>
              )}

              <button
                type="button"
                onClick={(e) => toggleTheme(e)}
                aria-label={themeActionLabel}
                aria-pressed={!isDark}
                className="inline-flex items-center justify-center w-11 h-11 rounded-full text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-band)] active:scale-95 transition-all duration-150 shrink-0"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={theme}
                    initial={prefersReducedMotion ? false : { rotate: -45, opacity: 0, scale: 0.7 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={prefersReducedMotion ? undefined : { rotate: 45, opacity: 0, scale: 0.7 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="inline-flex"
                  >
                    {isDark ? (
                      <Sun className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <Moon className="w-4 h-4" aria-hidden="true" />
                    )}
                  </motion.span>
                </AnimatePresence>
              </button>

              <a
                href={PROFILE.cvRequestMailto}
                aria-label="Minta CV via email"
                className="inline-flex items-center justify-center min-h-[44px] px-2.5 rounded-full font-mono text-xs font-semibold text-[var(--accent-text)] hover:bg-[var(--surface-band)] active:scale-95 transition-all duration-150 shrink-0"
              >
                CV
              </a>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile Floating Liquid Glass Bottom Navbar (Focal Glass Surface #1 on < md) */}
      <nav
        aria-label="Navigasi Bawah Mobile"
        className="md:hidden fixed inset-x-4 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 pointer-events-none"
      >
        <ul className="pointer-events-auto max-w-sm mx-auto grid grid-cols-4 gap-0.5 p-1 rounded-full liquid-glass-nav">
          {NAV_ITEMS.map((item) => {
            const Icon = MOBILE_NAV_ICONS[item.path] || Home;
            const isActive = currentPath === item.path;
            return (
              <li key={item.path} className="min-w-0">
                <RouteLink
                  to={item.path}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative isolate flex flex-col items-center justify-center gap-0.5 min-h-[48px] px-1.5 py-1 rounded-full text-[11px] font-medium transition-colors duration-150 active:scale-[0.96] ${
                    isActive
                      ? 'text-[var(--accent-text)] font-semibold'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="mobile-bottom-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      aria-hidden="true"
                      className="absolute inset-0 z-0 rounded-full bg-[var(--accent-soft)]"
                    />
                  )}
                  <Icon
                    className={`relative z-10 w-4 h-4 shrink-0 transition-colors ${
                      isActive ? 'text-[var(--accent-text)]' : 'text-[var(--ink-secondary)]'
                    }`}
                    aria-hidden="true"
                  />
                  <span className="relative z-10 leading-none truncate max-w-full">
                    {item.label}
                  </span>
                </RouteLink>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
