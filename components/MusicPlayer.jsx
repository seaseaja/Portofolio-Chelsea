'use client';
import { useEffect, useRef, useState } from 'react';

export default function MusicPlayer() {
  const audio = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const attemptAutoplay = async () => {
      try {
        await audio.current?.play();
        setPlaying(true);
      } catch {
        // Browsers that block autoplay leave the visible play button ready.
      }
    };
    attemptAutoplay();
  }, []);

  const toggle = async () => {
    if (!audio.current) return;
    if (playing) {
      audio.current.pause();
      setPlaying(false);
      return;
    }
    try {
      await audio.current.play();
      setPlaying(true);
      setFailed(false);
    } catch {
      setPlaying(false);
      setFailed(true);
    }
  };

  return <div className={`music-player ${playing ? 'is-playing' : ''}`}>
    <audio ref={audio} src="/what-you-want.mp3" preload="metadata" loop onEnded={() => setPlaying(false)} onPause={() => setPlaying(false)} />
    <button className="music-toggle" type="button" onClick={toggle} aria-pressed={playing} aria-label={playing ? 'Pause music' : 'Play music'}>
      <span className="music-icon" aria-hidden="true">{playing ? 'Ⅱ' : '♪'}</span>
      <span className="music-copy"><b>{playing ? 'Now playing' : 'Play a song'}</b><small>What You Want · CORTIS</small></span>
    </button>
    {failed && <span className="music-error" role="status">Couldn’t play the track.</span>}
  </div>;
}
