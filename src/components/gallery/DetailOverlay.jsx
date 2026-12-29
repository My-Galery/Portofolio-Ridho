import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import Media, { assetUrl } from '../portfolio/Media.jsx';

const text = (value) => String(value ?? '').trim();

export default function DetailOverlay({ item, onClose }) {
  const dialog = useRef(null);
  const main = item.thumbnail ?? item.image ?? '';
  const images = [main, ...(item.gallery ?? [])].filter(Boolean);
  const [picture, setPicture] = useState(main);
  // <dialog> menangani Escape, fokus, dan mengembalikan fokus ke kertas.
  useEffect(() => { if (!dialog.current.open) dialog.current.showModal(); }, []);
  const tools = [item.tools].flat().map(text).filter(Boolean).join(', ');
  const facts = [['Kategori', item.category], ['Penyelenggara', item.issuer], ['Tanggal', item.date], ['Tahun', item.year], ['Peran', item.role], ['Tools', tools]]
    .filter(([, value]) => text(value));

  return (
    <dialog ref={dialog} className="hg-dialog" aria-label={item.title || 'Detail'} onClose={onClose}
      onClick={(event) => { if (event.target === dialog.current) dialog.current.close(); }}>
      <div className="hg-sheet">
        <button type="button" className="hg-close" onClick={() => dialog.current.close()} aria-label="Tutup"><X /></button>
        <div>
          <Media key={picture} path={picture} alt={item.title} className="hg-view" />
          {images.length > 1 && (
            <div className="hg-thumbs">
              {images.map((path, i) => (
                <button type="button" key={path} aria-label={`Gambar ${i + 1}`} aria-pressed={picture === path} onClick={() => setPicture(path)}>
                  <Media path={path} alt="" />
                </button>
              ))}
            </div>
          )}
        </div>
        <div>
          <h3 className="display-name">{item.title}</h3>
          <dl>{facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
          {text(item.description) && <p>{item.description}</p>}
          {text(item.detail) && <p>{item.detail}</p>}
          {text(item.link) && <a href={assetUrl(item.link)} target="_blank" rel="noreferrer">Buka tautan</a>}
        </div>
      </div>
    </dialog>
  );
}
