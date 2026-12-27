import { useRef } from 'react';
import { animate, motion, useMotionValue } from 'framer-motion';
import { Atom, Braces, FileCode2, Layers3, Wind, Zap } from 'lucide-react';
import { ease } from '../../animations/openingVariants.js';

// Generic symbols for technologies used by this project, not brand logos.
const stickers = [
  { Icon: FileCode2, label: 'HTML' },
  { Icon: Layers3, label: 'CSS' },
  { Icon: Braces, label: 'JavaScript' },
  { Icon: Atom, label: 'React' },
  { Icon: Zap, label: 'Vite' },
  { Icon: Wind, label: 'Tailwind CSS' },
];

function Sticker({ Icon, label, index, active, reducedMotion }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const controls = useRef([]);
  const pointerStart = useRef(null);
  const pointerMoved = useRef(false);

  function moveTo(nextX, nextY) {
    controls.current.forEach((control) => control.stop());
    const clamp = (value) => Math.max(-14, Math.min(14, value));
    controls.current = [animate(x, clamp(nextX), { duration: reducedMotion ? 0 : 0.2, ease }),
      animate(y, clamp(nextY), { duration: reducedMotion ? 0 : 0.2, ease })];
  }

  function handleKey(event) {
    const directions = { ArrowLeft: [-4, 0], ArrowRight: [4, 0], ArrowUp: [0, -4], ArrowDown: [0, 4] };
    const direction = directions[event.key];
    if (!direction) return;
    event.preventDefault();
    moveTo(x.get() + direction[0], y.get() + direction[1]);
  }

  return (
    <motion.div className={`signature-sticker-slot signature-sticker-${index}`}
      initial={false} animate={active || reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: reducedMotion ? 0 : 0.55, delay: reducedMotion ? 0 : index * 0.055, ease }}>
      <motion.button type="button" className="signature-sticker" style={{ x, y }}
        drag dragConstraints={{ left: -14, right: 14, top: -14, bottom: 14 }} dragMomentum={false} dragElastic={0}
        onDragStart={() => controls.current.forEach((control) => control.stop())}
        onPointerDown={(event) => {
          pointerStart.current = { x: event.clientX, y: event.clientY };
          pointerMoved.current = false;
        }}
        onPointerMove={(event) => {
          if (pointerStart.current && Math.hypot(event.clientX - pointerStart.current.x, event.clientY - pointerStart.current.y) > 4) {
            pointerMoved.current = true;
          }
        }}
        onPointerUp={() => { pointerStart.current = null; }}
        onPointerCancel={() => { pointerStart.current = null; }}
        whileHover={reducedMotion ? undefined : { scale: 1.1 }}
        whileTap={reducedMotion ? undefined : { scale: 0.96 }}
        onKeyDown={handleKey} onClick={(event) => {
          if (event.detail === 0 || !pointerMoved.current) moveTo(0, 0);
        }}
        aria-label={`${label}. Geser atau gunakan tombol panah. Tekan untuk mengatur ulang posisi.`}>
        <Icon size={27} strokeWidth={2.2} aria-hidden="true" />
        <span>{label}</span>
      </motion.button>
    </motion.div>
  );
}

export default function FloatingStickers({ active, reducedMotion }) {
  return (
    <div className="signature-stickers" aria-label="Teknologi proyek">
      {stickers.map((sticker, index) => (
        <Sticker key={sticker.label} {...sticker} index={index} active={active} reducedMotion={reducedMotion} />
      ))}
    </div>
  );
}
