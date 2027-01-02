import { motion } from 'framer-motion';
import TextStage, { group, slide } from '../components/TextStage.jsx';
import Logo from '../components/archive/Logo.jsx';
import { siteContent } from '../data/siteContent.js';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference.js';

export default function Experience() {
  const reduced = useReducedMotionPreference();
  const { title, subtitle, items } = siteContent.experience;
  return (
    <section id="experience" className="archive experience" aria-labelledby="experience-title">
      <TextStage as={motion.header} reduced={reduced} stagger={0.1}>
        <motion.h2 id="experience-title" className="display-name" variants={slide}>{title}</motion.h2><motion.p variants={slide}>{subtitle}</motion.p>
      </TextStage>
      <ol>
        {items.map((item, i) => (
          <TextStage as={motion.li} key={`${item.company}-${i}`} reduced={reduced} delay={i % 2 * 0.06}>
            <motion.p className="archive-period" variants={slide}>{item.period}</motion.p>
            <article>
              <Logo item={item} name={item.company} />
              <div>
                <motion.h3 variants={slide}>{item.position}</motion.h3>
                <motion.p variants={slide}><strong>{item.company}</strong>, {item.location}</motion.p>
                <motion.p variants={slide}>{item.description}</motion.p>
                <motion.h4 variants={slide}>{item.contributionTitle?.trim() || 'Kontribusi'}</motion.h4>
                <motion.ul variants={group}>{item.responsibilities.map((r, j) => <motion.li key={j} variants={slide}>{r}</motion.li>)}</motion.ul>
              </div>
            </article>
          </TextStage>
        ))}
      </ol>
    </section>
  );
}
