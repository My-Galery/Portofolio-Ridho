import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import OpeningExperience from './components/opening/OpeningExperience.jsx';
import OpeningBoundary from './components/opening/OpeningBoundary.jsx';
import Hero from './sections/Hero.jsx';
import About from './sections/About.jsx';
import Experience from './sections/Experience.jsx';
import Education from './sections/Education.jsx';
import SiteChrome from './components/navigation/SiteNav.jsx';
import './styles/sections.css';
import ScrollTransition from './components/transition/ScrollTransition.jsx';
import Portfolio from './sections/Portfolio.jsx';
import Music from './sections/Music.jsx';
import Contact from './sections/Contact.jsx';
import SignatureFooter from './components/footer/SignatureFooter.jsx';
import { useScrollRestoration } from './hooks/useScrollRestoration.js';
import { useReducedMotionPreference } from './hooks/useReducedMotionPreference.js';

export default function App({ initialLocation }) {
  const reducedMotion = useReducedMotionPreference();
  const restoreInitial = useScrollRestoration(initialLocation);
  const [opening, setOpening] = useState(() => !reducedMotion);
  const [morphing, setMorphing] = useState(false);
  const [heroDestination, setHeroDestination] = useState(true);
  const heroDestinationRef = useRef(true);
  const heroWords = useRef([]);
  const heroTitle = useRef(null);
  const startMorph = useCallback(() => setMorphing(true), []);

  useLayoutEffect(() => {
    const rect = heroWords.current[0]?.getBoundingClientRect();
    const visible = !rect || (rect.bottom > 0 && rect.top < window.innerHeight);
    heroDestinationRef.current = visible;
    setHeroDestination(visible);
  }, []);

  const finish = useCallback((focusHero = false) => {
    restoreInitial();
    setOpening(false);
    setMorphing(false);
    if (focusHero && heroDestinationRef.current) {
      requestAnimationFrame(() => heroTitle.current?.focus({ preventScroll: true }));
    }
  }, [restoreInitial]);

  useEffect(() => {
    if (!opening) return;
    function handleIntroShortcut(event) {
      if (event.key === 'Escape' && !event.defaultPrevented) {
        event.preventDefault();
        finish(true);
      } else if ([' ', 'PageUp', 'PageDown', 'Home', 'End', 'ArrowUp', 'ArrowDown'].includes(event.key)) {
        event.preventDefault();
      }
    }
    const preventScroll = (event) => event.preventDefault();
    window.addEventListener('keydown', handleIntroShortcut);
    window.addEventListener('wheel', preventScroll, { passive: false });
    window.addEventListener('touchmove', preventScroll, { passive: false });
    return () => {
      window.removeEventListener('keydown', handleIntroShortcut);
      window.removeEventListener('wheel', preventScroll);
      window.removeEventListener('touchmove', preventScroll);
    };
  }, [opening, finish]);

  useEffect(() => {
    if (reducedMotion && opening) finish();
  }, [reducedMotion, opening, finish]);

  return (
    <>
      <div inert={opening}>
        <Hero
          wordsRef={heroWords}
          titleRef={heroTitle}
          opening={opening && heroDestination}
          morphing={morphing && heroDestination}
        />
        <About />
        <Experience />
        <Education />
        <ScrollTransition />
        <Portfolio />
        <Music />
        <Contact />
        <SiteChrome ready={!opening || morphing} />
        <SignatureFooter inert={opening} />
      </div>
      {opening && (
        <span className="sr-only" role="status">Tekan Escape untuk melewati intro.</span>
      )}
      {opening && (
        <OpeningBoundary onError={() => finish()}>
          <OpeningExperience
            heroWords={heroWords}
            reducedMotion={reducedMotion}
            heroDestination={heroDestination}
            onMorph={startMorph}
            onFinish={finish}
          />
        </OpeningBoundary>
      )}
    </>
  );
}
