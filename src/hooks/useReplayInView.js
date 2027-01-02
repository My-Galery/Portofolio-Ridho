import { useEffect, useRef, useState } from 'react';

// Masuk: saat bagian elemen yang terlihat mencapai `amount`. Reset: hanya setelah benar-benar keluar layar.
// Jarak 100px (lebih besar dari geseran animasi) mencegah reset/putar berulang di tepi viewport.
export function observeReplay(node, amount, onChange) {
  const enter = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting && entry.intersectionRatio >= amount - 0.01) onChange(true);
  }, { threshold: amount });
  const leave = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) onChange(false);
  }, { rootMargin: '100px 0px' });
  enter.observe(node);
  leave.observe(node);
  return () => { enter.disconnect(); leave.disconnect(); };
}

export function useReplayInView(amount) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => observeReplay(ref.current, amount, setInView), [amount]);
  return [ref, inView];
}
