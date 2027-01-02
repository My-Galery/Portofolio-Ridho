import { useEffect, useRef } from 'react';
import { animate, motion, useScroll, useTransform } from 'framer-motion';
import { siteContent } from '../../data/siteContent.js';
import { useReducedMotionPreference } from '../../hooks/useReducedMotionPreference.js';
import PreviewMock from './PreviewMock.jsx';
import '../../styles/transition.css';

const clamp = (v) => Math.max(0, Math.min(1, v));

// Konten About keluar bertahap: Experience saat Education masuk, Education saat transisi masuk.
function useAboutExit() {
  useEffect(() => {
    const root = document.documentElement.style;
    function update() {
      for (const [name, next] of [['--exit-exp', 'education'], ['--exit-edu', 'portfolio-transition']]) {
        const top = document.getElementById(next)?.getBoundingClientRect().top ?? innerHeight;
        root.setProperty(name, clamp((innerHeight * 0.8 - top) / (innerHeight * 0.7)));
      }
    }
    update();
    addEventListener('scroll', update, { passive: true });
    return () => {
      removeEventListener('scroll', update);
      root.removeProperty('--exit-exp');
      root.removeProperty('--exit-edu');
    };
  }, []);
}

// Klik menu Portfolio memutar seluruh urutan dengan tempo terbaca. Input apa pun menghentikannya.
function useGuidedScroll(section) {
  useEffect(() => {
    let playing;
    const stop = () => { playing?.stop(); playing = undefined; };
    function onClick(event) {
      const link = event.target.closest?.('a[href="#portfolio"]');
      if (!link || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey) return;
      const start = section.current.offsetTop;
      const end = document.getElementById('portfolio').offsetTop;
      if (scrollY >= end - 2) return;
      event.preventDefault();
      stop();
      if (location.hash !== '#portfolio') history.pushState(null, '', '#portfolio');
      const from = scrollY;
      const approach = from < start;
      playing = animate(0, 1, {
        duration: approach ? 8 : 8 * clamp((end - from) / (end - start)),
        ease: 'linear',
        onUpdate: (t) => {
          let top = from + (end - from) * t;
          // 10% pertama untuk menuju awal transisi, sisanya untuk memutarnya.
          if (approach) top = t < 0.1 ? from + (start - from) * (t / 0.1) : start + (end - start) * ((t - 0.1) / 0.9);
          scrollTo({ top, behavior: 'instant' });
        },
      });
    }
    const cancel = ['wheel', 'touchstart', 'pointerdown', 'keydown', 'popstate'];
    cancel.forEach((type) => addEventListener(type, stop, { passive: true }));
    document.addEventListener('click', onClick);
    return () => {
      stop();
      cancel.forEach((type) => removeEventListener(type, stop));
      document.removeEventListener('click', onClick);
    };
  }, [section]);
}

// Rentang selalu mencakup 0 sampai 1 agar nilai tidak kembali ke semula.
const useRange = (p, a, b, from, to) => useTransform(p, [0, a, b, 1], [from, from, to, to]);

function Stage() {
  const section = useRef(null);
  const { scrollYProgress: p } = useScroll({ target: section, offset: ['start start', 'end end'] });
  useAboutExit();
  useGuidedScroll(section);

  const background = useRange(p, 0, 0.07, '#5267ff', '#171a1c');
  const line = useRange(p, 0, 0.07, 0, 1);
  const lineFade = useRange(p, 0.1, 0.16, 1, 0);
  const path = useRange(p, 0.04, 0.2, 0, 1);
  const pathFade = useTransform(p, [0, 0.04, 0.06, 0.18, 0.26, 0.6, 0.68, 1], [0, 0, 1, 1, 0.35, 0.35, 0, 0]);
  const scale = useTransform(p, [0, 0.12, 0.24, 0.6, 0.68, 1], [0.25, 0.25, 1, 1, 1.12, 1.12]);
  const browserFade = useTransform(p, [0, 0.12, 0.17, 0.61, 0.68, 1], [0, 0, 1, 1, 0, 0]);
  const browserShow = useTransform(browserFade, (v) => (v > 0.05 ? 'visible' : 'hidden'));
  const wordFade = useRange(p, 0.65, 0.71, 0, 1);
  const left = useRange(p, 0.65, 0.74, '-30vw', '0vw');
  const right = useRange(p, 0.65, 0.74, '30vw', '0vw');
  const grow = useRange(p, 0.74, 0.86, 1, 1.1);
  const wipe = useTransform(p, (v) => `circle(${clamp((v - 0.8) / 0.07) * 150}% at 50% 112%)`);
  const [first, second] = siteContent.portfolio.words;

  return (
    <div ref={section} id="portfolio-transition" className="pt">
      <motion.div className="pt-stage" style={{ backgroundColor: background }}>
        <motion.span aria-hidden="true" className="pt-line" style={{ scaleY: line, opacity: lineFade }} />
        <motion.svg aria-hidden="true" className="pt-route" viewBox="0 0 1000 600" preserveAspectRatio="none" style={{ opacity: pathFade }}>
          <motion.path d="M-40 90H120Q200 90 200 170V440Q200 520 280 520H760Q840 520 840 440V220Q840 140 920 140H1040" style={{ pathLength: path }} />
        </motion.svg>
        <motion.div className="pt-browser" style={{ scale, opacity: browserFade, visibility: browserShow }}>
          <PreviewMock p={p} />
        </motion.div>
        <motion.p aria-hidden="true" className="pt-word display-name" style={{ scale: grow, opacity: wordFade }}>
          <motion.span style={{ x: left }}>{first}</motion.span>
          <motion.span style={{ x: right }}>{second}</motion.span>
        </motion.p>
        <motion.div aria-hidden="true" className="pt-wipe" style={{ clipPath: wipe }} />
      </motion.div>
    </div>
  );
}

export default function ScrollTransition() {
  return useReducedMotionPreference() ? null : <Stage />;
}
