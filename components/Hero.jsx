'use client';
import { useRef } from 'react';
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap';
import { ridgePath, pinesPath } from '../lib/terrain';
import { scrollToId } from '../lib/scroll';
import { profile } from '../lib/content';
import NightSky from './NightSky';
import Fireflies from './Fireflies';

const W = 1600;
const H = 900;
// back to front; `depth` drives both pointer parallax and scroll speed
const ridges = [
  { id: 'r1', seed: 11, base: 560, amp: 330, peaks: 3, top: '#8fa3cc', bottom: '#26355a', depth: 0.15 },
  { id: 'r2', seed: 23, base: 640, amp: 300, peaks: 4, top: '#4a5f8f', bottom: '#1a2644', depth: 0.3 },
];
const front = [
  { id: 'r3', seed: 41, base: 845, amp: 165, peaks: 5, top: '#253556', bottom: '#111a2e', depth: 0.55 },
  { id: 'r4', seed: 57, base: 890, amp: 105, peaks: 6, top: '#121b2f', bottom: '#0a1020', depth: 0.8 },
];

function Ridge({ r }) {
  return <svg className="layer" data-depth={r.depth} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <defs>
      <linearGradient id={`g-${r.id}`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={r.top} /><stop offset="0.55" stopColor={r.bottom} />
      </linearGradient>
    </defs>
    <path d={ridgePath({ seed: r.seed, width: W, height: H, base: r.base, amp: r.amp, peaks: r.peaks })} fill={`url(#g-${r.id})`} />
  </svg>;
}

export default function Hero() {
  const root = useRef(null);

  useGSAP(() => {
    const layers = gsap.utils.toArray('.hero .layer');
    const reduce = prefersReducedMotion();

    // intro once the loader leaves
    const intro = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } });
    intro.from(layers, { yPercent: (i) => 14 + i * 6, duration: 1.6, stagger: 0.06, ease: 'power4.out' })
      .from('.moon', { y: 120, opacity: 0, duration: 1.6 }, 0)
      .from('.hero-kicker', { y: 20, opacity: 0, duration: 0.6 }, 0.5)
      .from('.hero-name .char', { yPercent: 110, rotate: 8, opacity: 0, duration: 0.9, stagger: 0.035 }, 0.6)
      .from('.hero-role, .hero-actions > *, .hero-hint', { y: 18, opacity: 0, duration: 0.6, stagger: 0.08 }, 1.1);
    const play = () => intro.play();
    if (reduce || !document.documentElement.classList.contains('is-loading')) intro.progress(1);
    else window.addEventListener('intro:done', play, { once: true });

    if (reduce) return () => window.removeEventListener('intro:done', play);

    // scroll: the scene sinks at different speeds and the name hides behind the ridges
    const scroll = gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: 0.6 } });
    layers.forEach((layer) => scroll.to(layer, { yPercent: Number(layer.dataset.depth) * -18, ease: 'none' }, 0));
    scroll.to('.hero-copy', { yPercent: 55, opacity: 0, ease: 'none' }, 0)
      .to('.moon', { yPercent: 60, ease: 'none' }, 0)
      .to('.mist', { opacity: 0.9, ease: 'none' }, 0);

    // pointer parallax
    if (!window.matchMedia('(pointer: fine)').matches) return () => window.removeEventListener('intro:done', play);
    const movers = layers.map((layer) => ({
      depth: Number(layer.dataset.depth),
      x: gsap.quickTo(layer, 'x', { duration: 1.1, ease: 'power3' }),
      y: gsap.quickTo(layer, 'y', { duration: 1.1, ease: 'power3' }),
    }));
    const moonX = gsap.quickTo('.moon', 'x', { duration: 1.4, ease: 'power3' });
    const copyX = gsap.quickTo('.hero-copy', 'x', { duration: 1.2, ease: 'power3' });
    const onMove = (e) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      movers.forEach((m) => { m.x(-nx * 60 * m.depth); m.y(-ny * 24 * m.depth); });
      moonX(nx * 18);
      copyX(-nx * 16);
    };
    root.current.addEventListener('pointermove', onMove);
    return () => {
      window.removeEventListener('intro:done', play);
      root.current?.removeEventListener('pointermove', onMove);
    };
  }, { scope: root });

  const [first, last] = profile.name.split(' ');
  const chars = (word) => [...word].map((c, i) => <span className="char" key={i}>{c}</span>);

  return <section ref={root} className="hero" id="top">
    <div className="sky" aria-hidden="true" />
    <NightSky />
    <div className="moon" aria-hidden="true"><span /></div>
    {ridges.map((r) => <Ridge key={r.id} r={r} />)}

    <div className="hero-copy">
      <p className="hero-kicker"><span className="dot" />{profile.school}</p>
      <h1 className="hero-name" aria-label={profile.name}>
        <span className="word" aria-hidden="true">{chars(first)}</span>
        <span className="word italic" aria-hidden="true">{chars(last)}</span>
      </h1>
      <p className="hero-role">{profile.role}</p>
      <div className="hero-actions">
        <button className="btn btn-glow" onClick={() => scrollToId('projects')}>Explore my work <span aria-hidden="true">↘</span></button>
        <button className="btn btn-ghost" onClick={() => scrollToId('about')}>Meet me</button>
      </div>
    </div>

    <div className="mist" aria-hidden="true"><span /><span /><span /></div>
    {front.map((r) => <Ridge key={r.id} r={r} />)}
    <svg className="layer pines" data-depth="1" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <path d={pinesPath({ seed: 77, width: W, height: H, base: 905, count: 38, min: 60, max: 150 })} />
    </svg>
    <Fireflies />

    <p className="hero-hint" aria-hidden="true"><span>click the sky to make a wish</span><i /></p>
  </section>;
}
