import { useSyncExternalStore } from 'react';

// Cermin baca-saja dari Music Player. Pemutar tetap satu-satunya pemilik audio dan playlist.
let snapshot = { track: null, playing: false };
const listeners = new Set();

export function publishNowPlaying(track, playing) {
  // Widget tetap idle sampai pengguna benar-benar memutar lagu.
  if (!snapshot.track && !playing) return;
  snapshot = { track: track ?? null, playing };
  listeners.forEach((notify) => notify());
}

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export const useNowPlaying = () => useSyncExternalStore(subscribe, () => snapshot);
