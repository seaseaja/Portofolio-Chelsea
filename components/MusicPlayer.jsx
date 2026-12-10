'use client';
import { useEffect, useRef, useState } from 'react';
import { song } from '../lib/content';

export default function MusicPlayer() {
  const audio = useRef(null);
  const [open, setOpen] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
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
  return <aside className={`music ${playing ? 'is-playing' : ''}`} aria-label="Music">
    <audio
      ref={audio}
      src="/about-you.mp3"
      preload="auto"
      onPlay={() => setPlaying(true)}
      onPause={() => setPlaying(false)}
      onEnded={() => { audio.current.currentTime = song.start; audio.current.play().catch(() => {}); }}
    />
    <button className="music-button" onClick={toggle} aria-label={label} data-hot>
      <span className="eq" aria-hidden="true"><i /><i /><i /><i /></span>
      <span className="music-text"><small>{label}</small><b>{song.title} · {song.artist}</b></span>
    </button>
  </aside>;
}
