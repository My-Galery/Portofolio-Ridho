import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy } from 'lucide-react';
import { ease } from '../animations/openingVariants.js';

export default function Hero({ wordsRef, titleRef, opening, morphing }) {
  const visible = !opening || morphing;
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
    <div className="hero" id="home" tabIndex={-1} inert={opening && !morphing ? true : undefined}>
      <motion.header className="hero-header"
        initial={false} animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : -10 }}
        transition={{ duration: morphing ? 0.5 : 0, delay: morphing ? 0.35 : 0, ease }}>
        <a className="hero-brand" href="#home" aria-label="Ridho, home">RIDHO.</a>
        <nav aria-label="Navigasi utama">
          <a className="hero-nav-link" href="#home" aria-current="page">Home</a>
        </nav>
      </motion.header>
      <main className="hero-main">
        <div className="hero-heading-wrap">
          <motion.p className="hero-kicker" initial={false}
            animate={{ opacity: visible ? 1 : 0 }}
            transition={{ duration: morphing ? 0.45 : 0, delay: morphing ? 0.6 : 0, ease }}>
            PORTFOLIO
          </motion.p>
          <h1 ref={titleRef} tabIndex={-1} className="hero-title display-name"
            style={{ opacity: opening ? 0 : 1 }}>
            <span ref={(node) => { wordsRef.current[0] = node; }}>RIDHO</span>
            <span ref={(node) => { wordsRef.current[1] = node; }}>AGUSTIAN</span>
          </h1>
        </div>
        <motion.div className="hero-details" id="introduction" initial={false}
          animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : 12 }}
          transition={{ duration: morphing ? 0.48 : 0, delay: morphing ? 0.75 : 0, ease }}>
          <p>Halo, saya Ridho Agustian. Selamat datang di portofolio saya.</p>
          <motion.button type="button" className="hero-action" onClick={copyName}
            initial={false} animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : 8 }}
            transition={{ duration: morphing ? 0.45 : 0, delay: morphing ? 1.1 : 0, ease }}>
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
