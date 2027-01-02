import { observeReplay } from '../hooks/useReplayInView.js';
import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Check, Copy } from 'lucide-react';
import { ease } from '../animations/openingVariants.js';
import { siteContent } from '../data/siteContent.js';
import HeroArtwork from '../components/homepage/HeroArtwork.jsx';
import HeroPlayground from '../components/homepage/HeroPlayground.jsx';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference.js';

export default function Hero({ wordsRef, titleRef, opening, morphing }) {
  const visible = !opening || morphing;
  // Pemicu replay milik Hero sendiri, terpisah dari Opening: baru berlaku setelah Opening selesai.
  const heroRef = useRef(null);
  const [away, setAway] = useState(false);
  useEffect(() => observeReplay(heroRef.current, 0.15, (inView) => setAway(!inView)), []);
  const reducedMotion = useReducedMotionPreference();
  const replayHidden = away && !opening && !reducedMotion;
  const hasLeft = useRef(false);
  if (replayHidden) hasLeft.current = true;
  const shown = visible && !replayHidden;
  // Selama serah terima, timing Opening dipakai apa adanya. Saat replay, jeda dihitung dari elemen pertama (0,85 s).
  function timing(duration, delay) {
    if (morphing) return { duration, delay, ease };
    if (replayHidden || !hasLeft.current) return { duration: 0, delay: 0, ease };
    return { duration, delay: delay - 0.85, ease };
  }
  function wordTiming(i) {
    if (replayHidden) return { duration: 0 };
    const replay = hasLeft.current && !morphing;
    return { duration: reducedMotion ? 0 : 0.35, delay: (morphing || replay) && !reducedMotion ? (replay ? 0.3 : 1.15) + i * 0.04 : 0 };
  }
  const mainRef = useRef(null);
  const [copyStatus, setCopyStatus] = useState('');
  const { home } = siteContent;
  const { scrollY } = useScroll();
  const scrollTilt = useTransform(scrollY, [0, 700], [0, 28]);
  async function copyName() {
    try {
      await navigator.clipboard.writeText(home.fullName);
      setCopyStatus('copied');
    } catch {
      setCopyStatus('failed');
    }
  }
  return (
    <div className={`hero${!opening ? ' hero-ready' : ''}`} id="home" ref={heroRef} data-away={replayHidden || undefined} tabIndex={-1} inert={opening && !morphing ? true : undefined}>
      <main className="hero-main" ref={mainRef}>
        <HeroPlayground surfaceRef={mainRef} ready={!opening} reducedMotion={reducedMotion} />
        <div className="hero-composition">
          <div className="hero-heading-wrap">
            <motion.p className="hero-kicker" initial={false}
              animate={{ opacity: shown ? 1 : 0 }}
              transition={timing(0.4, 0.95)}>
              {home.role}
            </motion.p>
            <div className="hero-word-wrap">
              <h1 ref={titleRef} tabIndex={-1} className="hero-title display-name" data-word={home.name} aria-label={home.name}
                style={{ opacity: opening ? 0 : 1 }}>
                <span ref={(node) => { wordsRef.current[0] = node; }}>{home.name}</span>
              </h1>
              <svg className="hero-word-underline" viewBox="0 0 180 22" aria-hidden="true" fill="none">
                <path d="M3 14c37-11 74-13 113-7 24 3 40 3 61-2M36 19c43-8 80-8 117-4" />
              </svg>
            </div>
            <div className="hero-type-notes" aria-hidden="true">
              {home.badges.map((badge, i) => (
                <motion.span key={badge} whileHover={reducedMotion ? undefined : { scale: 1.15, y: i % 2 ? 4 : -4 }}
                  whileTap={reducedMotion ? undefined : { scale: 0.92 }} transition={{ type: 'spring', stiffness: 400, damping: 12 }}>{badge}</motion.span>
              ))}
            </div>
          </div>
          <motion.div className="hero-artwork-wrap" initial={false}
            animate={{ opacity: shown ? 1 : 0, scale: shown ? 1 : 0.94 }}
            transition={timing(0.6, 0.85)}>
            <motion.div style={{ rotate: reducedMotion ? 0 : scrollTilt }}>
              <HeroArtwork ready={!opening} reducedMotion={reducedMotion} />
            </motion.div>
          </motion.div>
        </div>
        <motion.div className="hero-details" initial={false}
          animate={{ opacity: shown ? 1 : 0, y: shown ? 0 : 12 }}
          transition={timing(0.45, 1.15)}>
          <p>
            {`${home.greeting} ${home.description}`.split(' ').map((word, i) => (
              <motion.span key={i} style={{ display: 'inline-block', marginRight: '0.28em' }} initial={false}
                animate={{ opacity: shown ? 1 : 0, y: shown ? 0 : 10 }}
                transition={wordTiming(i)}>{word}{' '}</motion.span>
            ))}
          </p>
          <div className="hero-actions">
          <motion.button type="button" className="hero-action" onClick={copyName}
            initial={false} animate={{ opacity: shown ? 1 : 0, y: shown ? 0 : 8 }}
            transition={timing(0.3, 1.5)}>
            {copyStatus === 'copied' ? home.cta.copied : copyStatus === 'failed' ? home.cta.failed : home.cta.primary}
            {copyStatus === 'copied' ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
          </motion.button>
          <a className="hero-secondary" href="#experience">{home.cta.secondary}</a>
          </div>
          <span className="sr-only" role="status">
            {copyStatus === 'failed' ? 'Nama tidak dapat disalin. Silakan salin teks nama secara langsung.' : copyStatus === 'copied' ? 'Nama disalin.' : ''}
          </span>
        </motion.div>
      </main>
    </div>
  );
}
