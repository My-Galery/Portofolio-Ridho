import { useState } from 'react';
import { ImageOff } from 'lucide-react';
import './Logo.css';

// Menerima '/images/logos/a.png', 'images/logos/a.png', atau 'public\\images\\logos\\a.png'.
function toUrl(path = '') {
  const clean = path.trim().replace(/\\/g, '/');
  if (!clean || /^(https?:|data:)/.test(clean)) return clean;
  return import.meta.env.BASE_URL + clean.replace(/^(\.?\/)+/, '').replace(/^public\//, '');
}

export default function Logo({ item, name }) {
  const [failed, setFailed] = useState('');
  const src = toUrl(item.logo);
  const visible = Boolean(src) && failed !== src;

  function handleError() {
    console.warn(`Logo "${name}" gagal dimuat dari: ${src}. Cek nama file, ekstensi, dan huruf besar/kecil.`);
    setFailed(src);
  }

  return (
    <span className="archive-logo" data-logo={visible || undefined}
      style={visible && item.logoBackground ? { backgroundColor: item.logoBackground } : undefined}>
      {visible
        ? <img src={src} alt={`Logo ${name}`} onError={handleError} />
        : <ImageOff role="img" aria-label={`Logo ${name} belum tersedia`} size={28} strokeWidth={1.8} />}
    </span>
  );
}