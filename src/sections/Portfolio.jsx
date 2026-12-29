import { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Code2, FileText, Palette } from 'lucide-react';
import Media, { assetUrl } from '../components/portfolio/Media.jsx';
import { portfolioContent as content } from '../data/portfolioContent.js';
import { siteContent } from '../data/siteContent.js';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference.js';
import '../styles/portfolio.css';

const categories = [
  { id: 'projects', label: 'Projects', icon: Code2 },
  { id: 'certificates', label: 'Certificates', icon: Award },
  { id: 'works', label: 'Karya Pilihan', icon: Palette },
  { id: 'cv', label: 'CV', icon: FileText },
];

const detailLabels = {
  projects: ['Detail Proyek', 'Buka proyek'],
  certificates: ['Detail Sertifikat', 'Lihat sertifikat'],
  works: ['Detail Karya', 'Buka karya'],
};

// Teks kosong atau hanya spasi dianggap tidak ada.
const text = (value) => String(value ?? '').trim();

function Cards({ type, items }) {
  if (!items.length) return <p className="pf-empty">Belum ada isi. Tambahkan data di portfolioContent.js.</p>;
  const [summary, linkLabel] = detailLabels[type];
  return (
    <ul className="pf-grid">
      {items.map((item, i) => {
        const meta = (type === 'certificates' ? [item.issuer, item.date] : [item.category, item.year]).map(text).filter(Boolean).join(', ');
        const detail = text(item.detail);
        const link = text(item.link);
        const anchor = link && <a href={assetUrl(link)} target="_blank" rel="noreferrer">{linkLabel}</a>;
        return (
          <li key={i}>
            <Media path={item.thumbnail ?? item.image} alt={text(item.title)} className={type === 'certificates' ? 'pf-contain' : ''} />
            {meta && <small>{meta}</small>}
            {text(item.title) && <h4>{item.title}</h4>}
            {text(item.description) && <p>{item.description}</p>}
            {detail ? <details><summary>{summary}</summary><p>{detail}</p>{anchor}</details> : anchor}
          </li>
        );
      })}
    </ul>
  );
}

function Cv() {
  const { file, title, note } = content.cv;
  if (!file) return <p className="pf-empty">File CV belum tersedia. Isi cv.file di portfolioContent.js.</p>;
  const href = assetUrl(file);
  return (
    <div className="pf-cv">
      <h4>{title}</h4><p>{note}</p>
      <a href={href} target="_blank" rel="noreferrer">Baca CV</a>
      <a href={href} download>Unduh CV</a>
    </div>
  );
}

export default function Portfolio() {
  const reduced = useReducedMotionPreference();
  const [active, setActive] = useState('projects');
  const current = categories.find((c) => c.id === active);
  return (
    <section id="portfolio" className="portfolio" aria-labelledby="portfolio-title">
      <header>
        <h2 id="portfolio-title" className="display-name">{siteContent.portfolio.title}</h2>
        <p>{content.intro}</p>
      </header>
      <div className="pf-layout">
        <div className="pf-tabs" role="group" aria-label="Kategori portfolio">
          {categories.map(({ id, label, icon: Icon }) => (
            <button key={id} type="button" className={`pf-tab pf-${id}`} aria-pressed={active === id} aria-controls="pf-panel" onClick={() => setActive(id)}>
              <Icon aria-hidden="true" />
              <strong>{id === 'cv' ? 'CV' : content[id].length}</strong>
              <span>{id === 'cv' ? 'Curriculum Vitae' : label}</span>
            </button>
          ))}
        </div>
        <motion.div key={active} id="pf-panel" className="pf-panel" initial={reduced ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
          <h3>{current.label}</h3>
          {active === 'cv' ? <Cv /> : <Cards type={active} items={content[active]} />}
        </motion.div>
      </div>
    </section>
  );
}
