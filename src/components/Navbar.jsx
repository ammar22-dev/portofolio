import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import {
  FileText,
  FolderKanban,
  Home,
  Mail,
  Moon,
  Search,
  Sun,
  User,
} from 'lucide-react';
import { RouteLink } from '../context/RouterContext';
import { useRouter } from '../context/useRouter';
import { useTheme } from '../context/useTheme';
import { NAV_ITEMS, PROFILE } from '../data/portfolioData';

const MOBILE_NAV_ICONS = {
  '/': Home,
  '/proyek': FolderKanban,
  '/tentang': User,
  '/kontak': Mail,
};

export function Navbar({ onOpenCommand }) {
  const { currentPath } = useRouter();
  const { theme, toggleTheme } = useTheme();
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
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isDark = theme === 'dark';
  const themeActionLabel = isDark ? 'Beralih ke mode terang' : 'Beralih ke mode gelap';

  return (
    <>
      {/* Top Header: Solid Compact Bar on Mobile (< md) / Floating Liquid Glass Bar on Tablet & Desktop (md+) */}
      <header className="fixed top-0 inset-x-0 z-40 md:px-6 md:pt-3.5 pointer-events-none">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:pointer-events-auto focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:px-4 focus:py-2.5 focus:bg-[var(--accent-primary)] focus:text-[var(--accent-on-primary)] focus:rounded-lg text-sm font-semibold"
        >
          Lewati ke konten utama
        </a>

        <div
          data-scrolled={scrolled ? 'true' : 'false'}
          className="pointer-events-auto max-w-7xl mx-auto md:rounded-2xl nav-top-shell overflow-hidden transition-colors duration-200"
        >
          <nav
            aria-label="Navigasi Utama"
            className="px-3.5 sm:px-5 h-14 md:h-16 flex items-center justify-between gap-2 sm:gap-3"
          >
            {/* Brand Monogram */}
            <RouteLink
              to="/"
              className="group min-h-[44px] flex items-center gap-2.5 min-w-0 rounded-lg active:opacity-85 transition-opacity"
            >
              <span className="w-9 h-9 rounded-lg bg-[var(--surface-card)] border border-[var(--border-subtle)] group-hover:border-[var(--accent-primary)] transition-colors duration-200 flex items-center justify-center font-mono text-xs font-semibold text-[var(--ink-primary)] shrink-0">
                {PROFILE.monogram}
              </span>
              <div className="flex flex-col min-w-0">
                <span className="font-display text-sm font-semibold text-[var(--ink-primary)] tracking-tight leading-none truncate">
                  {PROFILE.shortName}
                </span>
                <span className="hidden min-[380px]:block text-xs text-[var(--ink-muted)] mt-1 leading-none truncate">
                  Full Stack Developer
                </span>
              </div>
            </RouteLink>

            {/* Tablet & Desktop Primary Links */}
            <ul className="hidden md:flex items-center gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = currentPath === item.path;
                return (
                  <li key={item.path}>
                    <RouteLink
                      to={item.path}
                      aria-current={isActive ? 'page' : undefined}
                      className={`relative isolate inline-flex items-center min-h-[44px] px-3.5 lg:px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 active:opacity-80 ${
                        isActive
                          ? 'text-[var(--ink-primary)]'
                          : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="nav-active-pill"
                          transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                          aria-hidden="true"
                          className="absolute inset-0 z-0 rounded-lg bg-[var(--surface-card)] border border-[var(--border-subtle)] editorial-card"
                        />
                      )}
                      <span className="relative z-10">{item.label}</span>
                    </RouteLink>
                  </li>
                );
              })}
            </ul>

            {/* Desktop Utility Actions */}
            <div className="hidden md:flex items-center gap-2 shrink-0">
              {onOpenCommand && (
                <button
                  type="button"
                  onClick={onOpenCommand}
                  aria-label="Buka pencarian cepat (Ctrl+K)"
                  className="inline-flex items-center gap-2 min-h-[44px] px-3 py-2 rounded-lg text-sm font-medium bg-[var(--surface-card)] text-[var(--ink-secondary)] border border-[var(--border-subtle)] hover:text-[var(--ink-primary)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-hover)] active:scale-[0.98] transition-all duration-150"
                >
                  <Search className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Cari</span>
                  <kbd className="hidden lg:inline-flex items-center px-1.5 py-0.5 rounded-md bg-[var(--surface-band)] border border-[var(--border-subtle)] font-mono text-[11px] text-[var(--ink-muted)]">
                    Ctrl K
                  </kbd>
                </button>
              )}

              <button
                type="button"
                onClick={(e) => toggleTheme(e)}
                aria-label={themeActionLabel}
                aria-pressed={!isDark}
                title={themeActionLabel}
                className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[var(--surface-card)] text-[var(--ink-secondary)] border border-[var(--border-subtle)] hover:text-[var(--ink-primary)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-hover)] active:scale-95 transition-all duration-150 shrink-0"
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

              <a
                href={PROFILE.cvRequestMailto}
                title="Kirim email untuk meminta salinan CV"
                className="inline-flex items-center gap-2 min-h-[44px] px-3.5 lg:px-4 py-2 rounded-lg text-sm font-medium bg-[var(--surface-card)] text-[var(--ink-primary)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-hover)] active:scale-[0.98] transition-all duration-150"
              >
                <FileText className="w-4 h-4 text-[var(--ink-secondary)]" aria-hidden="true" />
                <span>Minta CV</span>
              </a>
            </div>

            {/* Mobile Top Utility Actions: Theme Toggle + Quick Search + Compact CV Action */}
            <div className="md:hidden flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={(e) => toggleTheme(e)}
                aria-label={themeActionLabel}
                aria-pressed={!isDark}
                className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-lg bg-[var(--surface-card)] border border-[var(--border-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:border-[var(--border-strong)] active:scale-95 transition-all duration-150 shrink-0"
              >
                {isDark ? (
                  <Sun className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Moon className="w-4 h-4" aria-hidden="true" />
                )}
              </button>

              {onOpenCommand && (
                <button
                  type="button"
                  onClick={onOpenCommand}
                  aria-label="Buka pencarian cepat"
                  className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-lg bg-[var(--surface-card)] border border-[var(--border-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:border-[var(--border-strong)] active:scale-95 transition-all duration-150 shrink-0"
                >
                  <Search className="w-4 h-4" aria-hidden="true" />
                </button>
              )}

              <a
                href={PROFILE.cvRequestMailto}
                aria-label="Minta CV via email"
                className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 rounded-lg text-xs font-semibold bg-[var(--accent-primary)] text-[var(--accent-on-primary)] hover:bg-[var(--accent-primary-hover)] active:scale-[0.98] transition-all duration-150 shrink-0"
              >
                <FileText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>CV</span>
              </a>
            </div>
          </nav>

          {/* Subtle Reading Progress Bar */}
          {!prefersReducedMotion && (
            <motion.div
              aria-hidden="true"
              style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
              className="h-[2px] w-full bg-[var(--accent-primary)]"
            />
          )}
        </div>
      </header>

      {/* Mobile Floating Liquid Glass Bottom Navbar (Focal Glass Surface #1 on < md) */}
      <nav
        aria-label="Navigasi Bawah Mobile"
        className="md:hidden fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 pointer-events-none"
      >
        <ul className="pointer-events-auto max-w-md mx-auto grid grid-cols-4 gap-1 p-1.5 rounded-2xl liquid-glass-nav">
          {NAV_ITEMS.map((item) => {
            const Icon = MOBILE_NAV_ICONS[item.path] || Home;
            const isActive = currentPath === item.path;
            return (
              <li key={item.path} className="min-w-0">
                <RouteLink
                  to={item.path}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative isolate flex flex-col items-center justify-center gap-1 min-h-[52px] px-1.5 py-1.5 rounded-xl text-[11px] font-medium transition-colors duration-150 active:scale-[0.97] ${
                    isActive
                      ? 'text-[var(--ink-primary)] font-semibold'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="mobile-bottom-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      aria-hidden="true"
                      className="absolute inset-0 z-0 rounded-xl bg-[var(--surface-card)] border border-[var(--border-subtle)] editorial-card"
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
