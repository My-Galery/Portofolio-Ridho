import { useEffect, useRef, useState } from 'react';
import { ImageOff } from 'lucide-react';
import { assetUrl } from '../portfolio/Media.jsx';
import { paint, remove, wake } from './pendulum.js';

export default function HangingSheet({ index, image, title, meta, reduced, onOpen }) {
  const cell = useRef(null);
  const swing = useRef(null);
  const body = useRef(null);
  const drag = useRef(null);
  const moved = useRef(false);
  const [shown, setShown] = useState(reduced);
  const [failed, setFailed] = useState('');
  const src = assetUrl(image);

  useEffect(() => {
    // Variasi per kertas agar tidak bergerak serempak.
    const rest = [-2.2, 1.6, -0.8, 2.4, -1.5][index % 5];
    const b = { node: swing.current, angle: rest, velocity: 0, rest, lean: 0, target: null,
      gravity: 15 + (index * 7) % 9, damping: 1.1 + (index % 4) * 0.18 };
    body.current = b;
    paint(b);
    if (reduced) { setShown(true); return; }

    let visible = false, entered = false, timer, previous = scrollY;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible || entered) return;
      entered = true;
      setShown(true);
      timer = setTimeout(() => { b.angle = rest + (index % 2 ? -9 : 9); wake(b); }, 600);
    }, { threshold: 0.15 });
    observer.observe(cell.current);
    // Scroll memberi sedikit dorongan pada kertas yang terlihat.
    function onScroll() {
      const delta = Math.max(-60, Math.min(60, scrollY - previous));
      previous = scrollY;
      if (!visible || !delta || b.target !== null) return;
      b.velocity += delta * 0.025 * (index % 2 ? -1 : 1);
      wake(b);
    }
    addEventListener('scroll', onScroll, { passive: true });
    return () => {
      clearTimeout(timer);
      observer.disconnect();
      removeEventListener('scroll', onScroll);
      remove(b);
    };
  }, [index, reduced]);

  // Sudut pointer terhadap titik gantung (searah rotasi CSS).
  function pointerAngle(event) {
    const pivot = cell.current.getBoundingClientRect();
    return -Math.atan2(event.clientX - (pivot.left + pivot.width / 2), Math.max(30, event.clientY - (pivot.top + swing.current.offsetTop))) * 180 / Math.PI;
  }

  function down(event) {
    moved.current = false;
    if (event.button !== 0) return;
    drag.current = { x: event.clientX, y: event.clientY, offset: body.current.angle - pointerAngle(event) };
  }

  function move(event) {
    const b = body.current;
    const start = drag.current;
    if (start) {
      if (!moved.current) {
        if (Math.hypot(event.clientX - start.x, event.clientY - start.y) < 6) return;
        moved.current = true;
        event.currentTarget.setPointerCapture(event.pointerId);
      }
      if (reduced) return; // geseran tetap dicatat agar tidak dianggap klik
      b.target = Math.max(-55, Math.min(55, pointerAngle(event) + start.offset));
      wake(b);
    } else if (event.pointerType === 'mouse' && !reduced) {
      const rect = cell.current.getBoundingClientRect();
      b.lean = -((event.clientX - rect.left) / rect.width - 0.5) * 3;
      b.velocity -= Math.max(-12, Math.min(12, event.movementX)) * 0.35;
      wake(b);
    }
  }

  function release() {
    drag.current = null;
    const b = body.current;
    b.target = null; // kecepatan dipertahankan sebagai momentum
    if (!reduced) wake(b);
  }

  function leave() {
    if (drag.current && moved.current) return;
    drag.current = null;
    body.current.lean = 0;
    if (!reduced) wake(body.current);
  }

  function key(event) {
    if (reduced || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    body.current.velocity += event.key === 'ArrowLeft' ? 40 : -40;
    wake(body.current);
  }

  return (
    <li ref={cell} className="hg-cell" data-shown={shown} style={{ '--string': `${[20, 46, 12, 32][index % 4]}px`, '--delay': `${(index % 4) * 90}ms` }}>
      <div ref={swing} className="hg-swing">
        <div className="hg-drop">
          <span className="hg-string" />
          <svg className="hg-clip" viewBox="0 0 52 34" aria-hidden="true">
            <path className="hg-wire" d="M17 14 26 2l9 12" />
            <path className="hg-jaw" d="M8 13h36l5 17q1 3-2 3H5q-3 0-2-3z" />
            <path className="hg-shine" d="M11 18h30" />
          </svg>
          <button type="button" className="hg-paper" aria-disabled={!onOpen} onPointerDown={down} onPointerMove={move}
            onPointerUp={release} onPointerCancel={release} onPointerLeave={leave} onKeyDown={key}
            onClick={(event) => { if ((!moved.current || event.detail === 0) && onOpen) onOpen(); }}>
            <span className="hg-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
            {src && failed !== src
              ? <img src={src} alt="" draggable="false" onError={() => setFailed(src)} />
              : <span className="hg-blank"><ImageOff aria-hidden="true" /></span>}
            <strong>{title}</strong>
            {meta && <small>{meta}</small>}
          </button>
        </div>
      </div>
    </li>
  );
}
