import { ArrowUp, Mail } from 'lucide-react';
import { RouteLink } from '../context/RouterContext';
import { useRouter } from '../context/useRouter';
import { NAV_ITEMS, PROFILE } from '../data/portfolioData';
import { GithubIcon, InstagramIcon, LinkedinIcon } from './SocialIcons';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const { currentPath } = useRouter();

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0C0E10] border-t border-[#262B33] overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-7 sm:py-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pb-6 border-b border-[#262B33]">
          {/* Identity */}
          <div className="md:col-span-5 min-w-0">
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-lg bg-[#191D23] border border-[#262B33] flex items-center justify-center font-mono text-xs font-semibold text-[#67B7B2] shrink-0">
                MA
              </span>
              <span className="font-display text-base font-semibold text-[#F3F4F2] leading-snug">
                {PROFILE.name}
              </span>
            </div>
            <p className="mt-3 text-sm text-[#A1A7B0] max-w-sm leading-relaxed">
              {PROFILE.role} · {PROFILE.major} ({PROFILE.semester}) di{' '}
              {PROFILE.university}.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-4 min-w-0">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6E7580] mb-3">
              Navigasi
            </p>
            <ul className="grid grid-cols-2 gap-y-1.5 gap-x-4 text-sm">
              {NAV_ITEMS.map((item) => {
                const isActive = currentPath === item.path;
                return (
                  <li key={item.path}>
                    <RouteLink
                      to={item.path}
                      aria-current={isActive ? 'page' : undefined}
                      className={`inline-block py-1 transition-colors ${
                        isActive
                          ? 'text-[#67B7B2] font-medium'
                          : 'text-[#A1A7B0] hover:text-[#F3F4F2]'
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
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6E7580] mb-3 md:text-right">
                Profil
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={`mailto:${PROFILE.links.email}`}
                  aria-label="Email"
                  className="w-10 h-10 sm:w-9 sm:h-9 rounded-lg bg-[#13161A] border border-[#262B33] hover:border-[#67B7B2] hover:-translate-y-0.5 text-[#A1A7B0] hover:text-[#67B7B2] flex items-center justify-center transition-all duration-200"
                >
                  <Mail className="w-4 h-4" />
                </a>
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="w-10 h-10 sm:w-9 sm:h-9 rounded-lg bg-[#13161A] border border-[#262B33] hover:border-[#67B7B2] hover:-translate-y-0.5 text-[#A1A7B0] hover:text-[#67B7B2] flex items-center justify-center transition-all duration-200"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-10 h-10 sm:w-9 sm:h-9 rounded-lg bg-[#13161A] border border-[#262B33] hover:border-[#67B7B2] hover:-translate-y-0.5 text-[#A1A7B0] hover:text-[#67B7B2] flex items-center justify-center transition-all duration-200"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
                <a
                  href={PROFILE.links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-10 h-10 sm:w-9 sm:h-9 rounded-lg bg-[#13161A] border border-[#262B33] hover:border-[#67B7B2] hover:-translate-y-0.5 text-[#A1A7B0] hover:text-[#67B7B2] flex items-center justify-center transition-all duration-200"
                >
                  <InstagramIcon className="w-4 h-4" />
                </a>
              </div>
            </div>

            <button
              type="button"
              onClick={handleScrollTop}
              className="group inline-flex items-center gap-1.5 py-1.5 font-mono text-xs uppercase tracking-wider text-[#A1A7B0] hover:text-[#67B7B2] transition-colors cursor-pointer"
            >
              <span>Kembali ke Atas</span>
              <ArrowUp className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="pt-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#6E7580]">
          <p className="leading-relaxed">
            © {CURRENT_YEAR} {PROFILE.name}. Seluruh hak cipta dilindungi.
          </p>
          <p className="font-mono text-[11px] leading-relaxed">
            {PROFILE.location}
          </p>
        </div>
      </div>
    </footer>
  );
}
