import { motion } from 'framer-motion';
import Reveal from '../Reveal.jsx';
import { aboutContent } from '../../data/aboutContent.js';
import { ease } from '../../animations/openingVariants.js';
import { useReducedMotionPreference } from '../../hooks/useReducedMotionPreference.js';

export default function AboutContent() {
  const reducedMotion = useReducedMotionPreference();
  const item = {
    hidden: { opacity: 0, y: 18, transition: { duration: 0 } },
    visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease } },
  };

  return (
    <Reveal as={motion.div} className="about-content" reduced={reducedMotion} amount={0.15}
      visible={{ transition: { staggerChildren: 0.09 } }}>
      <motion.p className="about-eyebrow" variants={item}>{aboutContent.label}</motion.p>
      <motion.h2 id="about-heading" className="about-heading display-name" variants={item}>
        {aboutContent.headline}
      </motion.h2>
      <motion.p className="about-description" variants={item}>{aboutContent.description}</motion.p>
      {aboutContent.categories.length > 0 && (
        <motion.div className="about-categories" variants={item}>
          <p>{aboutContent.categoriesLabel}</p>
          <ul>{aboutContent.categories.map((category) => <li key={category}>{category}</li>)}</ul>
        </motion.div>
      )}
    </Reveal>
  );
}
