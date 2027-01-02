import { useEffect, useRef, useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Music2, Pause, Play, Search, SkipBack, SkipForward, Volume2 } from 'lucide-react';
import Media, { assetUrl } from '../components/portfolio/Media.jsx';
import { musicContent } from '../data/musicContent.js';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference.js';
import { bindPlayer, publishDeck, publishNowPlaying } from '../hooks/nowPlaying.js';
import '../styles/music.css';

const format = (s) => (Number.isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}` : '–:––');
const { playlists } = musicContent;

export default function Music() {
  const reduced = useReducedMotionPreference();
  const audio = useRef(null);
  const wantPlay = useRef(false);
  const [now, setNow] = useState({ list: 0, index: 0 });
  const [view, setView] = useState(0);
  const [query, setQuery] = useState('');
  const [playing, setPlaying] = useState(false);
  const [loading, setLoading] = useState(false);
  const [time, setTime] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [lengths, setLengths] = useState({});
  const [failed, setFailed] = useState({});
  const queue = useMemo(() => playlists[now.list]?.tracks ?? [], [now.list]);
  const track = queue[now.index];
  const src = assetUrl(track?.audio);
  const ready = Boolean(src) && !failed[src];
  const length = (item) => item.duration || format(lengths[assetUrl(item.audio)]);

  // wantPlay menyimpan niat pengguna, sehingga klik cepat tidak menghentikan lagu.
  function play() {
    wantPlay.current = true;
    audio.current.play().catch((error) => {
      if (error.name === 'AbortError') return;
      setPlaying(false);
      setLoading(false);
      if (error.name === 'NotSupportedError') setFailed((f) => ({ ...f, [src]: true }));
    });
  }

  function pause() {
    wantPlay.current = false;
    audio.current.pause();
  }

  useEffect(() => {
    setTime(0);
    setPlaying(false);
    setLoading(Boolean(src));
    audio.current.load();
    if (wantPlay.current && src) play();
  }, [now.list, now.index, src]);

  useEffect(() => { audio.current.volume = volume; }, [volume]);

  // Lagu yang gagal saat diminta putar tetap diumumkan agar popup bisa menjelaskannya.
  const broken = Boolean(failed[src]);
  useEffect(() => { publishNowPlaying(track, playing, broken && wantPlay.current); }, [track, playing, broken]);

  const duration = lengths[src] || 0;
  useEffect(() => {
    publishDeck({ track, queue, index: now.index, time, duration, ready, loading, failed: broken, canPrev: queue.length >= 2 || ready, canNext: queue.length >= 2 });
  }, [time, duration, ready, loading, broken, queue, track, now.index]);

  function seek(value) {
    audio.current.currentTime = value;
    setTime(value);
  }
  useEffect(() => { bindPlayer({ toggle: () => (playing ? pause() : play()), skip, seek, select: (i) => select(now.list, i) }); });

  // Muat durasi semua lagu tanpa memutarnya.
  useEffect(() => {
    const probes = playlists.flatMap((list) => list.tracks).filter((item) => item.audio).map((item) => {
      const url = assetUrl(item.audio);
      const probe = new Audio();
      probe.preload = 'metadata';
      probe.onloadedmetadata = () => setLengths((l) => ({ ...l, [url]: probe.duration }));
      probe.src = url;
      return probe;
    });
    return () => probes.forEach((probe) => { probe.onloadedmetadata = null; });
  }, []);

  function select(list, index) {
    const url = assetUrl(playlists[list].tracks[index].audio);
    const retry = failed[url];
    wantPlay.current = true;
    if (retry) setFailed((f) => ({ ...f, [url]: false }));
    if (list !== now.list || index !== now.index) setNow({ list, index });
    else if (url) { if (retry) audio.current.load(); play(); }
  }

  function skip(step) {
    if (step < 0 && audio.current.currentTime > 3) { audio.current.currentTime = 0; return; }
    setNow(({ list, index }) => {
      const total = playlists[list].tracks.length;
      return { list, index: total ? (index + step + total) % total : 0 };
    });
  }

  function ended() {
    const next = queue.findIndex((item, i) => i > now.index && item.audio && !failed[assetUrl(item.audio)]);
    if (next > -1) select(now.list, next);
    else wantPlay.current = false;
  }

  const term = query.trim().toLowerCase();
  const rows = playlists
    .flatMap((list, l) => list.tracks.map((item, i) => ({ item, l, i, name: list.name })))
    .filter((row) => (term ? `${row.item.title} ${row.item.artist} ${row.name}`.toLowerCase().includes(term) : row.l === view));

  const status = !track ? 'Rak ini masih kosong.'
    : failed[src] ? 'Audio gagal diputar. Cek nama file, lalu pilih lagunya lagi.'
    : !src ? 'File audio belum tersedia.'
    : loading ? 'Memuat audio…' : playing ? 'Sedang diputar' : 'Siap diputar';

  // Posisi cover relatif terhadap lagu aktif, maksimal dua di tiap sisi.
  const fan = queue.map((item, i) => ({ item, i, offset: i - now.index })).filter((c) => Math.abs(c.offset) <= 2);

  return (
    <section id="music" className="music" aria-labelledby="music-title">
      <header>
        <h2 id="music-title" className="display-name">{musicContent.title}</h2>
        <p>{musicContent.intro}</p>
      </header>
      <audio ref={audio} src={src || undefined} preload="metadata"
        onPlay={() => setPlaying(true)} onPlaying={() => setLoading(false)} onCanPlay={() => setLoading(false)}
        onWaiting={() => setLoading(true)} onEnded={ended}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => { const d = e.currentTarget.duration; setLoading(false); setLengths((l) => ({ ...l, [src]: d })); }}
        onPause={(e) => { setPlaying(false); if (!e.currentTarget.ended && e.currentTarget.readyState > 1) wantPlay.current = false; }}
        onError={() => { setLoading(false); if (src) setFailed((f) => ({ ...f, [src]: true })); }} />

      <div className="mu-top">
        <div className="mu-stage">
          <motion.span className="mu-disc" aria-hidden="true" animate={playing && !reduced ? { rotate: 360 } : { rotate: 0 }}
            transition={playing && !reduced ? { duration: 6, repeat: Infinity, ease: 'linear' } : { duration: 0.4 }} />
          {fan.length === 0 && <p className="mu-none">Belum ada cover di rak ini.</p>}
          {fan.map(({ item, i, offset }) => (
            <motion.button key={`${now.list}-${i}`} type="button" className="mu-sleeve" onClick={() => select(now.list, i)}
              aria-label={`Putar ${item.title}`} aria-current={offset === 0} initial={false}
              animate={{ x: `${offset * 48}%`, rotate: offset * 7, scale: 1 - Math.abs(offset) * 0.16, zIndex: 5 - Math.abs(offset) }}
              transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 220, damping: 24 }}>
              <Media path={item.cover} alt="" icon={Music2} />
              <span>{item.title}</span>
            </motion.button>
          ))}
        </div>

        <div className="mu-deck">
          <p className="mu-status" role="status">{status}</p>
          <h3>{track?.title ?? 'Belum ada lagu'}</h3>
          <p>{track?.artist}</p>
          <input type="range" aria-label="Posisi lagu" aria-valuetext={format(time)} min="0" max={lengths[src] || 0} step="0.1"
            value={time} disabled={!ready} onChange={(e) => seek(Number(e.target.value))} />
          <div className="mu-times"><span>{format(time)}</span><span>{ready ? format(lengths[src]) : '–:––'}</span></div>
          <div className="mu-controls">
            <button type="button" aria-label="Lagu sebelumnya" disabled={queue.length < 2 && !ready} onClick={() => skip(-1)}><SkipBack aria-hidden="true" /></button>
            <button type="button" className="mu-play" data-playing={playing} aria-label={playing ? 'Jeda' : 'Putar'} disabled={!ready} onClick={() => (playing ? pause() : play())}><span key={playing ? 'pause' : 'play'} className="mu-icon">{playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}</span></button>
            <button type="button" aria-label="Lagu berikutnya" disabled={queue.length < 2} onClick={() => skip(1)}><SkipForward aria-hidden="true" /></button>
          </div>
          <label className="mu-volume"><Volume2 aria-hidden="true" />
            <input type="range" aria-label="Volume" min="0" max="1" step="0.05" value={volume} onChange={(e) => setVolume(Number(e.target.value))} />
          </label>
        </div>
      </div>

      <div className="mu-bottom">
        <div className="mu-crates" role="group" aria-label="Pilih playlist">
          {playlists.map((list, l) => (
            <button key={list.name} type="button" aria-pressed={!term && view === l} onClick={() => { setView(l); setQuery(''); }}>
              <Media path={list.cover} alt="" icon={Music2} />
              <span><strong>{list.name}</strong>{list.description}<small>{list.tracks.length} lagu</small></span>
            </button>
          ))}
        </div>
        <div className="mu-library">
          <label className="mu-search"><Search aria-hidden="true" />
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Cari judul, artis, atau rak" aria-label="Cari lagu" />
          </label>
          {rows.length === 0 && <p className="mu-empty">{term ? 'Tidak ada lagu yang cocok.' : 'Playlist ini masih kosong.'}</p>}
          <ol>
            {rows.map(({ item, l, i, name }) => (
              <li key={`${l}-${i}`}>
                <button type="button" aria-current={l === now.list && i === now.index} onClick={() => select(l, i)}>
                  <span>{i + 1}</span>
                  <span><strong>{item.title}</strong><small>{item.artist}{term && `, ${name}`}</small></span>
                  <span>{length(item)}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
