'use client';
import { useEffect, useRef, useState } from 'react';
import { song } from '../lib/content';

// Plays the full song through YouTube's official embed of The 1975's own upload
// (no audio file is hosted here), starting at the "I miss you on a train" line.
// The YouTube script loads only after the visitor presses play.
export default function MusicPlayer() {
  const host = useRef(null);
  const player = useRef(null);
  const [open, setOpen] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!open || player.current) return;
    const create = () => {
      const mount = document.createElement('div');
      host.current.appendChild(mount);
      player.current = new window.YT.Player(mount, {
        videoId: song.youtubeId,
        width: '100%',
        height: 152,
        playerVars: { start: song.start, autoplay: 1, playsinline: 1, rel: 0, modestbranding: 1 },
        events: {
          onReady: (e) => { setReady(true); e.target.playVideo(); },
          onStateChange: (e) => {
            setPlaying(e.data === window.YT.PlayerState.PLAYING);
            // when it ends, loop back to the same part
            if (e.data === window.YT.PlayerState.ENDED) { e.target.seekTo(song.start, true); e.target.playVideo(); }
          },
        },
      });
    };
    if (window.YT?.Player) { create(); return; }
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => { prev?.(); create(); };
    const script = document.createElement('script');
    script.src = 'https://www.youtube.com/iframe_api';
    script.async = true;
    document.body.appendChild(script);
  }, [open]);

  const toggle = () => {
    if (!open) { setOpen(true); return; }
    const p = player.current;
    if (!p?.getPlayerState) return;
    if (p.getPlayerState() === window.YT.PlayerState.PLAYING) p.pauseVideo(); else p.playVideo();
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
