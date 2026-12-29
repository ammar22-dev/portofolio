import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUp, ArrowUpRight, Check, Compass, Copy, FileText, Mail, Terminal } from 'lucide-react';
import { toast } from 'sonner';
import { RouteLink } from '../context/RouterContext';
import { useRouter } from '../context/useRouter';
import { useSmoothScroll } from '../context/useSmoothScroll';
import { useTheme } from '../context/useTheme';
import { NAV_ITEMS, PROFILE } from '../data/portfolioData';
import { GsapScrollParallax } from './GsapEffects';
import { HairlineDraw, MagneticAction, MaskLine } from './MotionPrimitives';
import { GithubIcon, InstagramIcon, LinkedinIcon } from './SocialIcons';

const CURRENT_YEAR = new Date().getFullYear();
const MONOLITH_CHARS = 'AMMAR.DEV'.split('');

const ACCENT_OPTIONS = [
  { id: 'emerald', label: 'Aksen Emerald / Cobalt', swatchDark: '#2ED39A', swatchLight: '#1D52CC' },
  { id: 'amber', label: 'Aksen Amber / Terracotta', swatchDark: '#F5B041', swatchLight: '#9A3412' },
  { id: 'cyan', label: 'Aksen Cyan / Teal', swatchDark: '#38BDF8', swatchLight: '#0F766E' },
];

function formatFooterWib() {
  try {
    return new Intl.DateTimeFormat('id-ID', {
      timeZone: 'Asia/Jakarta',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return 'WIB';
  }
}

export function Footer({ onOpenTerminal }) {
  const { currentPath } = useRouter();
  const { scrollToTop } = useSmoothScroll();
  const { theme, accent, setAccent, blueprint, toggleBlueprint } = useTheme();
  const prefersReducedMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const [wibTime, setWibTime] = useState(formatFooterWib);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setWibTime(formatFooterWib());
    }, 30000);
    return () => window.clearInterval(timer);
  }, []);

  const handleCopyEmail = async () => {
    try {
      if (!navigator.clipboard || typeof navigator.clipboard.writeText !== 'function') {
        throw new Error('Clipboard API tidak tersedia');
      }
      await navigator.clipboard.writeText(PROFILE.links.email);
      setCopied(true);
      toast.success('Alamat email disalin', {
        description: PROFILE.links.email,
      });
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      toast.error('Gagal menyalin otomatis', {
        description: `Salin manual: ${PROFILE.links.email}`,
      });
    }
  };

  return (
    <footer className="relative bg-[var(--surface-ground)] border-t border-[var(--border-subtle)] overflow-x-clip transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-12 sm:pt-16 pb-[calc(6.5rem+env(safe-area-inset-bottom))] md:pb-12">
        {/* Monumental Editorial Closing Statement (omitted on /kontak to avoid repetition) */}
        {currentPath !== '/kontak' && (
          <div className="pb-10 sm:pb-14">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-[var(--ink-secondary)]">
                <span
                  className="inline-block w-2 h-2 rounded-full bg-[var(--status-success)] shrink-0"
                  aria-hidden="true"
                />
                <span>{PROFILE.availability}</span>
              </div>
              <span className="font-mono text-xs text-[var(--ink-muted)]">
                Lamongan, ID · {wibTime} WIB
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-end">
              <div className="lg:col-span-8 min-w-0">
                <h2 className="font-display text-[clamp(2.2rem,6vw,4.5rem)] font-extrabold text-[var(--ink-primary)] tracking-[-0.04em] leading-[0.98]">
                  <MaskLine>
                    Mari Bangun{' '}
                    <span
                      style={{ fontFamily: 'var(--font-serif)' }}
                      className="italic font-normal text-[var(--accent-text)] tracking-normal"
                    >
                      Sesuatu
                    </span>
                  </MaskLine>
                  <MaskLine delay={0.07}>yang Terpakai Nyata.</MaskLine>
                </h2>

                {/* One-Click Direct Email Signature Trigger */}
                <div className="mt-5 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    data-cursor="Salin Email"
                    aria-label={`Salin alamat email ${PROFILE.links.email}`}
                    className="group inline-flex items-center gap-2.5 min-h-[44px] px-4 py-2 rounded-full bg-[var(--surface-band)] border border-[var(--border-subtle)] hover:border-[var(--accent-primary)] text-xs sm:text-sm font-mono text-[var(--ink-primary)] active:scale-[0.98] transition-all duration-150"
                  >
                    <span className="truncate">{PROFILE.links.email}</span>
                    {copied ? (
                      <Check className="w-3.5 h-3.5 text-[var(--status-success)] shrink-0" aria-hidden="true" />
                    ) : (
                      <Copy className="w-3.5 h-3.5 text-[var(--ink-muted)] group-hover:text-[var(--accent-text)] shrink-0 transition-colors" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-stretch gap-2.5">
                <MagneticAction className="w-full">
                  <RouteLink
                    to="/kontak"
                    data-cursor="Buka Kontak"
                    className="group w-full min-h-[48px] inline-flex items-center justify-between gap-3 px-5 py-3 rounded-xl text-sm font-semibold bg-[var(--accent-primary)] text-[var(--accent-on-primary)] hover:bg-[var(--accent-primary-hover)] active:scale-[0.98] transition-all duration-150"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Mulai Diskusi</span>
                    </span>
                    <ArrowUpRight
                      className="w-4 h-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </RouteLink>
                </MagneticAction>
                <a
                  href={PROFILE.cvRequestMailto}
                  className="w-full min-h-[48px] inline-flex items-center justify-between gap-3 px-5 py-3 rounded-xl text-sm font-medium bg-[var(--surface-card)] text-[var(--ink-primary)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-hover)] active:scale-[0.98] transition-all duration-150"
                >
                  <span className="inline-flex items-center gap-2">
                    <FileText className="w-4 h-4 text-[var(--ink-secondary)] shrink-0" aria-hidden="true" />
                    <span>Minta CV via Email</span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[var(--ink-muted)] shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        )}

        <HairlineDraw />

        {/* Architectural Navigation & Social Row */}
        <div className="py-8 grid grid-cols-1 md:grid-cols-12 gap-8 border-b border-[var(--border-subtle)]">
          {/* Identity */}
          <div className="md:col-span-5 min-w-0">
            <div className="flex items-center gap-2.5">
              <span
                className="inline-block w-2 h-2 rounded-full bg-[var(--accent-primary)] shrink-0"
                aria-hidden="true"
              />
              <span className="font-display text-base font-semibold text-[var(--ink-primary)] leading-snug">
                {PROFILE.name}
              </span>
            </div>
            <p className="mt-2.5 text-sm text-[var(--ink-secondary)] max-w-sm leading-relaxed">
              {PROFILE.role} · {PROFILE.major} ({PROFILE.semester}) di{' '}
              {PROFILE.university}.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-4 min-w-0">
            <p className="font-mono text-[11px] text-[var(--ink-muted)] mb-2">
              Halaman
            </p>
            <ul className="grid grid-cols-2 gap-x-4 text-sm">
              {NAV_ITEMS.map((item) => {
                const isActive = currentPath === item.path;
                return (
                  <li key={item.path}>
                    <RouteLink
                      to={item.path}
                      aria-current={isActive ? 'page' : undefined}
                      className={`inline-flex items-center min-h-[44px] py-1.5 rounded-lg transition-colors active:opacity-80 ${
                        isActive
                          ? 'text-[var(--accent-text)] font-semibold'
                          : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                      }`}
                    >
                      {item.label}
                    </RouteLink>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Social & Utility */}
          <div className="md:col-span-3 flex flex-col md:items-end justify-between gap-4 min-w-0">
            <div>
              <p className="font-mono text-[11px] text-[var(--ink-muted)] mb-2.5 md:text-right">
                Profil & Kanal
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={`mailto:${PROFILE.links.email}`}
                  aria-label="Email"
                  className="w-11 h-11 rounded-full bg-[var(--surface-card)] border border-[var(--border-subtle)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-text)] active:scale-95 text-[var(--ink-secondary)] flex items-center justify-center transition-all duration-150"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="w-11 h-11 rounded-full bg-[var(--surface-card)] border border-[var(--border-subtle)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-text)] active:scale-95 text-[var(--ink-secondary)] flex items-center justify-center transition-all duration-150"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-11 h-11 rounded-full bg-[var(--surface-card)] border border-[var(--border-subtle)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-text)] active:scale-95 text-[var(--ink-secondary)] flex items-center justify-center transition-all duration-150"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
                <a
                  href={PROFILE.links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-11 h-11 rounded-full bg-[var(--surface-card)] border border-[var(--border-subtle)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-text)] active:scale-95 text-[var(--ink-secondary)] flex items-center justify-center transition-all duration-150"
                >
                  <InstagramIcon className="w-4 h-4" />
                </a>
              </div>
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              className="group inline-flex items-center gap-2 min-h-[44px] px-2 -mx-2 md:mx-0 rounded-lg text-sm font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] active:bg-[var(--surface-band)] transition-colors"
            >
              <span>Kembali ke Atas</span>
              <ArrowUp
                className="w-4 h-4 transition-transform duration-150 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        {/* Bottom Copyright + Studio Interactive Controls Strip */}
        <div className="pt-5 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-3 text-xs text-[var(--ink-muted)]">
          <p className="leading-relaxed">
            © {CURRENT_YEAR} {PROFILE.name}. Seluruh hak cipta dilindungi.
          </p>
          <div className="flex flex-wrap items-center gap-2">
            {/* Live Studio Accent Swatch Switcher */}
            <div
              role="group"
              aria-label="Pilih warna aksen studio"
              className="inline-flex items-center gap-0.5 px-1.5 rounded-full bg-[var(--surface-band)] border border-[var(--border-subtle)]"
            >
              {ACCENT_OPTIONS.map((opt) => {
                const isSelected = accent === opt.id;
                const dotColor = theme === 'light' ? opt.swatchLight : opt.swatchDark;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-label={opt.label}
                    aria-pressed={isSelected}
                    title={opt.label}
                    onClick={() => setAccent(opt.id)}
                    className="inline-flex items-center justify-center w-11 h-11 rounded-full active:scale-90 transition-transform"
                  >
                    <span
                      style={{ backgroundColor: dotColor }}
                      className={`w-3.5 h-3.5 rounded-full transition-all duration-150 ${
                        isSelected
                          ? 'ring-2 ring-offset-2 ring-offset-[var(--surface-band)] ring-[var(--ink-primary)] scale-110'
                          : 'opacity-70 hover:opacity-100'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Blueprint X-Ray Toggle */}
            <button
              type="button"
              onClick={toggleBlueprint}
              aria-pressed={blueprint}
              data-cursor={blueprint ? 'Tutup X-Ray' : 'Mode X-Ray'}
              aria-label="Aktifkan atau matikan mode inspektor Blueprint (Shift+B)"
              className={`inline-flex items-center gap-1.5 min-h-[44px] px-3 rounded-full font-mono text-xs border active:scale-95 transition-all duration-150 ${
                blueprint
                  ? 'bg-[var(--accent-primary)] text-[var(--accent-on-primary)] border-[var(--accent-primary)] font-semibold'
                  : 'bg-[var(--surface-band)] text-[var(--ink-secondary)] border-[var(--border-subtle)] hover:text-[var(--accent-text)] hover:border-[var(--accent-primary)]'
              }`}
            >
              <Compass className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Blueprint</span>
            </button>

            {onOpenTerminal && (
              <button
                type="button"
                onClick={onOpenTerminal}
                data-cursor="Buka CLI"
                aria-label="Buka mode terminal interaktif"
                className="inline-flex items-center gap-1.5 min-h-[44px] px-3 rounded-full font-mono text-xs bg-[var(--surface-band)] text-[var(--ink-secondary)] border border-[var(--border-subtle)] hover:text-[var(--accent-text)] hover:border-[var(--accent-primary)] active:scale-95 transition-all duration-150"
              >
                <Terminal className="w-3.5 h-3.5" aria-hidden="true" />
                <span>CLI Mode</span>
              </button>
            )}
          </div>
        </div>

        {/* Interactive Kinetic Editorial Monolith Signature */}
        <GsapScrollParallax
          fromY={18}
          toY={-6}
          aria-hidden="true"
          className="mt-6 sm:mt-8 overflow-hidden select-none"
        >
          <p className="inline-flex items-baseline font-display text-[clamp(3.2rem,14vw,11rem)] font-extrabold tracking-[-0.055em] leading-[0.86] whitespace-nowrap">
            {MONOLITH_CHARS.map((char, idx) => (
              <motion.span
                key={`${char}-${idx}`}
                whileHover={
                  prefersReducedMotion
                    ? undefined
                    : { y: -12, transition: { type: 'spring', stiffness: 380, damping: 18 } }
                }
                className={`inline-block transition-colors duration-200 cursor-default ${
                  char === '.'
                    ? 'text-[var(--accent-primary)] opacity-85'
                    : 'text-[var(--border-subtle)] opacity-45 hover:text-[var(--accent-text)] hover:opacity-95'
                }`}
              >
                {char}
              </motion.span>
            ))}
          </p>
        </GsapScrollParallax>
      </div>
    </footer>
  );
}
