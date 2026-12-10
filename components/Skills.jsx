'use client';
import { useRef, useState } from 'react';
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap';
import { constellations } from '../lib/content';

export default function Skills() {
  const root = useRef(null);
  const [focus, setFocus] = useState(null);

  useGSAP(() => {
    if (prefersReducedMotion()) return;
    gsap.from('.skills-head > *', { y: 30, opacity: 0, stagger: 0.1, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: '.skills-head', start: 'top 80%' } });
    gsap.utils.toArray('.constellation').forEach((c) => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: c, start: 'top 80%' } });
      tl.from(c.querySelectorAll('.star'), { scale: 0, opacity: 0, stagger: 0.07, duration: 0.5, ease: 'back.out(3)' })
        .fromTo(c.querySelectorAll('.cl-line'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, stagger: 0.08, duration: 0.5, ease: 'power2.out' }, 0.2)
        .from(c.querySelector('.cl-name'), { y: 14, opacity: 0, duration: 0.5 }, 0.3);
    });
  }, { scope: root });

  return <section ref={root} id="skills" className="skills section">
    <header className="skills-head">
      <p className="eyebrow">04 — Skills</p>
      <h2 className="title">Constellations <em>I navigate by.</em></h2>
      <p className="lead">Hover a star — each constellation is a part of my toolkit.</p>
    </header>
    <div className="constellations">
      {constellations.map((group) => <div key={group.name}
        className={`constellation ${focus && focus !== group.name ? 'dim' : ''} ${focus === group.name ? 'lit' : ''}`}
        onMouseEnter={() => setFocus(group.name)} onMouseLeave={() => setFocus(null)}>
        <svg className="cl-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {group.stars.slice(1).map(([, x, y], i) => {
            const [, px, py] = group.stars[i];
            return <line key={i} className="cl-line" x1={px} y1={py} x2={x} y2={y} pathLength="1" />;
          })}
        </svg>
        <ul aria-label={group.name}>
          {group.stars.map(([label, x, y], i) => <li key={label} className="star" style={{ left: `${x}%`, top: `${y}%`, '--d': `${i * 0.37}s` }}>
            <button type="button" onFocus={() => setFocus(group.name)} onBlur={() => setFocus(null)}><i aria-hidden="true" /><span>{label}</span></button>
          </li>)}
        </ul>
        <h3 className="cl-name">{group.name}</h3>
      </div>)}
    </div>
  </section>;
}
