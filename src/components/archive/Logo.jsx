import { useState } from 'react';

export default function Logo({ item, name }) {
  const [failed, setFailed] = useState('');
  return (
    <span className="archive-logo">
      {item.logo && failed !== item.logo
        ? <img src={item.logo} alt={`Logo ${name}`} onError={() => setFailed(item.logo)} />
        : <span aria-hidden="true">{item.initials}</span>}
    </span>
  );
}
