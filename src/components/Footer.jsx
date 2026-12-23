import { ArrowUp, FileText, Mail } from 'lucide-react';
import { RouteLink } from '../context/RouterContext';
import { useRouter } from '../context/useRouter';
import { useSmoothScroll } from '../context/useSmoothScroll';
import { NAV_ITEMS, PROFILE } from '../data/portfolioData';
import { GithubIcon, InstagramIcon, LinkedinIcon } from './SocialIcons';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const { currentPath } = useRouter();
  const { scrollToTop } = useSmoothScroll();

  const handleScrollTop = () => {
    scrollToTop();
  };

  return (
    <footer className="bg-[var(--surface-ground)] border-t border-[var(--border-subtle)] overflow-x-clip transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-9 pb-[calc(6.5rem+env(safe-area-inset-bottom))] md:py-12">
        {/* Quiet Editorial Closing Band (omitted on /kontak to avoid repetition) */}
        {currentPath !== '/kontak' && (
          <div className="pb-8 mb-8 border-b border-[var(--border-subtle)] flex flex-col md:flex-row md:items-center md:justify-between gap-5">
            <div className="min-w-0">
              <p className="text-xs font-medium text-[var(--ink-muted)]">
                Kolaborasi & Magang
              </p>
              <p className="mt-1.5 font-display text-lg sm:text-xl font-semibold text-[var(--ink-primary)] tracking-tight">
                Tertarik berdiskusi tentang proyek web atau kesempatan magang?
              </p>
            </div>
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 shrink-0">
              <RouteLink
                to="/kontak"
                className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-[var(--accent-primary)] text-[var(--accent-on-primary)] hover:bg-[var(--accent-primary-hover)] active:scale-[0.98] transition-all duration-150"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>Hubungi Saya</span>
              </RouteLink>
              <a
                href={PROFILE.cvRequestMailto}
                className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium bg-[var(--surface-card)] text-[var(--ink-primary)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-hover)] active:scale-[0.98] transition-all duration-150"
              >
                <FileText className="w-4 h-4 text-[var(--ink-secondary)]" aria-hidden="true" />
                <span>Minta CV via Email</span>
              </a>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-7 border-b border-[var(--border-subtle)]">
          {/* Identity */}
          <div className="md:col-span-5 min-w-0">
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-lg bg-[var(--surface-card)] border border-[var(--border-subtle)] flex items-center justify-center font-mono text-xs font-semibold text-[var(--ink-primary)] shrink-0">
                {PROFILE.monogram}
              </span>
              <span className="font-display text-base font-semibold text-[var(--ink-primary)] leading-snug">
                {PROFILE.name}
              </span>
            </div>
            <p className="mt-3 text-sm text-[var(--ink-secondary)] max-w-sm leading-relaxed">
              {PROFILE.role} · {PROFILE.major} ({PROFILE.semester}) di{' '}
              {PROFILE.university}.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-4 min-w-0">
            <p className="text-xs font-medium text-[var(--ink-muted)] mb-2">
              Navigasi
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
                          ? 'text-[var(--ink-primary)] font-semibold'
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

          {/* Social & Back to top */}
          <div className="md:col-span-3 flex flex-col md:items-end justify-between gap-5 min-w-0">
            <div>
              <p className="text-xs font-medium text-[var(--ink-muted)] mb-3 md:text-right">
                Profil
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={`mailto:${PROFILE.links.email}`}
                  aria-label="Email"
                  className="w-11 h-11 rounded-lg bg-[var(--surface-card)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)] active:scale-95 text-[var(--ink-secondary)] flex items-center justify-center transition-all duration-150"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="w-11 h-11 rounded-lg bg-[var(--surface-card)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)] active:scale-95 text-[var(--ink-secondary)] flex items-center justify-center transition-all duration-150"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-11 h-11 rounded-lg bg-[var(--surface-card)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)] active:scale-95 text-[var(--ink-secondary)] flex items-center justify-center transition-all duration-150"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
                <a
                  href={PROFILE.links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-11 h-11 rounded-lg bg-[var(--surface-card)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)] active:scale-95 text-[var(--ink-secondary)] flex items-center justify-center transition-all duration-150"
                >
                  <InstagramIcon className="w-4 h-4" />
                </a>
              </div>
            </div>

            <button
              type="button"
              onClick={handleScrollTop}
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

        {/* Bottom Copyright Strip */}
        <div className="pt-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[var(--ink-muted)]">
          <p className="leading-relaxed">
            © {CURRENT_YEAR} {PROFILE.name}. Seluruh hak cipta dilindungi.
          </p>
          <p className="font-mono text-xs leading-relaxed">
            {PROFILE.location}
          </p>
        </div>
      </div>
    </footer>
  );
}
