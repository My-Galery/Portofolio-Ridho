import { useState } from 'react';
import { motion } from 'framer-motion';
import { Music2 } from 'lucide-react';
import { musicContent } from '../data/musicContent.js';
import GalleryStage from '../components/gallery/GalleryStage.jsx';
import DetailOverlay from '../components/gallery/DetailOverlay.jsx';
import { assetUrl } from '../components/portfolio/Media.jsx';
import { portfolioContent as content } from '../data/portfolioContent.js';
import { galleryContent as labels } from '../data/galleryContent.js';
import { siteContent } from '../data/siteContent.js';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference.js';
import '../styles/portfolio.css';
import '../styles/gallery.css';

const text = (value) => String(value ?? '').trim();
const join = (...values) => values.map(text).filter(Boolean).join(', ');
const toSheet = (prefix, meta) => (data, i) => ({ id: `${prefix}${i}`, data, title: data.title, image: data.thumbnail ?? data.image, meta: meta(data) });
const certificates = content.certificates.map(toSheet('c', (d) => join(d.issuer, d.date ?? d.year)));
const collections = {
  certificates,
  projects: content.projects.map(toSheet('p', (d) => join(d.category, d.year))),
  works: content.works.map(toSheet('w', (d) => join(d.category, d.year))),
};
const tabs = Object.keys(collections);
const emptyLabels = { certificates: labels.emptyCertificate, projects: labels.emptyProject, works: labels.emptyWork };
const placeholders = (title) => [0, 1, 2].map((i) => ({ id: `empty${i}`, title, meta: 'Placeholder' }));

export default function Portfolio() {
  const reduced = useReducedMotionPreference();
  const [tab, setTab] = useState('certificates');
  const [filter, setFilter] = useState('');
  const [open, setOpen] = useState(null);
  const all = collections[tab];
  const categories = [...new Set(all.map(({ data }) => text(data.category)).filter(Boolean))];
  const shown = filter ? all.filter(({ data }) => text(data.category) === filter) : all;
  const items = all.length ? shown : placeholders(emptyLabels[tab]);
  const cv = content.cv;

  return (
    <section id="portfolio" className="portfolio hg" aria-labelledby="portfolio-title">
      <header>
        <h2 id="portfolio-title" className="display-name">{siteContent.portfolio.title}</h2>
        <p>{content.intro} {labels.hint}</p>
      </header>

      <div className="ix">
        <div className="ix-tabs" role="group" aria-label={siteContent.portfolio.title}>
          {tabs.map((id) => (
            <button type="button" key={id} data-kind={id} aria-pressed={tab === id} onClick={() => { setTab(id); setFilter(''); }}>
              <strong>{String(collections[id].length).padStart(2, '0')}</strong>
              <span>{labels[id]}</span>
              {tab === id && <motion.i layoutId="ix-mark" aria-hidden="true" transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 32 }} />}
            </button>
          ))}
        </div>
        <a className="ix-music" href="#music">
          <span aria-hidden="true"><Music2 /></span>
          <strong>{musicContent.title}</strong>
          <small>Buka Music</small>
        </a>
      </div>

      {/* Tinggi baris ini selalu dipesan agar rail tidak bergeser saat pindah kategori. */}
      <div className="hg-filters" role="group" aria-label={labels[tab]}>
        {categories.length > 1 && ['', ...categories].map((name) => (
          <button type="button" key={name} aria-pressed={filter === name} onClick={() => setFilter(name)}>{name || labels.all}</button>
        ))}
      </div>

      <GalleryStage viewKey={`${tab}:${filter}`} items={items} reduced={reduced} onOpen={setOpen} />

      <div className="hg-cv">
        <strong>{cv.title}</strong>
        {cv.file
          ? <span><a href={assetUrl(cv.file)} target="_blank" rel="noreferrer">Baca CV</a><a href={assetUrl(cv.file)} download>Unduh CV</a></span>
          : <span>File CV belum tersedia.</span>}
      </div>
      {open && <DetailOverlay item={open} onClose={() => setOpen(null)} />}
    </section>
  );
}
