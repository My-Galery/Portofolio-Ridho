import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { morphEase, openingDuration, smooth, timeline } from '../../animations/openingVariants.js';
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
      if (elapsed >= openingDuration) {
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
      window.setTimeout(update, openingDuration)];
    document.addEventListener('visibilitychange', update);
    return () => {
      timers.forEach(window.clearTimeout);
      document.removeEventListener('visibilitychange', update);
    };
  }, [onStart, onFinish, reducedMotion]);

  useLayoutEffect(() => {
    if (!morphing) return;
    const sources = identityRef.current?.querySelectorAll('.mask-content');
    if (sources?.length === 3 && heroWords.current[0] && heroWords.current[1]) {
      const words = Array.from(sources, (source, index) => {
        const from = source.getBoundingClientRect();
        const to = index > 0 ? heroWords.current[index - 1].getBoundingClientRect() : null;
        const style = getComputedStyle(source);
        return {
          text: ['AHMAD', 'RIDHO', 'AGUSTIAN'][index],
          exit: index === 0,
          left: from.left, top: from.top, width: from.width,
          fontSize: style.fontSize, lineHeight: style.lineHeight,
          letterSpacing: style.letterSpacing,
          x: to ? to.left - from.left : -from.width * 0.04,
          y: to ? to.top - from.top : -from.height * 0.4,
          scale: to ? to.width / Math.max(from.width, 1) : 1,
        };
      });
      setFlight(words);
      onMorph();
    } else {
      // A delayed render may have skipped the identity scene entirely.
      onFinish();
    }
  }, [morphing, heroWords, onMorph, onFinish]);

  useEffect(() => {
    if (!morphing) return;
    const finishOnResize = () => onFinish();
    window.addEventListener('resize', finishOnResize);
    return () => window.removeEventListener('resize', finishOnResize);
  }, [morphing, onFinish]);

  const dark = timeline[step].tone === 'dark';
  function updateContrast(values) {
    const color = values.backgroundColor;
    if (typeof color !== 'string') return;
    const hex = color.match(/^#([\da-f]{6})$/i);
    const rgb = color.match(/^rgba?\(([^)]+)\)/i);
    const channels = hex
      ? [0, 2, 4].map((offset) => parseInt(hex[1].slice(offset, offset + 2), 16))
      : rgb?.[1].split(',').map(Number);
    const resolved = channels ?? (color.includes('--ink') ? [10, 10, 10] :
      color.includes('--paper') ? [250, 250, 250] : null);
    if (!resolved || resolved.length < 3) return;
    const opacity = (typeof values.opacity === 'number' ? values.opacity : 1) * (resolved[3] ?? 1);
    const visibleChannels = resolved.slice(0, 3).map((channel) => channel * opacity + 250 * (1 - opacity));
    const [r, g, b] = visibleChannels.map((channel) => {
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
        initial={{ backgroundColor: 'var(--paper)', opacity: 1 }}
        animate={{ backgroundColor: dark ? 'var(--ink)' : 'var(--paper)', opacity: morphing ? 0 : 1 }}
        onUpdate={updateContrast}
        transition={{ duration: morphing ? 1.1 : 0.62, ease: smooth }}
      />
      {!flight && (
        <div className={`opening-content ${lightText ? 'on-dark' : ''}`}>
          <OpeningTypography scene={morphing ? 'identity' : scene} identityRef={identityRef} />
        </div>
      )}
      {flight?.map((word) => (
        <motion.div key={word.text} aria-hidden="true" className="flying-word display-name"
          style={{ left: word.left, top: word.top, width: word.width,
            fontSize: word.fontSize, lineHeight: word.lineHeight,
            letterSpacing: word.letterSpacing, transformOrigin: 'top left',
            color: lightText ? 'var(--paper)' : 'var(--ink)' }}
          initial={{ x: 0, y: 0, scale: 1 }}
          animate={{ x: word.x, y: word.y, scale: word.scale,
            opacity: word.exit ? 0 : 1 }}
          transition={word.exit
            ? { duration: 0.45, ease: smooth }
            : {
              duration: 1.35, delay: word.text === 'AGUSTIAN' ? 0.08 : 0, ease: morphEase,
            }}
        >{word.text}</motion.div>
      ))}
      <SkipIntro onSkip={() => onFinish(true)} buttonRef={skipRef} />
    </div>
  );
}
