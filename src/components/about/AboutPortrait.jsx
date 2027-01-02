import { useState } from 'react';
import { motion } from 'framer-motion';
import Reveal from '../Reveal.jsx';
import { aboutContent, aboutImages } from '../../data/aboutContent.js';
import { ease } from '../../animations/openingVariants.js';
import { useReducedMotionPreference } from '../../hooks/useReducedMotionPreference.js';
import { CollageBackground, CollageForeground } from './AboutCollage.jsx';
import PortraitTransformation from './PortraitTransformation.jsx';

export default function AboutPortrait() {
  const reducedMotion = useReducedMotionPreference();
  const [active, setActive] = useState(false);
  const [failed, setFailed] = useState({});
  const original = !failed.original && aboutImages.original;
  const ironMan = !failed.ironMan && aboutImages.ironMan;
  const illustration = ironMan || (!failed.illustration && aboutImages.illustration);
  const canPreview = Boolean(original && illustration);

  function imageFailed(key) {
    const image = key === 'illustration' && ironMan ? 'ironMan' : key;
    setFailed((previous) => ({ ...previous, [image]: true }));
    setActive(false);
  }

  return (
    <Reveal as={motion.figure} className="about-figure" reduced={reducedMotion} amount={0.15}
      hidden={{ opacity: 0, y: 24 }} visible={{ opacity: 1, y: 0 }}
      transition={{ duration: reducedMotion ? 0 : 0.7, ease }}>
      <div className="about-art">
        <CollageBackground />
        <PortraitTransformation original={original} illustration={illustration} aligned={Boolean(ironMan)} label={aboutContent.portraitAlt}
          active={active} onActiveChange={setActive} reducedMotion={reducedMotion} onError={imageFailed} />
        <CollageForeground active={active && canPreview} reducedMotion={reducedMotion} />
      </div>
      <figcaption className="about-portrait-caption">
        <span>{canPreview ? (active ? (ironMan ? 'Iron Man' : 'Ilustrasi pop-art') : 'Foto asli') : 'Portrait'}</span>
        <span>{canPreview ? 'Arahkan atau tekan untuk berganti' : 'Tambahkan aset portrait'}</span>
      </figcaption>
    </Reveal>
  );
}
