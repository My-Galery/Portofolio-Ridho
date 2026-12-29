import { useState } from 'react';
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
// Projects dan Karya Pilihan digabung tanpa mengubah datanya.
const works = [
  ...content.projects.map(toSheet('p', (d) => join(d.category, d.year))),
  ...content.works.map(toSheet('w', (d) => join(d.category, d.year))),
];
const categories = [...new Set(works.map(({ data }) => text(data.category)).filter(Boolean))];
const placeholders = (title) => [0, 1, 2].map((i) => ({ id: `empty${i}`, title, meta: 'Placeholder' }));

export default function Portfolio() {
  const reduced = useReducedMotionPreference();
  const [tab, setTab] = useState('certificates');
  const [filter, setFilter] = useState('');
  const [open, setOpen] = useState(null);
  const isWorks = tab === 'works';
  const all = isWorks ? works : certificates;
  const shown = isWorks && filter ? works.filter(({ data }) => text(data.category) === filter) : all;
  const items = all.length ? shown : placeholders(isWorks ? labels.emptyWork : labels.emptyCertificate);
  const cv = content.cv;

  return (
    <section id="portfolio" className="portfolio hg" aria-labelledby="portfolio-title">
      <header>
        <h2 id="portfolio-title" className="display-name">{siteContent.portfolio.title}</h2>
        <p>{content.intro} {labels.hint}</p>
      </header>

      <div className="hg-tabs" data-tab={tab} role="group" aria-label={siteContent.portfolio.title}>
        {['certificates', 'works'].map((id) => (
          <button type="button" key={id} aria-pressed={tab === id} onClick={() => { setTab(id); setFilter(''); }}>{labels[id]}</button>
        ))}
      </div>

      {/* Tinggi baris ini selalu dipesan agar tali tidak bergeser saat pindah kategori. */}
      <div className="hg-filters" role="group" aria-label={labels.works}>
        {isWorks && ['', ...categories].map((name) => (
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
