import { useCallback, useEffect, useState } from 'react';
import { PROFILE, PROJECTS } from '../data/portfolioData';
import { RouterContext, useRouter } from './useRouter';

const VALID_ROUTES = {
  '/': `${PROFILE.name} | Full Stack Web Developer`,
  '/proyek': `Proyek | ${PROFILE.name}`,
  '/tentang': `Tentang | ${PROFILE.name}`,
  '/kontak': `Kontak | ${PROFILE.name}`,
};

function findProjectById(slug) {
  if (!slug) return null;
  const cleaned = slug.trim().toLowerCase();
  return PROJECTS.find((project) => project.id === cleaned) || null;
}

function safeDecodeURIComponent(value) {
  try {
    return decodeURIComponent(value);
  } catch {
    return null;
  }
}

function normalizePathname(pathname) {
  const raw = String(pathname || '/').trim();
  const collapsed = raw.replace(/^\/+/, '/');
  const withLeadingSlash = collapsed.startsWith('/') ? collapsed : `/${collapsed}`;
  if (withLeadingSlash === '/') return '/';
  return withLeadingSlash.replace(/\/+$/, '').toLowerCase();
}

function safeHistoryUpdate(method, targetUrl) {
  try {
    const safeUrl = targetUrl.startsWith('/')
      ? targetUrl.replace(/^\/+/, '/')
      : `/${targetUrl}`;
    const currentFull = `${window.location.pathname}${window.location.search}`;
    if (currentFull !== safeUrl) {
      window.history[method]({}, '', safeUrl);
    }
  } catch {
    // Abaikan bila history API dibatasi oleh lingkungan browser
  }
}

function parseLocation(pathname, search = '') {
  const cleanSearch = search && search.startsWith('?') ? search : search ? `?${search}` : '';
  const params = new URLSearchParams(cleanSearch);
  const rawPath = normalizePathname(pathname);

  // Support canonical deep link: /proyek/:projectId
  if (rawPath.startsWith('/proyek/')) {
    const slug = safeDecodeURIComponent(rawPath.slice('/proyek/'.length));
    const matched = slug ? findProjectById(slug) : null;
    if (matched) {
      return {
        pagePath: '/proyek',
        search: cleanSearch,
        projectId: matched.id,
        unknownPath: null,
      };
    }
    return {
      pagePath: '/404',
      search: cleanSearch,
      projectId: null,
      unknownPath: rawPath,
    };
  }

  if (!Object.hasOwn(VALID_ROUTES, rawPath)) {
    return {
      pagePath: '/404',
      search: cleanSearch,
      projectId: null,
      unknownPath: rawPath,
    };
  }

  const studiParam = params.get('studi');
  const matchedQueryProject = findProjectById(studiParam);

  return {
    pagePath: rawPath,
    search: cleanSearch,
    projectId: matchedQueryProject ? matchedQueryProject.id : null,
    unknownPath: null,
  };
}

function buildUrlForProject(pagePath, currentSearch, projectId) {
  if (pagePath === '/proyek') {
    return `/proyek/${encodeURIComponent(projectId)}`;
  }

  const params = new URLSearchParams(currentSearch);
  params.set('studi', projectId);
  const qs = params.toString();
  return qs ? `${pagePath}?${qs}` : pagePath;
}

function buildUrlWithoutProject(pagePath, currentSearch) {
  const params = new URLSearchParams(currentSearch);
  params.delete('studi');
  const qs = params.toString();
  return qs ? `${pagePath}?${qs}` : pagePath;
}

export function RouterProvider({ children }) {
  const [routeState, setRouteState] = useState(() => {
    if (typeof window === 'undefined') {
      return { pagePath: '/', search: '', projectId: null, unknownPath: null };
    }
    return parseLocation(window.location.pathname, window.location.search);
  });
  const [activeShotIndex, setActiveShotIndex] = useState(0);

  useEffect(() => {
    const activeProject = findProjectById(routeState.projectId);
    if (activeProject) {
      document.title = `${activeProject.name} | ${PROFILE.name}`;
    } else if (routeState.pagePath === '/404') {
      document.title = `404 Halaman Tidak Ditemukan | ${PROFILE.name}`;
    } else {
      document.title = VALID_ROUTES[routeState.pagePath] || VALID_ROUTES['/'];
    }
  }, [routeState.pagePath, routeState.projectId]);

  useEffect(() => {
    const handlePopState = () => {
      const next = parseLocation(window.location.pathname, window.location.search);
      setRouteState((prev) => {
        if (prev.pagePath !== next.pagePath) {
          window.scrollTo({ top: 0, behavior: 'auto' });
        }
        return next;
      });
      setActiveShotIndex(0);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((to) => {
    const [rawPathname, rawQuery = ''] = String(to || '/').split('?');
    const search = rawQuery ? `?${rawQuery}` : '';
    const next = parseLocation(rawPathname, search);

    const targetUrl = next.projectId
      ? buildUrlForProject(next.pagePath, next.search, next.projectId)
      : next.pagePath === '/404'
        ? `${next.unknownPath || normalizePathname(rawPathname)}${next.search}`
        : `${next.pagePath}${next.search}`;

    safeHistoryUpdate('pushState', targetUrl);

    setActiveShotIndex(0);
    setRouteState((prev) => {
      if (prev.pagePath !== next.pagePath) {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
      return next;
    });
  }, []);

  const openProject = useCallback((projectOrId, shotIndex = 0) => {
    const id = typeof projectOrId === 'string' ? projectOrId : projectOrId?.id;
    const matched = findProjectById(id);
    if (!matched) return;

    setActiveShotIndex(Math.max(0, shotIndex));
    setRouteState((prev) => {
      const targetUrl = buildUrlForProject(prev.pagePath, prev.search, matched.id);
      safeHistoryUpdate('pushState', targetUrl);
      const [, rawQuery = ''] = targetUrl.split('?');
      return {
        pagePath: prev.pagePath,
        search: rawQuery ? `?${rawQuery}` : '',
        projectId: matched.id,
        unknownPath: null,
      };
    });
  }, []);

  const switchProject = useCallback((projectOrId) => {
    const id = typeof projectOrId === 'string' ? projectOrId : projectOrId?.id;
    const matched = findProjectById(id);
    if (!matched) return;

    setActiveShotIndex(0);
    setRouteState((prev) => {
      const targetUrl = buildUrlForProject(prev.pagePath, prev.search, matched.id);
      safeHistoryUpdate('replaceState', targetUrl);
      const [, rawQuery = ''] = targetUrl.split('?');
      return {
        pagePath: prev.pagePath,
        search: rawQuery ? `?${rawQuery}` : '',
        projectId: matched.id,
        unknownPath: null,
      };
    });
  }, []);

  const closeProject = useCallback(() => {
    setActiveShotIndex(0);
    setRouteState((prev) => {
      if (!prev.projectId) return prev;
      const targetUrl = buildUrlWithoutProject(prev.pagePath, prev.search);
      safeHistoryUpdate('replaceState', targetUrl);
      const [, rawQuery = ''] = targetUrl.split('?');
      return {
        pagePath: prev.pagePath,
        search: rawQuery ? `?${rawQuery}` : '',
        projectId: null,
        unknownPath: null,
      };
    });
  }, []);

  return (
    <RouterContext.Provider
      value={{
        currentPath: routeState.pagePath,
        search: routeState.search,
        unknownPath: routeState.unknownPath,
        activeProjectId: routeState.projectId,
        activeShotIndex,
        navigate,
        openProject,
        switchProject,
        closeProject,
      }}
    >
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
