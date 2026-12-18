import { useCallback, useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolioData';
import { RouterContext, useRouter } from './useRouter';

const VALID_ROUTES = {
  '/': `${PROFILE.name} | Full Stack Web Developer`,
  '/proyek': `Proyek | ${PROFILE.name}`,
  '/tentang': `Tentang | ${PROFILE.name}`,
  '/kontak': `Kontak | ${PROFILE.name}`,
};

function normalizePath(pathname) {
  if (!pathname || pathname === '/') return '/';
  const cleaned = pathname.replace(/\/+$/, '').toLowerCase();
  return Object.hasOwn(VALID_ROUTES, cleaned) ? cleaned : '/';
}

export function RouterProvider({ children }) {
  const [currentPath, setCurrentPath] = useState(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/'
  );

  useEffect(() => {
    document.title = VALID_ROUTES[currentPath] || VALID_ROUTES['/'];
  }, [currentPath]);

  useEffect(() => {
    const handlePopState = () => {
      const nextPath = normalizePath(window.location.pathname);
      setCurrentPath(nextPath);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((to) => {
    const nextPath = normalizePath(to);
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
    setCurrentPath(nextPath);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  return (
    <RouterContext.Provider value={{ currentPath, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function RouteLink({ to, onClick, children, ...rest }) {
  const { navigate } = useRouter();

  const handleClick = (e) => {
    // Biarkan klik dengan tombol tengah / Ctrl / Cmd / Shift membuka tab baru secara alami
    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey
    ) {
      return;
    }

    e.preventDefault();
    if (onClick) onClick(e);
    navigate(to);
  };

  return (
    <a href={to} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
