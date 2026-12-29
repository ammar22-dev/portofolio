import { createContext, useContext } from 'react';

export const SmoothScrollContext = createContext({
  scrollToTop: () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },
  scrollToTarget: () => {},
  stop: () => {},
  start: () => {},
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}
