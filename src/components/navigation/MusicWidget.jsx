import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Music2, Pause, Play, SkipBack, SkipForward, X } from 'lucide-react';
import Media from '../portfolio/Media.jsx';
import { player, useDeck, useNowPlaying } from '../../hooks/nowPlaying.js';
import { useReducedMotionPreference } from '../../hooks/useReducedMotionPreference.js';

const format = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

function Popup({ track, playing, onClose, onLeave }) {
  const deck = useDeck();
  const reduced = useReducedMotionPreference();
  const close = useRef(null);
  useEffect(() => { close.current.focus({ preventScroll: true }); }, []);
  const status = !track ? 'Belum ada lagu dipilih' : deck.failed ? 'Audio gagal dimuat'
    : !deck.ready ? 'File audio belum tersedia' : deck.loading ? 'Memuat audio…' : playing ? 'Sedang diputar' : 'Dijeda';
  const length = deck.duration ? format(deck.duration) : '–:––';

  return (
    <motion.div id="now-popup" className="np" role="dialog" aria-labelledby="np-title"
      initial={reduced ? false : { opacity: 0, y: 14, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={reduced ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, y: 10, scale: 0.97 }} transition={{ duration: 0.18 }}>
      <div className="np-head">
        <p role="status" data-error={deck.failed && Boolean(track)}>{status}</p>
        <button ref={close} type="button" className="np-close" aria-label="Tutup pemutar" onClick={onClose}><X aria-hidden="true" /></button>
      </div>
      <div className="np-song">
        <span className="np-art" data-playing={playing} aria-hidden="true">
          {track ? <Media key={track.cover} path={track.cover} alt="" icon={Music2} /> : <Music2 />}
        </span>
        <div>
          <h2 id="np-title">{track?.title ?? 'Rak masih menunggu'}</h2>
          <p>{track?.artist ?? 'Pilih satu lagu di halaman Music.'}</p>
        </div>
      </div>
      {track && (
        <>
          {deck.failed && <p className="np-error">Cek file audio, lalu pilih lagunya lagi di halaman Music.</p>}
          <input type="range" aria-label="Posisi lagu" aria-valuetext={format(deck.time)} min="0" max={deck.duration} step="0.1"
            value={deck.time} disabled={!deck.ready} onChange={(e) => player.seek(Number(e.target.value))} />
          <div className="np-times"><span>{format(deck.time)}</span><span>{length}</span></div>
          <div className="mu-controls">
            <button type="button" aria-label="Lagu sebelumnya" disabled={!deck.canPrev} onClick={() => player.skip(-1)}><SkipBack aria-hidden="true" /></button>
            <button type="button" className="mu-play" data-playing={playing} aria-label={playing ? 'Jeda' : 'Putar'} disabled={!deck.ready} onClick={player.toggle}>
              <span key={playing ? 'pause' : 'play'} className="mu-icon">{playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}</span>
            </button>
            <button type="button" aria-label="Lagu berikutnya" disabled={!deck.canNext} onClick={() => player.skip(1)}><SkipForward aria-hidden="true" /></button>
          </div>
        </>
      )}
      <a className="np-go" href="#music" onClick={onLeave}>Musik yang Sedang Diputar</a>
    </motion.div>
  );
}

export default function MusicWidget() {
  const { track, playing } = useNowPlaying();
  const [expanded, setExpanded] = useState(true);
  const title = track?.title;
  const [open, setOpen] = useState(false);
  const trigger = useRef(null);
  const dismiss = () => { setOpen(false); trigger.current.focus({ preventScroll: true }); };

  useEffect(() => {
    if (!open) return;
    const outside = (e) => { if (!e.target.closest?.('.np, .now-widget')) setOpen(false); };
    const escape = (e) => { if (e.key === 'Escape') dismiss(); };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('keydown', escape);
    };
  }, [open]);

  // Di layar kecil, label tampil sebentar setiap status berubah lalu menciut jadi ikon.
  useEffect(() => {
    setExpanded(true);
    const timer = setTimeout(() => setExpanded(false), 4000);
    return () => clearTimeout(timer);
  }, [title, playing]);

  const label = track
    ? `${playing ? 'Now playing' : 'Paused'}: ${track.title}, ${track.artist}. Buka pemutar mini`
    : 'Buka pemutar mini, belum ada lagu';
  return (
    <>
    <AnimatePresence>
      {open && <Popup track={track} playing={playing} onClose={dismiss} onLeave={() => setOpen(false)} />}
    </AnimatePresence>
    <button ref={trigger} type="button" className="now-widget" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-haspopup="dialog" aria-controls={open ? 'now-popup' : undefined} data-playing={playing} data-expanded={expanded} aria-label={label}>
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
        ) : <strong>Pemutar musik</strong>}
      </span>
      {playing && <span className="now-bars" aria-hidden="true"><i /><i /><i /></span>}
    </button>
    </>
  );
}
