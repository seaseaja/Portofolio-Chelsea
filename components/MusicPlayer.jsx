'use client';
import { useEffect, useRef, useState } from 'react';
import { song } from '../lib/content';

// Plays the song through SoundCloud's official widget for The 1975's own upload
// (no audio file is hosted here). The widget loads only after the visitor presses play.
export default function MusicPlayer() {
  const host = useRef(null);
  const widget = useRef(null);
  const [open, setOpen] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!open || widget.current) return;
    const create = () => {
      const iframe = document.createElement('iframe');
      const params = new URLSearchParams({
        url: song.soundcloudTrack, auto_play: 'true', visual: 'false', hide_related: 'true',
        show_comments: 'false', show_reposts: 'false', show_teaser: 'false', color: '#ffc56e',
      });
      iframe.src = `https://w.soundcloud.com/player/?${params}`;
      iframe.title = `${song.title} by ${song.artist} on SoundCloud`;
      iframe.allow = 'autoplay';
      iframe.width = '100%';
      iframe.height = '166';
      iframe.style.border = '0';
      host.current.appendChild(iframe);
      const w = window.SC.Widget(iframe);
      widget.current = w;
      let jumped = false;
      const { READY, PLAY, PAUSE, FINISH } = window.SC.Widget.Events;
      w.bind(READY, () => { setReady(true); w.play(); });
      w.bind(PLAY, () => {
        setPlaying(true);
        // jump to the "I miss you on a train" part (only works where the full track is allowed)
        if (!jumped) { jumped = true; w.seekTo(song.startMs); }
      });
      w.bind(PAUSE, () => setPlaying(false));
      w.bind(FINISH, () => { setPlaying(false); jumped = false; });
    };
    if (window.SC?.Widget) { create(); return; }
    const script = document.createElement('script');
    script.src = 'https://w.soundcloud.com/player/api.js';
    script.async = true;
    script.onload = create;
    document.body.appendChild(script);
  }, [open]);

  const toggle = () => {
    if (!open) { setOpen(true); return; }
    widget.current?.toggle();
  };

  return <aside className={`music ${open ? 'is-open' : ''} ${playing ? 'is-playing' : ''}`} aria-label="Music">
    <div className="music-panel" hidden={!open}>
      <div className="music-embed"><div ref={host} />{!ready && <p className="music-loading">Tuning in…</p>}</div>
      <button className="music-close" onClick={() => setOpen(false)} aria-label="Hide player">✕</button>
    </div>
    <button className="music-button" onClick={toggle} aria-expanded={open} data-hot>
      <span className="eq" aria-hidden="true"><i /><i /><i /><i /></span>
      <span className="music-text"><small>{playing ? 'Now playing' : open ? 'Press play' : 'Play my song'}</small><b>{song.title} · {song.artist}</b></span>
    </button>
  </aside>;
}
