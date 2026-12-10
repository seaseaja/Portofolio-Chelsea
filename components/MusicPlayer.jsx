'use client';
import { useEffect, useRef, useState } from 'react';
import { song } from '../lib/content';

export default function MusicPlayer() {
  const audio = useRef(null);
  const [open, setOpen] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [ready, setReady] = useState(false);
  const unlockedAt = useRef(0);

  useEffect(() => {
    const start = () => setOpen(true);
    if (!document.documentElement.classList.contains('is-loading')) { start(); return undefined; }
    window.addEventListener('intro:done', start, { once: true });
    return () => window.removeEventListener('intro:done', start);
  }, []);

  useEffect(() => {
    if (!open || !audio.current) return;
    const player = audio.current;
    player.currentTime = song.start;
    player.play().catch(() => {
      player.muted = true;
      setMuted(true);
      player.play().catch(() => {});
    });
  }, [open]);

  const [shown, setShown] = useState(true);
  const toggle = () => {
    const player = audio.current;
    if (!player) return;
    if (Date.now() - unlockedAt.current < 600) return;
    if (player.muted) {
      player.muted = false;
      setMuted(false);
      unlockedAt.current = Date.now();
      player.play().catch(() => {});
    } else if (player.paused) player.play().catch(() => {});
    else player.pause();
  };

  const label = muted ? 'Tap anywhere for sound' : playing ? 'Now playing' : open ? 'Press play' : 'Play my song';
  return <aside className={`music ${open && shown ? 'is-open' : ''} ${playing ? 'is-playing' : ''}`} aria-label="Music">
    <div className={`music-panel ${open && shown ? '' : 'is-tucked'}`} aria-hidden={!(open && shown)}>
      <div className="music-embed">
        <audio
          ref={audio}
          src="/about-you.mp3"
          controls
          preload="auto"
          onCanPlay={() => setReady(true)}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onEnded={() => { audio.current.currentTime = song.start; audio.current.play().catch(() => {}); }}
        />
        {!ready && <p className="music-loading">Tuning in…</p>}
      </div>
      <button className="music-close" onClick={() => { audio.current?.pause(); setShown(false); }} aria-label="Close player and pause">✕</button>
    </div>
    <button className="music-button" onClick={() => { if (!shown) { setShown(true); audio.current?.play().catch(() => {}); return; } toggle(); }} aria-expanded={open && shown} data-hot>
      <span className="eq" aria-hidden="true"><i /><i /><i /><i /></span>
      <span className="music-text"><small>{label}</small><b>{song.title} · {song.artist}</b></span>
    </button>
  </aside>;
}
