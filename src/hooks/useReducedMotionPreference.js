import { useSyncExternalStore } from 'react';

const query = '(prefers-reduced-motion: reduce)';
const getSnapshot = () => window.matchMedia(query).matches;
const subscribe = (listener) => {
  const media = window.matchMedia(query);
  media.addEventListener('change', listener);
  return () => media.removeEventListener('change', listener);
};

export function useReducedMotionPreference() {
  return useSyncExternalStore(subscribe, getSnapshot, () => true);
}
