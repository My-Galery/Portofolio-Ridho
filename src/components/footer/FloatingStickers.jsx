import {
  Braces, Code2, Heart, MousePointer2, PanelsTopLeft, PenTool, Sparkles, Terminal,
} from 'lucide-react';
import { motion } from 'framer-motion';

const stickers = [
  { Icon: Code2, position: 'code', shape: 'square', duration: 4.2, delay: 0 },
  { Icon: PenTool, position: 'pen', shape: 'round', duration: 4.8, delay: 0.5 },
  { Icon: Sparkles, position: 'sparkles', shape: 'plain', duration: 3.9, delay: 0.2 },
  { Icon: Terminal, position: 'terminal', shape: 'square', duration: 4.6, delay: 0.8 },
  { Icon: MousePointer2, position: 'pointer', shape: 'round', duration: 4.1, delay: 0.3 },
  { Icon: PanelsTopLeft, position: 'browser', shape: 'square', duration: 5, delay: 0.6 },
  { Icon: Braces, position: 'braces', shape: 'plain', duration: 4.5, delay: 0.4 },
  { Icon: Heart, position: 'heart', shape: 'round', duration: 4.3, delay: 0.9 },
];

export default function FloatingStickers({ active, reducedMotion }) {
  return (
    <div className="signature-stickers" aria-hidden="true">
      {stickers.map(({ Icon, position, shape, duration, delay }) => (
        <div key={position} className={`sticker-position sticker-${position}`}>
          <motion.div
            className={`sticker-face sticker-${shape}`}
            animate={active && !reducedMotion
              ? { y: [0, -7, 0], rotate: [-3, 3, -3] }
              : { y: 0, rotate: 0 }}
            transition={active && !reducedMotion
              ? { duration, delay, repeat: Infinity, ease: 'easeInOut' }
              : { duration: 0 }}
            whileHover={reducedMotion ? undefined : { scale: 1.12, rotate: 8 }}
          >
            <Icon strokeWidth={2.2} />
          </motion.div>
        </div>
      ))}
    </div>
  );
}
