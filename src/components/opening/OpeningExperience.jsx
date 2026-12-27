import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { animate, motion, useMotionValue, useMotionValueEvent, useTransform } from 'framer-motion';
import { inkLevel, morphEase, openingDuration, paperLevel, smooth, timeline } from '../../animations/openingVariants.js';
import OpeningTypography from './OpeningTypography.jsx';
import SkipIntro from './SkipIntro.jsx';

export default function OpeningExperience({ heroWords, reducedMotion, heroDestination, onMorph, onFinish }) {
  const [step, setStep] = useState(0);
  const [flight, setFlight] = useState(null);
  const [lightText, setLightText] = useState(false);
  const lightTextRef = useRef(false);
  const level = useMotionValue(paperLevel);
  const veil = useMotionValue(1);
  const darkOpacity = useTransform(level, (v) => (paperLevel - v) / (paperLevel - inkLevel));
  const visibleLevel = useTransform([level, veil], ([v, alpha]) => paperLevel + (v - paperLevel) * alpha);
  useMotionValueEvent(visibleLevel, 'change', (v) => {
    // Switch the foreground at the luminance boundary, without fading the text.
    const next = v < 118;
    if (next !== lightTextRef.current) {
      lightTextRef.current = next;
      setLightText(next);
    }
  });
  const identityRef = useRef(null);
  const skipRef = useRef(null);
  const scene = timeline[step].scene;
  const morphing = scene === 'morph';
  const dark = timeline[step].tone === 'dark';
  useLayoutEffect(() => {
    const duration = morphing ? 1.45 : dark ? 0.4 : 0.5;
    const colorAnimation = animate(level, dark ? inkLevel : paperLevel, { duration, ease: smooth });
    const veilAnimation = animate(veil, morphing ? 0 : 1, {
      duration: morphing ? (heroDestination ? 1.55 : 0.35) : 0,
      delay: morphing && !heroDestination ? 1.6 : 0,
      ease: smooth,
    });
    return () => { colorAnimation.stop(); veilAnimation.stop(); };
  }, [level, veil, dark, morphing, heroDestination]);

  useLayoutEffect(() => {
    // A throttled tab can jump directly to the name scene.
    if (scene === 'identity' && level.get() > 80) level.set(inkLevel);
  }, [scene, level]);

  useEffect(() => {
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
  }, [onFinish, reducedMotion]);

  useLayoutEffect(() => {
    if (!morphing) return;
    const sources = identityRef.current?.querySelectorAll('.mask-content');
    if (sources?.length === 3 && heroWords.current[0]) {
      const words = Array.from(sources, (source, index) => {
        const from = source.getBoundingClientRect();
        const target = heroWords.current[0].getBoundingClientRect();
        const isHeadline = index === 1;
        const isLastName = index === 2;
        const targetTop = heroDestination ? target.top
          : Math.max(0, Math.min(window.innerHeight - target.height, target.top + window.scrollY));
        const style = getComputedStyle(source);
        return {
          text: ['AHMAD', 'RIDHO', 'AGUSTIAN'][index],
          exit: !isHeadline,
          left: from.left, top: from.top, width: from.width,
          fontSize: style.fontSize, lineHeight: style.lineHeight,
          letterSpacing: style.letterSpacing,
          x: isHeadline ? target.left - from.left : isLastName ? (target.left - from.left) * 0.3 : -from.width * 0.04,
          y: isHeadline ? targetTop - from.top : isLastName ? (targetTop - from.top) * 0.3 : -from.height * 0.4,
          scale: isHeadline ? target.width / Math.max(from.width, 1) : isLastName ? 0.94 : 1,
        };
      });
      setFlight(words);
      onMorph();
    } else {
      // A delayed render may have skipped the identity scene entirely.
      onFinish();
    }
  }, [morphing, heroWords, heroDestination, onMorph, onFinish]);

  useEffect(() => {
    if (!morphing) return;
    const finishOnResize = () => onFinish();
    window.addEventListener('resize', finishOnResize);
    return () => window.removeEventListener('resize', finishOnResize);
  }, [morphing, onFinish]);

  return (
    <div className="opening-layer">
      <motion.div className="opening-background" aria-hidden="true" style={{ opacity: veil }}>
        <motion.div className="opening-background-tone" style={{ opacity: darkOpacity }} />
      </motion.div>
      {!flight && (
        <div className={`opening-content ${scene === 'identity' || lightText ? 'on-dark' : ''}`}>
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
            opacity: word.exit ? 0 : heroDestination ? 1 : [1, 1, 0] }}
          transition={word.exit
            ? { duration: word.text === 'AGUSTIAN' ? 0.65 : 0.45, ease: smooth }
            : {
              duration: 1.75, ease: morphEase,
              ...(!heroDestination && { opacity: { duration: 1.75, times: [0, 0.8, 1], ease: smooth } }),
            }}
        >{word.text}</motion.div>
      ))}
      <SkipIntro onSkip={() => onFinish(true)} buttonRef={skipRef} />
    </div>
  );
}
