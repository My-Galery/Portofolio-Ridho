import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ease, smooth, timeline } from '../../animations/openingVariants.js';
import OpeningTypography from './OpeningTypography.jsx';
import SkipIntro from './SkipIntro.jsx';

export default function OpeningExperience({ heroWords, reducedMotion, onStart, onMorph, onFinish }) {
  const [step, setStep] = useState(0);
  const [flight, setFlight] = useState(null);
  const [lightText, setLightText] = useState(false);
  const lightTextRef = useRef(false);
  const identityRef = useRef(null);
  const skipRef = useRef(null);
  const scene = timeline[step].scene;
  const morphing = scene === 'morph';

  useEffect(() => {
    onStart();
    if (reducedMotion) {
      onFinish();
      return;
    }
    const start = performance.now();
    const update = () => {
      const elapsed = performance.now() - start;
      if (elapsed >= 6000) {
        onFinish(document.activeElement === skipRef.current);
        return;
      }
      let index = 0;
      for (let i = 1; i < timeline.length; i++) {
        if (elapsed >= timeline[i].at) index = i;
      }
      setStep(index);
    };
    const timers = [...timeline.slice(1).map(({ at }) => window.setTimeout(update, at)),
      window.setTimeout(update, 6000)];
    document.addEventListener('visibilitychange', update);
    return () => {
      timers.forEach(window.clearTimeout);
      document.removeEventListener('visibilitychange', update);
    };
  }, [onStart, onFinish, reducedMotion]);

  useLayoutEffect(() => {
    if (!morphing) return;
    const sources = identityRef.current?.querySelectorAll('.text-mask');
    if (sources?.length === 2 && heroWords.current[0] && heroWords.current[1]) {
      const words = Array.from(sources, (source, index) => {
        const from = source.getBoundingClientRect();
        const to = heroWords.current[index].getBoundingClientRect();
        const style = getComputedStyle(source);
        return {
          text: index === 0 ? 'RIDHO' : 'AGUSTIAN',
          left: from.left, top: from.top, width: from.width,
          fontSize: style.fontSize, lineHeight: style.lineHeight,
          letterSpacing: style.letterSpacing,
          x: to.left - from.left, y: to.top - from.top,
          scale: to.width / Math.max(from.width, 1),
        };
      });
      setFlight(words);
    }
    onMorph();
  }, [morphing, heroWords, onMorph]);

  const dark = timeline[step].tone === 'dark';
  function updateContrast(values) {
    const color = values.backgroundColor;
    if (typeof color !== 'string') return;
    const hex = color.match(/^#([\da-f]{6})$/i);
    const rgb = color.match(/^rgba?\(([^)]+)\)/i);
    const channels = hex
      ? [0, 2, 4].map((offset) => parseInt(hex[1].slice(offset, offset + 2), 16))
      : rgb?.[1].split(',').slice(0, 3).map(Number);
    if (!channels && color.includes('var(')) {
      const next = color.includes('--ink');
      if (next !== lightTextRef.current) {
        lightTextRef.current = next;
        setLightText(next);
      }
      return;
    }
    if (!channels || channels.length < 3) return;
    const [r, g, b] = channels.map((channel) => {
      const value = channel / 255;
      return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
    });
    const next = 0.2126 * r + 0.7152 * g + 0.0722 * b < 0.18;
    if (next !== lightTextRef.current) {
      lightTextRef.current = next;
      setLightText(next);
    }
  }
  return (
    <div className="opening-layer">
      <motion.div className="opening-background" aria-hidden="true"
        animate={{ backgroundColor: dark ? 'var(--ink)' : 'var(--paper)', opacity: morphing ? 0 : 1 }}
        onUpdate={updateContrast}
        transition={{ duration: morphing ? 0.8 : 0.55, ease: smooth }}
      />
      {!morphing && (
        <div className={`opening-content ${lightText ? 'on-dark' : ''}`}>
          <OpeningTypography scene={scene} identityRef={identityRef} />
        </div>
      )}
      {morphing && !flight && (
        <div className="opening-content on-dark">
          <OpeningTypography scene="identityFull" identityRef={identityRef} />
        </div>
      )}
      {flight?.map((word) => (
        <motion.div key={word.text} aria-hidden="true" className="flying-word display-name"
          style={{ left: word.left, top: word.top, width: word.width,
            fontSize: word.fontSize, lineHeight: word.lineHeight,
            letterSpacing: word.letterSpacing, transformOrigin: 'top left' }}
          initial={{ x: 0, y: 0, scale: 1, color: 'var(--paper)' }}
          animate={{ x: word.x, y: word.y, scale: word.scale, color: 'var(--ink)' }}
          transition={{ duration: 0.8, ease }}
        >{word.text}</motion.div>
      ))}
      <SkipIntro onSkip={() => onFinish(true)} buttonRef={skipRef} />
    </div>
  );
}
