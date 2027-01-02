import { motion } from 'framer-motion';
import Reveal from '../components/Reveal.jsx';
import Logo from '../components/archive/Logo.jsx';
import { siteContent } from '../data/siteContent.js';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference.js';

export default function Experience() {
  const reduced = useReducedMotionPreference();
  const { title, subtitle, items } = siteContent.experience;
  return (
    <section id="experience" className="archive experience" aria-labelledby="experience-title">
      <header><h2 id="experience-title" className="display-name">{title}</h2><p>{subtitle}</p></header>
      <ol>
        {items.map((item, i) => (
          <Reveal as={motion.li} key={item.company + item.period} reduced={reduced} amount={0.2}
            hidden={{ opacity: 0, y: 32 }} visible={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: i * 0.08 }}>
            <p className="archive-period">{item.period}</p>
            <article>
              <Logo item={item} name={item.company} />
              <div>
                <h3>{item.position}</h3>
                <p><strong>{item.company}</strong>, {item.location}</p>
                <p>{item.description}</p>
                <h4>{item.contributionTitle?.trim() || 'Kontribusi'}</h4>
                <ul>{item.responsibilities.map((r) => <li key={r}>{r}</li>)}</ul>
              </div>
            </article>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
