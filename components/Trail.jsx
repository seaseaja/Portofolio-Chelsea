'use client';
import { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from '../lib/gsap';
import { journey } from '../lib/content';
import Topo from './Topo';

// a winding trail: alternate bends left and right for every checkpoint
const bends = journey.length;
let trail = 'M100 0';
for (let i = 0; i < bends; i += 1) {
  const y0 = (i / bends) * 1000;
  const y1 = ((i + 1) / bends) * 1000;
  const side = i % 2 === 0 ? 160 : 40;
  trail += ` C${side} ${y0 + (y1 - y0) * 0.3}, ${side} ${y0 + (y1 - y0) * 0.7}, 100 ${y1}`;
}

export default function Trail() {
  const root = useRef(null);

  useGSAP(() => {
    const reduce = prefersReducedMotion();
    const path = root.current.querySelector('.trail-line');
    const svg = root.current.querySelector('.trail-svg');
    const hiker = root.current.querySelector('.hiker');
    const length = path.getTotalLength();

    gsap.from('.trail-head > *', { y: 30, opacity: 0, stagger: 0.1, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: '.trail-head', start: 'top 80%' } });

    const placeHiker = (p) => {
      const pt = path.getPointAtLength(p * length);
      const ctm = svg.getScreenCTM();
      const box = root.current.querySelector('.trail-track').getBoundingClientRect();
      if (!ctm) return;
      const screen = new DOMPoint(pt.x, pt.y).matrixTransform(ctm);
      gsap.set(hiker, { x: screen.x - box.left, y: screen.y - box.top });
    };

    if (reduce) {
      gsap.set('.trail-progress', { strokeDashoffset: 0 });
      root.current.querySelectorAll('.checkpoint').forEach((cp) => cp.classList.add('reached'));
      placeHiker(1);
      return;
    }

    ScrollTrigger.create({
      trigger: '.trail-track', start: 'top 60%', end: 'bottom 60%', scrub: 0.8,
      animation: gsap.fromTo('.trail-progress', { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: 'none' }),
      onUpdate: (self) => placeHiker(self.progress),
      onRefresh: (self) => placeHiker(self.progress),
    });

    gsap.utils.toArray('.checkpoint').forEach((cp, i) => {
      ScrollTrigger.create({ trigger: cp, start: 'top 62%', onToggle: (self) => cp.classList.toggle('reached', self.isActive || self.progress === 1), end: 'max' });
      gsap.from(cp.querySelector('.cp-card'), {
        x: i % 2 === 0 ? -70 : 70, opacity: 0, rotate: i % 2 === 0 ? -3 : 3, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: cp, start: 'top 82%' },
      });
    });
  }, { scope: root });

  return <section ref={root} id="journey" className="trail section">
    <Topo seed={19} className="topo-faint" />
    <header className="trail-head">
      <p className="eyebrow">02 — The journey</p>
      <h2 className="title">Every checkpoint <em>on the trail.</em></h2>
      <p className="lead">Education, programs and milestones that shaped how I build — scroll to follow the path.</p>
    </header>
    <div className="trail-track">
      <svg className="trail-svg" viewBox="0 0 200 1000" preserveAspectRatio="none" aria-hidden="true">
        <path className="trail-line" d={trail} />
        <path className="trail-progress" d={trail} pathLength="1" />
      </svg>
      <span className="hiker" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 21 L12 6 L19 21 Z" /><circle cx="12" cy="4" r="2" /></svg></span>
      <ol className="checkpoints">
        {journey.map((item, i) => <li key={item.title} className={`checkpoint ${i % 2 ? 'right' : 'left'}`}>
          <span className="cp-pin" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
          <article className="cp-card" data-hot>
            <p className="cp-kind">{item.kind}<span>{item.tag}</span></p>
            <h3>{item.title}</h3>
            <p>{item.detail}</p>
            {item.url && <a className="cp-link" href={item.url} target="_blank" rel="noopener noreferrer">Read on LinkedIn ↗</a>}
            {item.image && <a className="cp-cert" href={item.image} target="_blank" rel="noopener noreferrer">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.image} alt={`${item.title} certificate`} loading="lazy" />
              <span>View certificate ↗</span>
            </a>}
          </article>
        </li>)}
      </ol>
    </div>
  </section>;
}
