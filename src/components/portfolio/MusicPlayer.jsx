import { useEffect, useRef, useState } from 'react';
import { Music2, Pause, Play, SkipBack, SkipForward, Volume2 } from 'lucide-react';
import Media, { assetUrl } from './Media.jsx';

const format = (s) => (Number.isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}` : '–:––');

export default function MusicPlayer({ heading, tracks = [] }) {
  const audio = useRef(null);
  const wantPlay = useRef(false);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [lengths, setLengths] = useState({});
  const [volume, setVolume] = useState(0.8);
  const [failed, setFailed] = useState({});
  const track = tracks[index];
  const src = assetUrl(track?.audio);
  const ready = Boolean(src) && !failed[index];

  // wantPlay menyimpan niat pengguna, sehingga klik cepat tidak menghentikan lagu.
  function play() {
    wantPlay.current = true;
    audio.current.play().catch((error) => {
      if (error.name === 'AbortError') return; // tergantikan oleh lagu lain
      setPlaying(false);
      if (error.name === 'NotSupportedError') setFailed((f) => ({ ...f, [index]: true }));
    });
  }

  function pause() {
    wantPlay.current = false;
    audio.current.pause();
  }

  // Muat durasi semua lagu untuk daftar, tanpa memutarnya.
  useEffect(() => {
    const probes = tracks.map((item, i) => {
      if (!item.audio) return null;
      const probe = new Audio();
      probe.preload = 'metadata';
      probe.onloadedmetadata = () => setLengths((l) => ({ ...l, [i]: probe.duration }));
      probe.src = assetUrl(item.audio);
      return probe;
    });
    return () => probes.forEach((probe) => { if (probe) probe.onloadedmetadata = null; });
  }, [tracks]);

  useEffect(() => {
    setTime(0);
    setPlaying(false);
    audio.current.load();
    if (wantPlay.current && src) play();
  }, [index, src]);

  useEffect(() => { audio.current.volume = volume; }, [volume]);

  function select(next) {
    const target = (next + tracks.length) % tracks.length;
    wantPlay.current = true;
    // Memilih ulang lagu yang gagal akan mencoba memuatnya lagi.
    const retry = failed[target];
    if (retry) setFailed((f) => ({ ...f, [target]: false }));
    if (target !== index) setIndex(target);
    else if (src) { if (retry) audio.current.load(); play(); }
  }

  function skip(step) {
    if (step < 0 && audio.current.currentTime > 3) { audio.current.currentTime = 0; return; }
    setIndex((index + step + tracks.length) % tracks.length);
  }

  function ended() {
    // Lanjut ke lagu berikutnya yang tersedia; berhenti setelah yang terakhir.
    const next = tracks.findIndex((item, i) => i > index && item.audio && !failed[i]);
    if (next > -1) select(next);
    else wantPlay.current = false;
  }

  return (
    <section className="pf-player" aria-label={heading}>
      <audio ref={audio} src={src || undefined} preload="metadata"
        onPlay={() => setPlaying(true)} onPause={(e) => {
          setPlaying(false);
          // Jeda dari luar (tombol media, headset) juga dihormati.
          if (!e.currentTarget.ended && e.currentTarget.readyState > 1) wantPlay.current = false;
        }} onEnded={ended}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => { const d = e.currentTarget.duration; setLengths((l) => ({ ...l, [index]: d })); }}
        onError={() => { if (src) setFailed((f) => ({ ...f, [index]: true })); }} />
      <h3>{heading}</h3>
      <div className="pf-now">
        <Media path={track?.cover} alt={track ? `Cover ${track.title}` : ''} className="pf-cover" icon={Music2} />
        <p><strong>{track?.title ?? 'Belum ada lagu'}</strong>{track?.artist}</p>
      </div>
      {!ready && (
        <p className="pf-status" role="status">
          {!track ? 'Playlist masih kosong.' : failed[index] ? 'Audio gagal dimuat. Periksa nama file dan path, lalu pilih lagu ini lagi.' : 'File audio belum tersedia.'}
        </p>
      )}
      <input type="range" aria-label="Posisi lagu" min="0" max={lengths[index] || 0} step="0.1" value={time} disabled={!ready}
        aria-valuetext={format(time)}
        onChange={(e) => { const v = Number(e.target.value); audio.current.currentTime = v; setTime(v); }} />
      <div className="pf-times"><span>{format(time)}</span><span>{ready ? format(lengths[index]) : '–:––'}</span></div>
      <div className="pf-controls">
        <button type="button" onClick={() => skip(-1)} disabled={tracks.length < 2 && !ready} aria-label="Lagu sebelumnya"><SkipBack /></button>
        <button type="button" className="pf-play" disabled={!ready} aria-label={playing ? 'Jeda' : 'Putar'}
          onClick={() => (playing ? pause() : play())}>{playing ? <Pause /> : <Play />}</button>
        <button type="button" onClick={() => skip(1)} disabled={tracks.length < 2} aria-label="Lagu berikutnya"><SkipForward /></button>
      </div>
      <label className="pf-volume"><Volume2 aria-hidden="true" />
        <input type="range" aria-label="Volume" min="0" max="1" step="0.05" value={volume} onChange={(e) => setVolume(Number(e.target.value))} />
      </label>
      <ol>
        {tracks.map((item, i) => (
          <li key={i}>
            <button type="button" onClick={() => select(i)} aria-current={i === index}>
              <span>{i + 1}</span>
              <span><strong>{item.title}</strong><small>{item.artist}</small></span>
              <span>{item.duration || (lengths[i] ? format(lengths[i]) : '–:––')}</span>
            </button>
          </li>
        ))}
      </ol>
    </section>
  );
}
