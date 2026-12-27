import { useCallback, useState } from 'react';

const key = 'ridho-v2:intro-seen';
let seenInMemory = false;

function hasSeenIntro() {
  try {
    return sessionStorage.getItem(key) === '1' || seenInMemory;
  } catch {
    return seenInMemory;
  }
}

export function useOpeningSession() {
  const [seen] = useState(hasSeenIntro);
  const markSeen = useCallback(() => {
    seenInMemory = true;
    try {
      sessionStorage.setItem(key, '1');
    } catch {
      // The in-memory flag still prevents repeats during this page lifetime.
    }
  }, []);
  return { seen, markSeen };
}
