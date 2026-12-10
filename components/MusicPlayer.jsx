'use client';
import { useEffect, useRef, useState } from 'react';
import { song } from '../lib/content';

// Plays the song through Spotify's official embed (no audio file is hosted here).
// The embed script loads only after the visitor opens the player.
export default function MusicPlayer() {
  const host = useRef(null);
  const controller = useRef(null);
  const [open, setOpen] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!open || controller.current) return;
    const create = (IFrameAPI) => {
      const mount = document.createElement('div');
      host.current.appendChild(mount);
      IFrameAPI.createController(mount, { uri: song.spotifyUri, width: '100%', height: 152 }, (ctrl) => {
        controller.current = ctrl;
        ctrl.addListener('ready', () => setReady(true));
        ctrl.addListener('playback_update', (e) => setPlaying(!e.data.isPaused));
      });
    };
    if (window.SpotifyIframeApi) { create(window.SpotifyIframeApi); return; }
    window.onSpotifyIframeApiReady = (api) => { window.SpotifyIframeApi = api; create(api); };
    const script = document.createElement('script');
    script.src = 'https://open.spotify.com/embed/iframe-api/v1';
    script.async = true;
    document.body.appendChild(script);
  }, [open]);

  const toggle = () => {
    if (!open) { setOpen(true); return; }
    controller.current?.togglePlay();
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
