import { useCallback, useLayoutEffect, useRef } from 'react';

const stateKey = '__ridhoScroll';
const storagePrefix = 'ridho-v2:scroll:';

function ensureEntry() {
  const current = window.history.state?.[stateKey];
  if (current?.url === window.location.href && current.id) return current;
  const entry = {
    id: globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random()}`,
    url: window.location.href,
  };
  try {
    window.history.replaceState({ ...window.history.state, [stateKey]: entry }, '');
  } catch {
    // The browser may disallow history state in some environments.
  }
  return entry;
}

function readPosition() {
  const entry = ensureEntry();
  let saved = entry;
  try {
    saved = JSON.parse(window.sessionStorage.getItem(storagePrefix + entry.id)) || entry;
  } catch {
    // Fall back to the history entry when storage is unavailable.
  }
  return saved?.url === window.location.href && Number.isFinite(saved.x) && Number.isFinite(saved.y)
    ? saved : null;
}

// Run before React mounts, so the browser and application do not both restore scroll.
export function initializeScrollRestoration() {
  if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';
  return { position: readPosition(), hash: window.location.hash, url: window.location.href };
}

function restoreLocation(location) {
  if (location.url !== window.location.href) return;
  if (location.position) {
    window.scrollTo({ left: location.position.x, top: location.position.y, behavior: 'instant' });
  } else if (location.hash) {
    let id;
    try { id = decodeURIComponent(location.hash.slice(1)); } catch { return; }
    const target = document.getElementById(id) || document.getElementsByName(id)[0];
    target?.scrollIntoView({ behavior: 'instant' });
  }
}

export function useScrollRestoration(initialLocation) {
  const initial = useRef(initialLocation);
  const restoreInitial = useCallback(() => restoreLocation(initial.current), []);

  useLayoutEffect(() => {
    restoreInitial();
    let popFrame;
    let loadFrame;

    function save() {
      const entry = ensureEntry();
      const position = { ...entry, x: window.scrollX, y: window.scrollY };
      try {
        window.sessionStorage.setItem(storagePrefix + entry.id, JSON.stringify(position));
      } catch {
        try {
          window.history.replaceState({ ...window.history.state, [stateKey]: position }, '');
        } catch {
          // Navigation still works if both storage mechanisms are unavailable.
        }
      }
    }

    function onScroll() {
      save();
    }

    function onLinkClick(event) {
      const link = event.target.closest?.('a[href]');
      if (link && link.origin === window.location.origin && link.pathname === window.location.pathname
        && link.search === window.location.search) save();
    }

    function onPopState() {
      window.cancelAnimationFrame(popFrame);
      const entry = window.history.state?.[stateKey];
      if (!entry || entry.url !== window.location.href) {
        // A new fragment navigation should retain the browser's anchor behavior.
        ensureEntry();
        return;
      }
      const location = { position: readPosition(), hash: window.location.hash, url: window.location.href };
      popFrame = window.requestAnimationFrame(() => restoreLocation(location));
    }

    // Fragment navigation can run after React's layout effect on a reload.
    function afterLoad() {
      loadFrame = window.requestAnimationFrame(restoreInitial);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pagehide', save);
    window.addEventListener('popstate', onPopState);
    if (document.readyState === 'complete') afterLoad();
    else window.addEventListener('load', afterLoad, { once: true });
    document.addEventListener('click', onLinkClick, true);
    return () => {
      window.cancelAnimationFrame(popFrame);
      window.cancelAnimationFrame(loadFrame);
      window.removeEventListener('load', afterLoad);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pagehide', save);
      window.removeEventListener('popstate', onPopState);
      document.removeEventListener('click', onLinkClick, true);
    };
  }, [restoreInitial]);

  return restoreInitial;
}
