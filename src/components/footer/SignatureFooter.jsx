import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowUp, ArrowUpRight, Instagram } from 'lucide-react';
import { ease } from '../../animations/openingVariants.js';
import { socialLinks } from '../../data/socialLinks.js';
import { useReducedMotionPreference } from '../../hooks/useReducedMotionPreference.js';
import FloatingStickers from './FloatingStickers.jsx';

const socialIcons = { Instagram };

export default function SignatureFooter({ inert = false }) {
  const panelRef = useRef(null);
  const inView = useInView(panelRef, { amount: 0.2 });
  const reducedMotion = useReducedMotionPreference();
  const year = new Date().getFullYear();

  function backToTop() {
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'instant' : 'smooth' });
    document.getElementById('home')?.focus({ preventScroll: true });
  }

  return (
    <footer className="signature-footer" inert={inert ? true : undefined}>
      <div className="signature-panel" ref={panelRef}>
        <div className="signature-panel-header">
          <p className="signature-label">
            <span>Digital Creative</span>
            <span>Design &amp; Development</span>
          </p>
          <div className="signature-socials" aria-label="Media sosial">
            {socialLinks.map(({ name, url }) => {
              const Icon = socialIcons[name];
              return (
                <motion.a key={name} href={url} target="_blank" rel="noopener noreferrer"
                  className="signature-social"
                  whileHover={reducedMotion ? undefined : { scale: 1.04 }}
                  whileTap={reducedMotion ? undefined : { scale: 0.97 }}>
                  {Icon && <Icon size={18} aria-hidden="true" />}
                  {name}
                  <ArrowUpRight size={15} aria-hidden="true" />
                  <span className="sr-only"> (tab baru)</span>
                </motion.a>
              );
            })}
          </div>
        </div>
        <div className="signature-stage">
          <motion.div className="signature-word display-name"
            initial={false}
            animate={reducedMotion || inView
              ? { y: 0, opacity: 1 }
              : { y: 28, opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.7, ease }}>
            RIDHO
          </motion.div>
          <FloatingStickers active={inView && !inert} reducedMotion={reducedMotion} />
        </div>
      </div>
      <div className="signature-footer-bottom">
        <p>© {year} Ridho <span className="footer-divider">/</span> Personal Portfolio</p>
        <button type="button" className="back-to-top" onClick={backToTop}>
          Back to Top <ArrowUp size={18} aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}
