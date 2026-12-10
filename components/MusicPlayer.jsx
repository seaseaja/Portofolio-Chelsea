'use client';
import { useEffect, useRef, useState } from 'react';
import { song } from '../lib/content';

// Plays the full song through YouTube's official embed of The 1975's own upload
// (no audio file is hosted here), starting at the "I miss you on a train" line.
// It starts by itself once the loader opens. Browsers do not let a page play sound before the
// visitor interacts with it, so if sound is blocked the song starts muted and the sound comes
// on with the visitor's first click, tap or key press anywhere on the page.
export default function MusicPlayer() {
  const host = useRef(null);
  const player = useRef(null);
  const [open, setOpen] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [ready, setReady] = useState(false);
  const unlockedAt = useRef(0);

  // open (and start) the player as soon as the loader is done
  useEffect(() => {
    const start = () => setOpen(true);
    if (!document.documentElement.classList.contains('is-loading')) { start(); return undefined; }
    window.addEventListener('intro:done', start, { once: true });
    return () => window.removeEventListener('intro:done', start);
  }, []);

  useEffect(() => {
    if (!open || player.current) return;
    let unlock = null;
    const create = () => {
      const mount = document.createElement('div');
      host.current.appendChild(mount);
      player.current = new window.YT.Player(mount, {
        videoId: song.youtubeId,
        width: '100%',
        height: 152,
        playerVars: { start: song.start, autoplay: 1, playsinline: 1, rel: 0, modestbranding: 1 },
        events: {
          onReady: (e) => {
            setReady(true);
            e.target.unMute(); e.target.setVolume(100); e.target.playVideo();
            // if the browser blocked sound, play muted and turn sound on at the first interaction
            setTimeout(() => {
              const p = e.target;
              if (p.getPlayerState() === window.YT.PlayerState.PLAYING && !p.isMuted()) return;
              p.mute(); p.playVideo(); setMuted(true);
              unlock = () => {
                p.unMute(); p.setVolume(100); p.playVideo(); setMuted(false); unlockedAt.current = Date.now();
                ['pointerdown', 'keydown', 'touchstart'].forEach((t) => window.removeEventListener(t, unlock, true));
              };
              ['pointerdown', 'keydown', 'touchstart'].forEach((t) => window.addEventListener(t, unlock, true));
            }, 900);
          },
          onStateChange: (e) => {
            setPlaying(e.data === window.YT.PlayerState.PLAYING);
            // when it ends, go back to the same part
            if (e.data === window.YT.PlayerState.ENDED) { e.target.seekTo(song.start, true); e.target.playVideo(); }
          },
        },
      });
    };
    if (window.YT?.Player) create();
    else {
      const prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => { prev?.(); create(); };
      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      document.body.appendChild(script);
    }
    return () => { if (unlock) ['pointerdown', 'keydown', 'touchstart'].forEach((t) => window.removeEventListener(t, unlock, true)); };
  }, [open]);

  const [shown, setShown] = useState(true);
  const toggle = () => {
    if (!open) { setOpen(true); return; }
    const p = player.current;
    if (!p?.getPlayerState) return;
    if (Date.now() - unlockedAt.current < 600) return; // this click only turned the sound on
    if (p.isMuted()) { p.unMute(); p.setVolume(100); setMuted(false); p.playVideo(); return; }
    if (p.getPlayerState() === window.YT.PlayerState.PLAYING) p.pauseVideo(); else p.playVideo();
  };

  const label = muted ? 'Tap anywhere for sound' : playing ? 'Now playing' : open ? 'Press play' : 'Play my song';
  return <aside className={`music ${open && shown ? 'is-open' : ''} ${playing ? 'is-playing' : ''}`} aria-label="Music">
    <div className={`music-panel ${open && shown ? '' : 'is-tucked'}`} aria-hidden={!(open && shown)}>
      <div className="music-embed"><div ref={host} />{!ready && <p className="music-loading">Tuning in…</p>}</div>
      <button className="music-close" onClick={() => { player.current?.pauseVideo?.(); setShown(false); }} aria-label="Close player and pause">✕</button>
    </div>
    <button className="music-button" onClick={() => { if (!shown) { setShown(true); player.current?.playVideo?.(); return; } toggle(); }} aria-expanded={open && shown} data-hot>
      <span className="eq" aria-hidden="true"><i /><i /><i /><i /></span>
      <span className="music-text"><small>{label}</small><b>{song.title} · {song.artist}</b></span>
    </button>
  </aside>;
}
