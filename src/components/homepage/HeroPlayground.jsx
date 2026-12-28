import { useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { PenTool } from 'lucide-react';

export default function HeroPlayground({ surfaceRef, ready, reducedMotion }) {
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const x = useSpring(pointerX, { stiffness: 130, damping: 22 });
  const y = useSpring(pointerY, { stiffness: 130, damping: 22 });
  const reverseX = useTransform(x, (value) => value * -0.75);
  const reverseY = useTransform(y, (value) => value * -0.75);

  useEffect(() => {
    const surface = surfaceRef.current;
    if (!surface || !ready || reducedMotion) return;
    function move(event) {
      if (event.pointerType !== 'mouse') return;
      const rect = surface.getBoundingClientRect();
      pointerX.set(((event.clientX - rect.left) / rect.width - 0.5) * 14);
      pointerY.set(((event.clientY - rect.top) / rect.height - 0.5) * 12);
    }
    function reset() { pointerX.set(0); pointerY.set(0); }
    surface.addEventListener('pointermove', move, { passive: true });
    surface.addEventListener('pointerleave', reset);
    return () => {
      surface.removeEventListener('pointermove', move);
      surface.removeEventListener('pointerleave', reset);
      reset();
    };
  }, [surfaceRef, ready, reducedMotion, pointerX, pointerY]);

  return (
    <div className="hero-playground" aria-hidden="true">
      <svg className="hero-playground-trail" viewBox="0 0 1000 110" preserveAspectRatio="none" fill="none">
        <path d="M92 76C170 8 228 20 309 55S439 100 509 55 635 17 702 47 830 81 908 35" />
      </svg>
      <motion.div className="hero-playground-badge" style={reducedMotion ? undefined : { x, y }}>
        <motion.span drag={!reducedMotion} dragSnapToOrigin whileHover={reducedMotion ? undefined : { scale: 1.14 }} whileDrag={{ scale: 1.2 }}><PenTool size="48%" strokeWidth={1.8} /></motion.span>
      </motion.div>
      <motion.div className="hero-playground-spark" style={reducedMotion ? undefined : { x: reverseX, y: reverseY }}>
        <motion.span drag={!reducedMotion} dragSnapToOrigin whileHover={reducedMotion ? undefined : { scale: 1.14 }} whileDrag={{ scale: 1.2 }}><svg viewBox="0 0 80 80" fill="none">
          <path d="M40 3 47 27 68 12 53 33 77 40 53 47 68 68 47 53 40 77 33 53 12 68 27 47 3 40 27 33 12 12 33 27Z"
            fill="var(--home-coral)" stroke="var(--home-ink)" strokeWidth="2.5" strokeLinejoin="round" />
        </svg></motion.span>
      </motion.div>
    </div>
  );
}
