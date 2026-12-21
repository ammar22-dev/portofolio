import { ArrowUp, Mail } from 'lucide-react';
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
    <footer className="bg-[#0C0E10] border-t border-[#262B33] overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8 sm:py-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-7 border-b border-[#262B33]">
          {/* Identity */}
          <div className="md:col-span-5 min-w-0">
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-lg bg-[#191D23] border border-[#262B33] flex items-center justify-center font-mono text-xs font-semibold text-[#F3F4F2] shrink-0">
                {PROFILE.monogram}
              </span>
              <span className="font-display text-base font-semibold text-[#F3F4F2] leading-snug">
                {PROFILE.name}
              </span>
            </div>
            <p className="mt-3 text-sm text-[#A9B0BA] max-w-sm leading-relaxed">
              {PROFILE.role} · {PROFILE.major} ({PROFILE.semester}) di{' '}
              {PROFILE.university}.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-4 min-w-0">
            <p className="text-xs font-medium text-[#8A929F] mb-2">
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
                          ? 'text-[#F3F4F2] font-semibold'
                          : 'text-[#A9B0BA] hover:text-[#F3F4F2]'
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
              <p className="text-xs font-medium text-[#8A929F] mb-3 md:text-right">
                Profil
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={`mailto:${PROFILE.links.email}`}
                  aria-label="Email"
                  className="w-11 h-11 rounded-lg bg-[#13161A] border border-[#262B33] hover:border-[#373E4A] hover:text-[#F3F4F2] active:scale-95 text-[#A9B0BA] flex items-center justify-center transition-all duration-150"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="w-11 h-11 rounded-lg bg-[#13161A] border border-[#262B33] hover:border-[#373E4A] hover:text-[#F3F4F2] active:scale-95 text-[#A9B0BA] flex items-center justify-center transition-all duration-150"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-11 h-11 rounded-lg bg-[#13161A] border border-[#262B33] hover:border-[#373E4A] hover:text-[#F3F4F2] active:scale-95 text-[#A9B0BA] flex items-center justify-center transition-all duration-150"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
                <a
                  href={PROFILE.links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-11 h-11 rounded-lg bg-[#13161A] border border-[#262B33] hover:border-[#373E4A] hover:text-[#F3F4F2] active:scale-95 text-[#A9B0BA] flex items-center justify-center transition-all duration-150"
                >
                  <InstagramIcon className="w-4 h-4" />
                </a>
              </div>
            </div>

            <button
              type="button"
              onClick={handleScrollTop}
              className="group inline-flex items-center gap-2 min-h-[44px] px-2 -mx-2 md:mx-0 rounded-lg text-sm font-medium text-[#A9B0BA] hover:text-[#F3F4F2] active:bg-[#13161A] transition-colors"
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
        <div className="pt-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#8A929F]">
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
