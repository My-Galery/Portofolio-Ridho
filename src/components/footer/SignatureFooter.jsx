import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowUp, ArrowUpRight, Instagram } from 'lucide-react';
import { ease } from '../../animations/openingVariants.js';
import { socialLinks } from '../../data/socialLinks.js';
import { useReducedMotionPreference } from '../../hooks/useReducedMotionPreference.js';
import FloatingStickers from './FloatingStickers.jsx';
import './signature-footer.css';

const socialIcons = { Instagram };
const letters = ['R', 'I', 'D', 'H', 'O'];

export default function SignatureFooter({ inert = false }) {
  const panelRef = useRef(null);
  const inView = useInView(panelRef, { amount: 0.15, once: true });
  const reducedMotion = useReducedMotionPreference();

  function backToTop() {
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'instant' : 'smooth' });
    document.getElementById('home')?.focus({ preventScroll: true });
  }

  return (
    <footer className="signature-footer" inert={inert ? true : undefined}>
      <div className="signature-panel" ref={panelRef}>
        <div className="signature-panel-header">
          <p className="signature-label"><span>Digital Creative</span><span>Design &amp; Development</span></p>
          <div className="signature-socials" aria-label="Media sosial">
            {socialLinks.map(({ name, url }) => {
              const Icon = socialIcons[name];
              return (
                <a key={name} href={url} target="_blank" rel="noopener noreferrer" className="signature-social">
                  {Icon && <Icon size={18} aria-hidden="true" />}
                  <span>{name}</span><ArrowUpRight size={15} aria-hidden="true" />
                  <span className="sr-only"> (tab baru)</span>
                </a>
              );
            })}
          </div>
        </div>
        <div className="signature-stage">
          <FloatingStickers active={inView} reducedMotion={reducedMotion} />
          <motion.div className="signature-word display-name" role="img" aria-label="RIDHO" initial={reducedMotion ? false : 'hidden'}
            animate={inView || reducedMotion ? 'visible' : 'hidden'}
            variants={{ visible: { transition: { staggerChildren: reducedMotion ? 0 : 0.045 } }, hidden: {} }}>
            {letters.map((letter, index) => (
              <span className="signature-letter-mask" key={index} aria-hidden="true">
                <motion.span variants={{
                  hidden: { y: '105%', rotate: -4 },
                  visible: { y: '0%', rotate: 0, transition: { duration: reducedMotion ? 0 : 0.7, ease } },
                }} className="signature-letter">{letter}</motion.span>
              </span>
            ))}
          </motion.div>
        </div>
      </div>
      <div className="signature-footer-bottom">
        <p>© {new Date().getFullYear()} Ridho <span className="footer-divider">/</span> Personal Portfolio</p>
        <button type="button" className="back-to-top" onClick={backToTop}>
          Back to Top <ArrowUp size={18} aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}
