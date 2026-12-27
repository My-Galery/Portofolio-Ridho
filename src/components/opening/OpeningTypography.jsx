import { AnimatePresence, motion } from 'framer-motion';
import { ease, reveal } from '../../animations/openingVariants.js';

function Mask({ children, delay = 0, className = '' }) {
  return (
    <span className={`text-mask ${className}`}>
      <motion.span
        className="mask-content"
        variants={reveal}
        initial="hidden"
        animate="visible"
        exit="exit"
        transition={{ delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export default function OpeningTypography({ scene, identityRef }) {
  const portfolio = scene === 'portfolio' || scene === 'portfolioFull';
  const identity = scene === 'identity' || scene === 'identityFull';

  return (
    <div className="opening-stage" aria-hidden="true">
      <AnimatePresence mode="wait">
        {scene === 'hello' && (
          <motion.div key="hello" className="scene-hello"
            initial={{ scale: 0.72, opacity: 0 }}
            animate={{ scale: [0.72, 1.045, 1], opacity: 1 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.55, ease }}
          >Hello!</motion.div>
        )}
        {scene === 'greeting' && (
          <motion.div key="greeting" className="scene-greeting" exit={{ opacity: 0 }}>
            <Mask>Halo, apa kabar?</Mask>
            <motion.span className="scene-caption" initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.18, duration: 0.3 }}>
              NICE TO MEET YOU
            </motion.span>
          </motion.div>
        )}
        {portfolio && (
          <motion.div key="portfolio" className="scene-portfolio" exit={{ opacity: 0 }}>
            <Mask>To My</Mask>
            {scene === 'portfolioFull' && <Mask className="portfolio-word">Portfolio.</Mask>}
          </motion.div>
        )}
        {identity && (
          <motion.div key="identity" ref={identityRef} className="scene-identity display-name">
            <Mask>RIDHO</Mask>
            {scene === 'identityFull' && <Mask className="identity-second">AGUSTIAN</Mask>}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
