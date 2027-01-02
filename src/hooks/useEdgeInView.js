import { useEffect, useRef, useState } from 'react';

// Untuk animasi keluar yang terlihat: reset saat elemen tinggal di pita tepi layar, bukan setelah hilang.
// Garis masuk lebih ke dalam daripada garis keluar, sehingga tidak berkedip di batas.
export function useEdgeInView() {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const enter = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { rootMargin: '-18% 0px -14% 0px' });
    const leave = new IntersectionObserver(([e]) => { if (!e.isIntersecting) setInView(false); }, { rootMargin: '-11% 0px -8% 0px' });
    enter.observe(ref.current);
    leave.observe(ref.current);
    return () => { enter.disconnect(); leave.disconnect(); };
  }, []);
  return [ref, inView];
}
