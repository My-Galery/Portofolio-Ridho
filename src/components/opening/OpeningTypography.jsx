import { AnimatePresence, motion } from 'framer-motion';
import {
  ease, identityWords, reveal, sceneEntrance, sceneRest, sceneExit, identityRest, identityEntrance,
} from '../../animations/openingVariants.js';

function SceneFrame({ children, first = false, identity = false }) {
  return (
    <motion.div className="scene-frame"
      initial={first ? false : identity ? identityEntrance : sceneEntrance}
      animate={identity ? identityRest : sceneRest}
      exit={sceneExit}
    >
      {children}
    </motion.div>
  );
}

function Mask({ children, custom, className = '' }) {
  return (
    <span className={`text-mask ${className}`}>
      <motion.span
        className="mask-content"
        variants={reveal}
        custom={custom}
        initial="hidden"
        animate="visible"
        exit="exit"
      >
        {children}
      </motion.span>
    </span>
  );
}

export default function OpeningTypography({ scene, identityRef }) {
  const portfolio = scene === 'portfolio' || scene === 'portfolioFull';
  const identity = scene === 'identity';

  return (
    <div className="opening-stage" aria-hidden="true">
      <AnimatePresence mode="sync">
        {scene === 'hello' && (
          <SceneFrame key="hello" first>
          <motion.div className="scene-hello"
            initial={{ scale: 0.88, opacity: 0.72 }}
            animate={{ scale: [0.88, 1.035, 1], opacity: [0.72, 1, 1] }}
            transition={{ duration: 0.58, times: [0, 0.72, 1], ease }}
          >Hello!</motion.div>
          </SceneFrame>
        )}
        {scene === 'greeting' && (
          <SceneFrame key="greeting">
          <div className="scene-greeting">
            <Mask>Halo, apa kabar?</Mask>
            <motion.span className="scene-caption" initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12, duration: 0.28, ease }}>
              NICE TO MEET YOU
            </motion.span>
          </div>
          </SceneFrame>
        )}
        {portfolio && (
          <SceneFrame key="portfolio">
          <div className="scene-portfolio">
            <Mask>To My</Mask>
            {scene === 'portfolioFull' && (
              <Mask className="portfolio-word" custom={{ y: '105%', x: '-3%', fromScale: 0.94 }}>Portofolio.</Mask>
            )}
          </div>
          </SceneFrame>
        )}
        {identity && (
          <SceneFrame key="identity" identity>
          <div ref={identityRef} className="scene-identity display-name">
            {identityWords.map(({ text, ...motion }) => (
              <Mask key={text} custom={motion} className="identity-word">{text}</Mask>
            ))}
          </div>
          </SceneFrame>
        )}
      </AnimatePresence>
    </div>
  );
}
