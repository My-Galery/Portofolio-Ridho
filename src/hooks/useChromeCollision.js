import { useEffect, useState } from 'react';

const targets = { brand: '.site-brand', dock: '.site-dock .dock', widget: '.now-widget' };
const controls = 'input, textarea, select, button, a[href]';

const overlaps = (a, b) => a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
const visible = (el) => el.checkVisibility?.({ opacityProperty: true, visibilityProperty: true }) ?? true;

// Cari elemen navigasi yang sedang menimpa teks atau kontrol halaman.
function findCollisions() {
  const zones = Object.entries(targets)
    .map(([name, selector]) => [name, document.querySelector(selector)?.getBoundingClientRect()])
    .filter(([, rect]) => rect);
  const hit = {};
  const test = (element, rects) => {
    for (const [name, zone] of zones) {
      if (!hit[name] && [...rects].some((r) => r.width && overlaps(r, zone)) && visible(element)) hit[name] = true;
    }
  };
  const root = document.getElementById('root');
  // Dari lapisan transisi, hanya tulisan besarnya yang dihitung sebagai konten.
  const skip = (el) => el.closest('.site-chrome, .sr-only, .hero-playground')
    || (el.closest('.pt') && !el.closest('.pt-word'));

  root.querySelectorAll(controls).forEach((el) => { if (!skip(el)) test(el, el.getClientRects()); });

  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const parent = node.parentElement;
    if (!node.textContent.trim() || skip(parent)) continue;
    range.selectNodeContents(node);
    test(parent, range.getClientRects());
  }
  return hit;
}

export function useChromeCollision(active) {
  const [hit, setHit] = useState({});
  const [forced, setForced] = useState(false);

  useEffect(() => {
    if (!active) return;
    let timer;
    let openedAt = null;
    const measure = () => {
      timer = undefined;
      const next = findCollisions();
      setHit((old) => (Object.keys(targets).every((key) => old[key] === next[key]) ? old : next));
    };
    const schedule = () => { timer ??= setTimeout(measure, 80); };
    const onScroll = () => {
      // Menu yang dibuka manual menutup lagi setelah pengguna menggulir.
      openedAt ??= window.scrollY;
      if (Math.abs(window.scrollY - openedAt) > 24) { setForced(false); openedAt = window.scrollY; }
      schedule();
    };
    const onKey = (e) => { if (e.key === 'Escape') setForced(false); };
    // Interval menangkap perubahan tanpa scroll, misalnya animasi masuk konten.
    const interval = setInterval(schedule, 500);
    const events = ['resize', 'focusin', 'focusout', 'input'];
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onKey);
    events.forEach((type) => window.addEventListener(type, schedule));
    schedule();
    return () => {
      clearTimeout(timer);
      clearInterval(interval);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKey);
      events.forEach((type) => window.removeEventListener(type, schedule));
    };
  }, [active]);

  return { hit, forced, open: () => setForced(true) };
}
