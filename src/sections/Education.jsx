import { motion } from 'framer-motion';
import Reveal from '../components/Reveal.jsx';
import TextStage, { rise } from '../components/TextStage.jsx';
import Logo from '../components/archive/Logo.jsx';
import { siteContent } from '../data/siteContent.js';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference.js';

export default function Education() {
  const reduced = useReducedMotionPreference();
  const { title, subtitle, items } = siteContent.education;
  return (
    <section id="education" className="archive education" aria-labelledby="education-title">
      <TextStage as={motion.header} reduced={reduced} stagger={0.1}>
        <motion.h2 id="education-title" className="display-name" variants={rise}>{title}</motion.h2><motion.p variants={rise}>{subtitle}</motion.p>
      </TextStage>
      <ul>
        {items.map((item, i) => (
          <Reveal as={motion.li} key={`${item.institution}-${i}`} reduced={reduced} amount={0.2}
            hidden={{ opacity: 0, rotate: i % 2 ? 2 : -2, y: 28 }} visible={{ opacity: 1, rotate: 0, y: 0 }} whileHover={reduced ? undefined : { rotate: i % 2 ? 1.5 : -1.5 }}
            transition={{ type: 'spring', stiffness: 170, damping: 24 }}>
            <TextStage as={motion.div} reduced={reduced} stagger={0.08} delay={0.1 + i % 2 * 0.08}>
            <motion.div variants={rise}><Logo item={item} name={item.institution} /></motion.div>
            <motion.p className="archive-period" variants={rise}>{item.period}</motion.p>
            <motion.h3 variants={rise}>{item.institution}</motion.h3>
            <motion.p variants={rise}><strong>{item.major}</strong></motion.p>
            <motion.p variants={rise}>{item.location}</motion.p>
            <motion.p variants={rise}>{item.description}</motion.p>
            </TextStage>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
