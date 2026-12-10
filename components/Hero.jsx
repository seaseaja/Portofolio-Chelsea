'use client';
import { useRef } from 'react';
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap';
import { ridgePath, treePath, bushPath } from '../lib/terrain';
import { scrollToId } from '../lib/scroll';
import { profile } from '../lib/content';
import Rain from './Rain';
import Meadow from './Meadow';
import { useTheme } from '../lib/theme';
import Train from './Train';

const W = 1600;
const H = 900;

function Slice({ children, className, depth }) {
  return <svg className={`layer ${className}`} data-depth={depth} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMax slice" aria-hidden="true">{children}</svg>;
}

export default function Hero() {
  const root = useRef(null);
  const theme = useTheme();

  useGSAP(() => {
    const reduce = prefersReducedMotion();
    const layers = gsap.utils.toArray('.hero .layer');

    // ambient motion always runs: the train crosses right-to-left, cab first, again and again; its reflection follows
    {
      const run = () => {
        const span = window.innerWidth;
        const trainW = root.current.querySelector('.train-run').offsetWidth;
        return gsap.fromTo('.train-run', { x: span + 40 }, { x: -trainW - 60, duration: 9 + trainW / 260, ease: 'none', repeat: -1, repeatDelay: 2.2 });
      };
      let tween = run();
      const onResize = () => { tween.kill(); tween = run(); };
      window.addEventListener('resize', onResize);
      root.current.addEventListener('train:boost', () => gsap.to(tween, { timeScale: 3, duration: 0.4, yoyo: true, repeat: 1 }));

      // window lights flicker
      gsap.to('.hero .t-window', { opacity: () => 0.75 + Math.random() * 0.25, duration: 0.6, repeat: -1, yoyo: true, stagger: { each: 0.05, from: 'random' }, ease: 'steps(2)' });
      gsap.to('.tree-left', { rotation: 1.2, transformOrigin: '0% 100%', duration: 3.4, yoyo: true, repeat: -1, ease: 'sine.inOut' });
      gsap.to('.tree-right', { rotation: -1.2, transformOrigin: '100% 100%', duration: 3.9, yoyo: true, repeat: -1, ease: 'sine.inOut' });
      gsap.to('.cloud', { xPercent: (i) => (i % 2 ? 18 : -18), duration: (i) => 26 + i * 6, yoyo: true, repeat: -1, ease: 'sine.inOut' });
    }

    // intro after the loader
    const intro = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } });
    intro.from('.hero .layer, .viaduct, .lake', { yPercent: 8, opacity: 0, duration: 1.6, stagger: 0.05 })
      .from('.hero-kicker', { y: 20, opacity: 0, duration: 0.6 }, 0.7)
      .from('.hero-name .char', { yPercent: 120, opacity: 0, rotate: 10, duration: 1, stagger: 0.04 }, 0.8)
      .from('.hero-quote > *', { y: 14, opacity: 0, duration: 0.7, stagger: 0.15 }, 1.3)
      .from('.hero-actions > *, .hero-hint', { y: 16, opacity: 0, duration: 0.6, stagger: 0.08 }, 1.5);
    const play = () => intro.play();
    if (reduce || !document.documentElement.classList.contains('is-loading')) intro.progress(1);
    else window.addEventListener('intro:done', play, { once: true });
    if (reduce) return () => window.removeEventListener('intro:done', play);

    // scroll: the camera pushes into the scene as you leave it
    const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: 0.6 } });
    layers.forEach((l) => tl.to(l, { yPercent: Number(l.dataset.depth) * -12, scale: 1 + Number(l.dataset.depth) * 0.12, ease: 'none' }, 0));
    tl.to('.hero-copy', { yPercent: -40, opacity: 0, ease: 'none' }, 0)
      .to('.viaduct, .lake', { yPercent: -10, ease: 'none' }, 0);

    // pointer parallax
    if (!window.matchMedia('(pointer: fine)').matches) return () => window.removeEventListener('intro:done', play);
    const movers = [...layers, ...root.current.querySelectorAll('.viaduct, .lake, .sun')].map((el) => {
      const depth = Number(el.dataset.depth || 0.5);
      return { depth, x: gsap.quickTo(el, 'x', { duration: 1.2, ease: 'power3' }) };
    });
    const onMove = (e) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      movers.forEach((m) => m.x(-nx * 50 * m.depth));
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
    <div className="sky" aria-hidden="true"><span className="sun" /><span className="cloud c1" /><span className="cloud c2" /><span className="cloud c3" /><span className="cloud c4" /></div>

    <Slice className="far" depth="0.1">
      <defs>
        <linearGradient id="far" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#56688c" /><stop offset=".6" stopColor="#25324d" /></linearGradient>
        <linearGradient id="mid" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#33425f" /><stop offset=".6" stopColor="#151e31" /></linearGradient>
        <linearGradient id="far-l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a9c9c4" /><stop offset=".6" stopColor="#7fae9c" /></linearGradient>
        <linearGradient id="mid-l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7fb27a" /><stop offset=".7" stopColor="#4c8a52" /></linearGradient>
      </defs>
      <path d={ridgePath({ seed: 11, base: 600, amp: 300, peaks: 3 })} fill="url(#far)" />
    </Slice>
    <Slice className="mid" depth="0.22"><path d={ridgePath({ seed: 29, base: 640, amp: 200, peaks: 5 })} fill="url(#mid)" /></Slice>
    <div className="mist-band" aria-hidden="true" />

    <div className="hero-copy">
      <p className="hero-kicker"><span className="dot" />{profile.kicker}</p>
      <h1 className="hero-name" aria-label={profile.name}>
        <span className="word" aria-hidden="true">{chars(first)}</span>
        <span className="word italic" aria-hidden="true">{chars(last)}</span>
      </h1>
      <blockquote className="hero-quote">
        <p>{profile.quote}</p>
        <footer>— {profile.quoteEnd}</footer>
      </blockquote>
      <div className="hero-actions">
        <button className="btn btn-glow" onClick={() => scrollToId('projects')}>Board my projects <span aria-hidden="true">→</span></button>
        <button className="btn btn-ghost" onClick={() => scrollToId('about')}>Who’s on board?</button>
        <a className="btn btn-ghost" href={profile.links.cv} target="_blank" rel="noopener noreferrer">My CV <span aria-hidden="true">↗</span></a>
      </div>
    </div>

    <div className="viaduct" data-depth="0.35" aria-hidden="true">
      <div className="train-run" onClick={() => root.current.dispatchEvent(new Event('train:boost'))}><Train /></div>
      <div className="deck" />
      <div className="arches" />
    </div>
    <div className="lake" data-depth="0.35" aria-hidden="true">
      <div className="train-run reflection"><Train /></div>
      <span className="shimmer" />
    </div>

    <Slice className="near" depth="0.5"><path d={ridgePath({ seed: 61, base: 900, amp: 90, peaks: 6 })} fill="#0a0f1a" /></Slice>
    <Slice className="frame" depth="0.75">
      <path className="tree-left" d={treePath({ seed: 3, side: 'left' })} />
      <path className="tree-right" d={treePath({ seed: 8, side: 'right' })} />
      <path d={bushPath({ seed: 5, base: 850 })} />
    </Slice>


    <div className="grass" aria-hidden="true" />
    {theme === 'light' ? <Meadow density={1.2} birds /> : <Rain density={1.1} ground={0.9} lightning />}
    <p className="hero-hint" aria-hidden="true"><span className="only-dark">click the sky for thunder · click the train to speed it up</span><span className="only-light">click the sky to send the birds off · click the train to speed it up</span><i /></p>
  </section>;
}
