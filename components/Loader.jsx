'use client';
import { useRef, useState } from 'react';
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap';

// "Now boarding": counts 1 → 100 % while the page loads, then the train doors slide open.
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

    const num = root.current.querySelector('.loader-num');
    const bar = root.current.querySelector('.loader-train');
    const counter = { v: 1 };
    const loaded = new Promise((resolve) => {
      if (document.readyState === 'complete') resolve();
      else window.addEventListener('load', resolve, { once: true });
    });
    const update = () => {
      const v = Math.max(1, Math.round(counter.v));
      num.textContent = v;
      bar.style.setProperty('--p', v / 100);
    };
    // climb to 90 % on a timer, finish once the page has really loaded
    const tl = gsap.timeline();
    tl.to(counter, { v: 90, duration: 1.8, ease: 'power2.inOut', onUpdate: update });
    loaded.then(() => {
      tl.to(counter, { v: 100, duration: 0.5, ease: 'power1.out', onUpdate: update })
        .to('.loader-copy', { opacity: 0, y: -20, duration: 0.4 }, '+=0.15')
        .to('.door-left', { xPercent: -100, duration: 1, ease: 'power4.inOut' }, '<0.1')
        .to('.door-right', { xPercent: 100, duration: 1, ease: 'power4.inOut', onComplete: finish }, '<');
    });
  }, { scope: root });

  if (done) return null;
  return <div ref={root} className="loader" role="status" aria-label="Loading">
    <div className="door door-left"><span className="door-window" /></div>
    <div className="door door-right"><span className="door-window" /></div>
    <div className="loader-copy">
      <p className="loader-label">Now boarding · Night Line</p>
      <p className="loader-pct"><span className="loader-num">1</span><small>%</small></p>
      <div className="loader-track"><span className="loader-train" /></div>
      <p className="loader-label dim">Next station: Chelsea Arlyn</p>
    </div>
  </div>;
}
