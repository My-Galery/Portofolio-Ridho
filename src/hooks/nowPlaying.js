import { useSyncExternalStore } from 'react';

// Cermin baca-saja dari Music Player. Pemutar tetap satu-satunya pemilik audio dan playlist.
let snapshot = { track: null, playing: false };
const listeners = new Set();

export function publishNowPlaying(track, playing, attempted = false) {
  // Widget tetap idle sampai pengguna benar-benar memutar lagu.
  if (!snapshot.track && !playing && !attempted) return;
  snapshot = { track: track ?? null, playing };
  listeners.forEach((notify) => notify());
}

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export const useNowPlaying = () => useSyncExternalStore(subscribe, () => snapshot);

// Detail pemutar dan kendali untuk popup. Fungsinya milik Music Player, jadi audionya tetap satu.
let deck = { time: 0, duration: 0, ready: false, loading: false, failed: false, canPrev: false, canNext: false };
let controls = {};
export function publishDeck(next) {
  deck = next;
  listeners.forEach((notify) => notify());
}
export const bindPlayer = (next) => { controls = next; };
export const player = {
  toggle: () => controls.toggle?.(),
  skip: (step) => controls.skip?.(step),
  seek: (value) => controls.seek?.(value),
  select: (index) => controls.select?.(index),
};
export const useDeck = () => useSyncExternalStore(subscribe, () => deck);
