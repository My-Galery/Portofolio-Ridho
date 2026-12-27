import { useCallback, useRef, useState } from 'react';
import OpeningExperience from './components/opening/OpeningExperience.jsx';
import OpeningBoundary from './components/opening/OpeningBoundary.jsx';
import Hero from './sections/Hero.jsx';
import SignatureFooter from './components/footer/SignatureFooter.jsx';
import { useOpeningSession } from './hooks/useOpeningSession.js';
import { useReducedMotionPreference } from './hooks/useReducedMotionPreference.js';

export default function App() {
  const reducedMotion = useReducedMotionPreference();
  const session = useOpeningSession();
  const [opening, setOpening] = useState(() => !session.seen && !reducedMotion);
  const [morphing, setMorphing] = useState(false);
  const heroWords = useRef([]);
  const heroTitle = useRef(null);
  const startMorph = useCallback(() => setMorphing(true), []);

  const finish = useCallback((focusHero = false) => {
    setOpening(false);
    setMorphing(false);
    if (focusHero) requestAnimationFrame(() => heroTitle.current?.focus({ preventScroll: true }));
  }, []);

  return (
    <>
      <Hero
        wordsRef={heroWords}
        titleRef={heroTitle}
        opening={opening}
        morphing={morphing}
      />
      <SignatureFooter inert={opening} />
      {opening && (
        <OpeningBoundary onError={() => finish()}>
          <OpeningExperience
            heroWords={heroWords}
            reducedMotion={reducedMotion}
            onStart={session.markSeen}
            onMorph={startMorph}
            onFinish={finish}
          />
        </OpeningBoundary>
      )}
    </>
  );
}
