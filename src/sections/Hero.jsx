import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy } from 'lucide-react';
import { ease } from '../animations/openingVariants.js';
import HeroArtwork from '../components/homepage/HeroArtwork.jsx';
import HeroPlayground from '../components/homepage/HeroPlayground.jsx';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference.js';

export default function Hero({ wordsRef, titleRef, opening, morphing }) {
  const visible = !opening || morphing;
  const reducedMotion = useReducedMotionPreference();
  const mainRef = useRef(null);
  const [copyStatus, setCopyStatus] = useState('');
  async function copyName() {
    try {
      await navigator.clipboard.writeText('Ridho Agustian');
      setCopyStatus('copied');
    } catch {
      setCopyStatus('failed');
    }
  }
  return (
    <div className={`hero${!opening ? ' hero-ready' : ''}`} id="home" tabIndex={-1} inert={opening && !morphing ? true : undefined}>
      <motion.header className="hero-header"
        initial={false} animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : -10 }}
        transition={{ duration: morphing ? 0.45 : 0, delay: morphing ? 0.75 : 0, ease }}>
        <a className="hero-brand" href="#home" aria-label="Ridho, home">RIDHO.</a>
        <nav aria-label="Navigasi utama">
          <a className="hero-nav-link" href="#home" aria-current="page">Home</a>
          <a className="hero-nav-link" href="#introduction">Perkenalan</a>
        </nav>
      </motion.header>
      <main className="hero-main" ref={mainRef}>
        <HeroPlayground surfaceRef={mainRef} ready={!opening} reducedMotion={reducedMotion} />
        <div className="hero-composition">
          <div className="hero-heading-wrap">
            <motion.p className="hero-kicker" initial={false}
              animate={{ opacity: visible ? 1 : 0 }}
              transition={{ duration: morphing ? 0.4 : 0, delay: morphing ? 0.95 : 0, ease }}>
              PORTFOLIO
            </motion.p>
            <div className="hero-word-wrap">
              <h1 ref={titleRef} tabIndex={-1} className="hero-title display-name" data-word="RIDHO" aria-label="RIDHO"
                style={{ opacity: opening ? 0 : 1 }}>
                <span ref={(node) => { wordsRef.current[0] = node; }}>RIDHO</span>
              </h1>
              <svg className="hero-word-underline" viewBox="0 0 180 22" aria-hidden="true" fill="none">
                <path d="M3 14c37-11 74-13 113-7 24 3 40 3 61-2M36 19c43-8 80-8 117-4" />
              </svg>
            </div>
            <div className="hero-type-notes" aria-hidden="true">
              <span>DESIGN</span><span>CREATIVE</span>
            </div>
          </div>
          <motion.div className="hero-artwork-wrap" initial={false}
            animate={{ opacity: visible ? 1 : 0, scale: visible ? 1 : 0.94 }}
            transition={{ duration: morphing ? 0.6 : 0, delay: morphing ? 0.85 : 0, ease }}>
            <HeroArtwork ready={!opening} reducedMotion={reducedMotion} />
          </motion.div>
        </div>
        <motion.div className="hero-details" initial={false}
          animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : 12 }}
          transition={{ duration: morphing ? 0.45 : 0, delay: morphing ? 1.15 : 0, ease }}>
          <p>Halo, saya Ridho Agustian. Selamat datang di portofolio saya.</p>
          <motion.button type="button" className="hero-action" onClick={copyName}
            initial={false} animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : 8 }}
            transition={{ duration: morphing ? 0.3 : 0, delay: morphing ? 1.5 : 0, ease }}>
            {copyStatus === 'copied' ? 'Nama disalin' : copyStatus === 'failed' ? 'Gagal menyalin' : 'Salin nama'}
            {copyStatus === 'copied' ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
          </motion.button>
          <span className="sr-only" role="status">
            {copyStatus === 'failed' ? 'Nama tidak dapat disalin. Silakan salin teks nama secara langsung.' : copyStatus === 'copied' ? 'Nama disalin.' : ''}
          </span>
        </motion.div>
      </main>
    </div>
  );
}
