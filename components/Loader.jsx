'use client';
import { useRef, useState } from 'react';
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap';

// A short "climb" intro: the ridge line draws itself while the altitude counts up.
export default function Loader() {
  const root = useRef(null);
  const [done, setDone] = useState(false);

  useGSAP(() => {
    document.documentElement.classList.add('is-loading');
    const finish = () => {
      document.documentElement.classList.remove('is-loading');
      window.dispatchEvent(new Event('intro:done'));
      setDone(true);
    };
    if (prefersReducedMotion()) { finish(); return; }
    const counter = { v: 0 };
    const tl = gsap.timeline({ onComplete: finish });
    tl.fromTo('.loader-ridge', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.5, ease: 'power2.inOut' })
      .to(counter, { v: 3142, duration: 1.5, ease: 'power2.inOut', onUpdate: () => {
        const el = root.current?.querySelector('.loader-count');
        if (el) el.textContent = `${Math.round(counter.v).toLocaleString('en-US')} m`;
      } }, 0)
      .to('.loader-flag', { scale: 1, opacity: 1, duration: 0.35, ease: 'back.out(3)' }, '-=0.1')
      .to(root.current, { yPercent: -100, duration: 0.9, ease: 'power4.inOut' }, '+=0.25');
  }, { scope: root });

  if (done) return null;
  return <div ref={root} className="loader" aria-hidden="true">
    <svg viewBox="0 0 400 140" className="loader-svg">
      <path className="loader-ridge" pathLength="1" d="M0 130 L60 92 L95 108 L150 48 L185 74 L222 20 L262 70 L300 52 L340 96 L400 80" />
      <g className="loader-flag" transform="translate(222 20)"><path d="M0 0 V-22 L16 -16 L0 -10" /></g>
    </svg>
    <p className="loader-label">Climbing to the summit</p>
    <p className="loader-count">0 m</p>
  </div>;
}
