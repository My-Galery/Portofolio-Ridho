import { motion } from 'framer-motion';
import { ease } from '../../animations/openingVariants.js';

function Star({ className }) {
  return (
    <svg className={className} viewBox="0 0 80 80" aria-hidden="true">
      <path d="M40 2 47 28 68 12 53 33 78 40 53 47 68 68 47 53 40 78 33 53 12 68 27 47 2 40 27 33 12 12 33 28Z" />
    </svg>
  );
}

export function CollageBackground() {
  return (
    <div className="about-collage-background" aria-hidden="true">
      <div className="about-paper" />
      <div className="about-disc" />
      <div className="about-halftone" />
      <svg className="about-orbit" viewBox="0 0 500 550" fill="none">
        <path d="M33 359C-4 246 69 116 203 81c127-33 247 16 263 102 15 82-78 188-203 237-93 36-174 30-206-7" />
      </svg>
    </div>
  );
}

export function CollageForeground({ active, reducedMotion }) {
  return (
    <div className="about-collage-foreground" aria-hidden="true">
      <motion.div className="about-star" animate={{ rotate: active && !reducedMotion ? 14 : 0, scale: active && !reducedMotion ? 1.08 : 1 }}
        transition={{ duration: reducedMotion ? 0 : 0.4, ease }}>
        <Star />
      </motion.div>
      <svg className="about-scribble" viewBox="0 0 110 50" fill="none">
        <path d="M3 34C24 10 42 10 52 23S76 40 105 9M8 44c24-17 40-19 51-13s25 6 43-5" />
      </svg>
    </div>
  );
}
