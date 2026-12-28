import { motion } from 'framer-motion';
import Logo from '../components/archive/Logo.jsx';
import { siteContent } from '../data/siteContent.js';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference.js';

export default function Education() {
  const reduced = useReducedMotionPreference();
  const { title, subtitle, items } = siteContent.education;
  return (
    <section id="education" className="archive education" aria-labelledby="education-title">
      <header><h2 id="education-title" className="display-name">{title}</h2><p>{subtitle}</p></header>
      <ul>
        {items.map((item, i) => (
          <motion.li key={item.institution + item.period} initial={reduced ? false : { opacity: 0, rotate: i % 2 ? 4 : -4, y: 40 }}
            whileInView={{ opacity: 1, rotate: 0, y: 0 }} whileHover={reduced ? undefined : { rotate: i % 2 ? 1.5 : -1.5 }}
            viewport={{ once: true, amount: 0.2 }} transition={{ type: 'spring', stiffness: 160, damping: 18 }}>
            <Logo item={item} name={item.institution} />
            <p className="archive-period">{item.period}</p>
            <h3>{item.institution}</h3>
            <p><strong>{item.major}</strong></p>
            <p>{item.location}</p>
            <p>{item.description}</p>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
