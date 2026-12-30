import { useEffect, useState } from 'react';
import { Music2 } from 'lucide-react';
import Media from '../portfolio/Media.jsx';
import { useNowPlaying } from '../../hooks/nowPlaying.js';

export default function MusicWidget({ tucked }) {
  const { track, playing } = useNowPlaying();
  const [expanded, setExpanded] = useState(true);
  const title = track?.title;

  // Di layar kecil, label tampil sebentar setiap status berubah lalu menciut jadi ikon.
  useEffect(() => {
    setExpanded(true);
    const timer = setTimeout(() => setExpanded(false), 4000);
    return () => clearTimeout(timer);
  }, [title, playing]);

  const label = track
    ? `${playing ? 'Now playing' : 'Paused'}: ${track.title}, ${track.artist}. Buka section Music`
    : 'Explore My Music';
  return (
    <a className="now-widget" href="#music" data-playing={playing} data-expanded={expanded} data-tucked={tucked} aria-label={label}>
      <span className="now-cover" aria-hidden="true">
        {track ? <Media key={track.cover} path={track.cover} alt="" icon={Music2} /> : <Music2 />}
      </span>
      <span className="now-text">
        {track ? (
          <>
            <small>{playing ? 'Now playing' : 'Paused'}</small>
            <strong>{track.title}</strong>
            <span>{track.artist}</span>
          </>
        ) : <strong>Explore My Music</strong>}
      </span>
      {playing && <span className="now-bars" aria-hidden="true"><i /><i /><i /></span>}
    </a>
  );
}
