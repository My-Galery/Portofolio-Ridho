import { Music2, Pause, Play, SkipBack, SkipForward } from 'lucide-react';
import Media from '../portfolio/Media.jsx';
import { musicContent } from '../../data/musicContent.js';
import { player, useDeck, useNowPlaying } from '../../hooks/nowPlaying.js';

const format = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

// Remote untuk pemutar utama: tidak punya audio maupun state lagu sendiri.
export default function CoverPlayer() {
  const { track, queue = [], index = 0, time, duration, ready, failed, loading, canPrev, canNext } = useDeck();
  const { playing } = useNowPlaying();
  const first = Math.max(0, Math.min(index - 1, queue.length - 3));
  const status = !track ? 'Playlist masih kosong' : failed ? 'Audio gagal dimuat' : !ready ? 'File audio belum tersedia'
    : loading ? 'Memuat audio…' : playing ? 'Sedang diputar' : 'Siap diputar';

  return (
    <>
      <div className="cp-now">
        <span className="cp-art" data-playing={playing} aria-hidden="true">
          <span className="cp-disc" />
          <span className="cp-sleeve">{track ? <Media key={track.cover} path={track.cover} alt="" icon={Music2} /> : <Music2 />}</span>
        </span>
        <p>
          <small role="status">{status}</small>
          <strong>{track?.title ?? musicContent.title}</strong>
          <span>{track?.artist}</span>
        </p>
      </div>
      <input type="range" aria-label="Posisi lagu" aria-valuetext={format(time)} min="0" max={duration} step="0.1" value={time}
        disabled={!ready} onChange={(e) => player.seek(Number(e.target.value))} />
      <div className="cp-times"><span>{format(time)}</span><span>{duration ? format(duration) : '–:––'}</span></div>
      <div className="mu-controls">
        <button type="button" aria-label="Lagu sebelumnya" disabled={!canPrev} onClick={() => player.skip(-1)}><SkipBack aria-hidden="true" /></button>
        <button type="button" className="mu-play" data-playing={playing} aria-label={playing ? 'Jeda' : 'Putar'} disabled={!ready} onClick={player.toggle}>
          <span key={playing ? 'pause' : 'play'} className="mu-icon">{playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}</span>
        </button>
        <button type="button" aria-label="Lagu berikutnya" disabled={!canNext} onClick={() => player.skip(1)}><SkipForward aria-hidden="true" /></button>
      </div>
      <ol>
        {queue.slice(first, first + 3).map((item, i) => (
          <li key={first + i}>
            <button type="button" aria-current={first + i === index || undefined} onClick={() => player.select(first + i)}>
              <i>{String(first + i + 1).padStart(2, '0')}</i><span>{item.title}</span>
            </button>
          </li>
        ))}
      </ol>
      <a href="#music">{musicContent.title} lengkap →</a>
    </>
  );
}
