import { createContext, useContext } from 'react';

export const RouterContext = createContext({
  currentPath: '/',
  search: '',
  unknownPath: null,
  activeProjectId: null,
  activeShotIndex: 0,
  navigate: () => {},
  openProject: () => {},
  switchProject: () => {},
  closeProject: () => {},
});

export function useRouter() {
  return useContext(RouterContext);
}
