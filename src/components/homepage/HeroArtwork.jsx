import { motion, useMotionValue, useSpring } from 'framer-motion';

import { siteContent } from '../../data/siteContent.js';

export default function HeroArtwork({ ready, reducedMotion }) {
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const x = useSpring(pointerX, { stiffness: 170, damping: 22 });
  const y = useSpring(pointerY, { stiffness: 170, damping: 22 });

  function moveArtwork(event) {
    if (!ready || reducedMotion || event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set(((event.clientX - rect.left) / rect.width - 0.5) * 12);
    pointerY.set(((event.clientY - rect.top) / rect.height - 0.5) * 12);
  }

  function resetArtwork() {
    pointerX.set(0);
    pointerY.set(0);
  }

  return (
    <div className="hero-artwork-scene" aria-hidden="true" onPointerMove={moveArtwork}
      onPointerLeave={resetArtwork}>
      <motion.svg className="hero-artwork" viewBox="0 0 360 340" fill="none"
        style={reducedMotion ? undefined : { x, y }}>
        <g className="hero-artwork-orbit" stroke="currentColor" strokeWidth="2">
          <ellipse cx="180" cy="169" rx="166" ry="62" transform="rotate(-34 180 169)" />
          <ellipse cx="180" cy="169" rx="162" ry="63" transform="rotate(40 180 169)" />
        </g>
        <path d="M91 111 191 66 268 116 281 207 209 271 115 252 75 180Z"
          fill="var(--home-ink)" stroke="var(--home-ink)" strokeWidth="3" strokeLinejoin="round" />
        <path d="M82 101 182 56 259 106 272 197 200 261 106 242 66 170Z"
          fill="var(--home-blue)" stroke="var(--home-ink)" strokeWidth="3" strokeLinejoin="round" />
        <g className="hero-artwork-star">
          <path d="M170 85 188 137 232 108 209 151 254 165 208 179 233 220 188 197 170 238 156 195 113 218 136 178 91 165 137 151 113 110 157 138Z"
            fill="var(--home-lime)" stroke="var(--home-ink)" strokeWidth="3" strokeLinejoin="round" />
          <circle cx="170" cy="165" r="13" fill="var(--home-ink)" />
        </g>
        <circle cx="45" cy="223" r="10" fill="var(--home-coral)" stroke="var(--home-ink)" strokeWidth="2.5" />
        <path d="m292 73 7 0m-3.5-3.5v7" stroke="var(--home-ink)" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="309" cy="249" r="5" fill="var(--home-coral)" stroke="var(--home-ink)" strokeWidth="2" />
      </motion.svg>
      <span className="hero-artwork-caption">{siteContent.home.decorativeText}</span>
    </div>
  );
}
