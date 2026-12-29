import { useState } from 'react';
import { ImageOff } from 'lucide-react';

export function assetUrl(path = '') {
  const clean = path.trim().replace(/\\/g, '/');
  if (!clean || /^(https?:|data:)/.test(clean)) return clean;
  return import.meta.env.BASE_URL + clean.replace(/^(\.?\/)+/, '').replace(/^public\//, '');
}

// Gambar dengan placeholder bila kosong atau gagal dimuat.
export default function Media({ path, alt, className = '', icon: Icon = ImageOff }) {
  const [failed, setFailed] = useState('');
  const src = assetUrl(path);
  return (
    <span className={`pf-media ${className}`}>
      {src && failed !== src
        ? <img src={src} alt={alt} loading="lazy" onError={() => setFailed(src)} />
        : <Icon aria-hidden="true" />}
    </span>
  );
}
