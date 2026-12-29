import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import HangingSheet from './HangingSheet.jsx';

// Satu panggung untuk semua kategori. Tali utama menetap; hanya kertasnya yang berganti.
export default function GalleryStage({ viewKey, items, reduced, onOpen }) {
  const list = useRef(null);
  const [view, setView] = useState({ viewKey, items });
  const [rope, setRope] = useState({ width: 0, height: 0, rows: [] });
  const leaving = view.viewKey !== viewKey;

  useEffect(() => {
    if (!leaving) return;
    const timer = setTimeout(() => setView({ viewKey, items }), reduced ? 0 : 220);
    return () => clearTimeout(timer);
  }, [viewKey, reduced]);

  // Tali dihitung dari posisi asli setiap titik gantung, jadi tetap tersambung saat ukuran berubah.
  useLayoutEffect(() => {
    const node = list.current;
    function measure() {
      const width = node.clientWidth;
      const rows = new Map();
      for (const cell of node.children) {
        const x = cell.offsetLeft + cell.offsetWidth / 2;
        const dip = 18 * Math.sin(Math.PI * x / width); // lengkung alami tali utama
        cell.style.setProperty('--dip', `${dip}px`);
        const points = rows.get(cell.offsetTop) ?? [];
        points.push({ x, y: cell.offsetTop + 18 + dip });
        rows.set(cell.offsetTop, points);
      }
      setRope({ width, height: node.clientHeight, rows: [...rows].map(([top, points]) => ({ top, points })) });
    }
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, [view]);

  // Kurva melewati setiap titik gantung, dari tepi kiri sampai tepi kanan.
  function path({ top, points }) {
    const all = [{ x: 0, y: top + 10 }, ...points, { x: rope.width, y: top + 10 }];
    return all.slice(1).reduce((d, p, i) => `${d} Q${(all[i].x + p.x) / 2} ${(all[i].y + p.y) / 2 + 7} ${p.x} ${p.y}`, `M${all[0].x} ${all[0].y}`);
  }

  return (
    <div className="hg-stage" data-leaving={leaving}>
      <svg className="hg-rope" width={rope.width} height={rope.height} aria-hidden="true">
        {rope.rows.map((row) => (
          <g key={row.top}>
            <path d={path(row)} />
            {row.points.map((p) => <circle key={p.x} cx={p.x} cy={p.y} r="4" />)}
          </g>
        ))}
      </svg>
      <ul ref={list} className="hg-rail">
        {view.items.map(({ id, ...item }, i) => (
          <HangingSheet key={`${view.viewKey}-${id}`} index={i} image={item.image} title={item.title} meta={item.meta}
            reduced={reduced} onOpen={item.data && (() => onOpen(item.data))} />
        ))}
      </ul>
    </div>
  );
}
