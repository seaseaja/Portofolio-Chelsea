'use client';
import { useRef } from 'react';
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap';
import { tickets } from '../lib/content';

export default function Tickets() {
  const root = useRef(null);
  useGSAP(() => {
    if (prefersReducedMotion()) return undefined;
    gsap.from('.tickets-head > *', { y: 30, opacity: 0, stagger: 0.1, duration: 0.8, scrollTrigger: { trigger: root.current, start: 'top 75%' } });
    gsap.from('.ticket', { y: 120, rotate: (i) => (i % 2 ? 8 : -8), opacity: 0, stagger: 0.08, duration: 1, ease: 'back.out(1.3)', scrollTrigger: { trigger: '.ticket-grid', start: 'top 85%' } });
    if (!window.matchMedia('(pointer: fine)').matches) return undefined;
    const offs = gsap.utils.toArray('.ticket').map((t) => {
      const rx = gsap.quickTo(t, 'rotationX', { duration: 0.5 }); const ry = gsap.quickTo(t, 'rotationY', { duration: 0.5 });
      const move = (e) => { const b = t.getBoundingClientRect(); ry(((e.clientX - b.left) / b.width - 0.5) * 16); rx(-((e.clientY - b.top) / b.height - 0.5) * 16); };
      const leave = () => { rx(0); ry(0); };
      t.addEventListener('pointermove', move); t.addEventListener('pointerleave', leave);
      return () => { t.removeEventListener('pointermove', move); t.removeEventListener('pointerleave', leave); };
    });
    return () => offs.forEach((o) => o());
  }, { scope: root });

  return <section ref={root} id="highlights" className="tickets section">
    <header className="tickets-head">
      <p className="eyebrow">03 · Highlights</p>
      <h2 className="title">Tickets I’ve <em>earned.</em></h2>
    </header>
    <ul className="ticket-grid">
      {tickets.map((t, i) => <li key={t.title} className="ticket" data-hot>
        <span className="card-rain" aria-hidden="true" />
        <div className="ticket-main">
          <p className="ticket-by">{t.by}</p>
          <h3>{t.title}</h3>
          <p>{t.text}</p>
          {t.url && <a href={t.url} target="_blank" rel="noopener noreferrer">Read the story ↗</a>}
          {t.image && <a href={t.image} target="_blank" rel="noopener noreferrer">View certificate ↗</a>}
        </div>
        <div className="ticket-stub">
          <span className="stamp">{t.badge}</span>
          <span className="ticket-no">No. {String(i + 1).padStart(3, '0')}</span>
          <span className="barcode" aria-hidden="true" />
        </div>
      </li>)}
    </ul>
  </section>;
}
