import { motion } from 'framer-motion';
import { siteContent } from '../data/siteContent.js';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference.js';

// Halaman tujuan sementara. Isi lengkap dibuat pada tahap berikutnya.
export default function Portfolio() {
  const reduced = useReducedMotionPreference();
  const { title, note, slots } = siteContent.portfolio;
  return (
    <section id="portfolio" className="portfolio" aria-labelledby="portfolio-title">
      <h2 id="portfolio-title" className="display-name">{title}</h2>
      <p>{note}</p>
      <ul>
        {slots.map((slot, i) => (
          <motion.li key={slot} initial={reduced ? false : { opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.45, delay: i * 0.1 }}>{slot}</motion.li>
        ))}
      </ul>
    </section>
  );
}
