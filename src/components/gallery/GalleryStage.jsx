import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import HangingSheet from './HangingSheet.jsx';

// Satu rail untuk semua kategori; hanya kertasnya yang berganti.
export default function GalleryStage({ viewKey, items, reduced, onOpen }) {
  const scroller = useRef(null);
  const pan = useRef(null);
  const [view, setView] = useState({ viewKey, items });
  const [bar, setBar] = useState({ size: 1, at: 0, start: true, end: true });
  const leaving = view.viewKey !== viewKey;

  useEffect(() => {
    if (!leaving) return;
    const timer = setTimeout(() => setView({ viewKey, items }), reduced ? 0 : 220);
    return () => clearTimeout(timer);
  }, [viewKey, reduced]);

  function update() {
    const { scrollLeft, scrollWidth, clientWidth } = scroller.current;
    setBar({ size: clientWidth / scrollWidth, at: scrollLeft / scrollWidth, start: scrollLeft < 2, end: scrollLeft > scrollWidth - clientWidth - 2 });
  }

  useEffect(() => {
    scroller.current.scrollLeft = 0;
    update();
    const observer = new ResizeObserver(update);
    observer.observe(scroller.current);
    observer.observe(scroller.current.firstElementChild);
    return () => observer.disconnect();
  }, [view]);

  const move = (direction) => scroller.current.scrollBy({ left: direction * scroller.current.clientWidth * 0.75, behavior: reduced ? 'auto' : 'smooth' });

  // Mouse: seret area kosong. Sentuhan memakai scroll bawaan. Kertas punya gesture sendiri.
  function down(event) {
    if (event.pointerType !== 'mouse' || event.button !== 0 || event.target.closest('.hg-paper')) return;
    pan.current = { x: event.clientX, left: scroller.current.scrollLeft };
    event.currentTarget.setPointerCapture(event.pointerId);
    event.preventDefault();
  }
  function drag(event) {
    if (pan.current) scroller.current.scrollLeft = pan.current.left - (event.clientX - pan.current.x);
  }
  const stop = () => { pan.current = null; };
  const scrollable = bar.size < 0.999;

  return (
    <div className="hg-stage" data-leaving={leaving}>
      <div ref={scroller} className="hg-scroller" data-scrollable={scrollable} onScroll={update}
        onPointerDown={down} onPointerMove={drag} onPointerUp={stop} onPointerCancel={stop}>
        <div className="hg-track">
          <ul className="hg-rail">
            {view.items.map(({ id, ...item }, i) => (
              <HangingSheet key={`${view.viewKey}-${id}`} index={i} image={item.image} title={item.title} meta={item.meta}
                reduced={reduced} onOpen={item.data && (() => onOpen(item.data))} />
            ))}
          </ul>
        </div>
      </div>
      {scrollable && (
        <div className="hg-controls">
          <button type="button" aria-label="Geser ke kiri" disabled={bar.start} onClick={() => move(-1)}><ChevronLeft /></button>
          <span className="hg-progress" aria-hidden="true"><i style={{ width: `${bar.size * 100}%`, left: `${bar.at * 100}%` }} /></span>
          <button type="button" aria-label="Geser ke kanan" disabled={bar.end} onClick={() => move(1)}><ChevronRight /></button>
        </div>
      )}
    </div>
  );
}
