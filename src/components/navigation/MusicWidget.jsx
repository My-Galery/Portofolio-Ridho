import { Music2 } from 'lucide-react';
import Media from '../portfolio/Media.jsx';
import { useNowPlaying } from '../../hooks/nowPlaying.js';

export default function MusicWidget() {
  const { track, playing } = useNowPlaying();
  return (
    <a className="now-widget" href="#music" data-playing={playing}>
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
