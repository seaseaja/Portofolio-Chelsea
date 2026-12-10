'use client';
import { useRef } from 'react';
import Image from 'next/image';
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap';
import { profile, stats, strengths } from '../lib/content';
import WindowRain from './WindowRain';
import { useTheme } from '../lib/theme';

export default function About() {
  const root = useRef(null);
  const theme = useTheme();

  useGSAP(() => {
    const reduce = prefersReducedMotion();
    gsap.utils.toArray('.stat-value').forEach((el) => {
      const target = Number(el.dataset.value);
      const decimals = Number(el.dataset.decimals || 0);
      if (reduce) { el.textContent = target.toFixed(decimals); return; }
      const c = { v: 0 };
      gsap.to(c, { v: target, duration: 1.8, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 92%' }, onUpdate: () => { el.textContent = c.v.toFixed(decimals); } });
    });
    if (reduce) return;
    gsap.from('.pane', { clipPath: 'inset(0 50% 0 50% round 26px)', duration: 1.4, ease: 'power4.inOut', scrollTrigger: { trigger: '.pane', start: 'top 80%' } });
    gsap.from('.pane img', { scale: 1.3, duration: 2, ease: 'power3.out', scrollTrigger: { trigger: '.pane', start: 'top 80%' } });
    gsap.to('.pane-scene', { yPercent: -12, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.from('.about .reveal', { y: 40, opacity: 0, stagger: 0.1, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: '.about-copy', start: 'top 78%' } });
    gsap.from('.strength', { y: 50, opacity: 0, rotate: (i) => (i % 2 ? 3 : -3), stagger: 0.1, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: '.strengths', start: 'top 85%' } });
  }, { scope: root });

  return <section ref={root} id="about" className="about section">
    <div className="about-grid">
      <figure className="pane" data-hot>
        <div className="pane-scene"><Image src="/chelsea-arlyn.png" alt="Portrait of Chelsea Arlyn" fill sizes="(max-width: 900px) 90vw, 460px" /></div>
        <span className="pane-fog" aria-hidden="true" />
        {theme === 'light' ? <span className="pane-sun" aria-hidden="true" /> : <WindowRain />}
        <span className="pane-frame" aria-hidden="true" />
        <figcaption><span className="only-dark">wipe the glass ↖</span><span className="only-light">a sunny window seat</span></figcaption>
      </figure>
      <div className="about-copy">
        <p className="eyebrow reveal">01 · Who’s on board</p>
        <h2 className="title reveal">Building where <em>design, code</em> and <em>data</em> meet.</h2>
        {profile.about.map((p) => <p className="lead reveal" key={p.slice(0, 24)}>{p}</p>)}
        <dl className="stats reveal">
          {stats.map((s) => <div key={s.label}><span className="card-rain" aria-hidden="true" /><dt className="sr-only">{s.label}</dt>
            <dd><span className="stat-value" data-value={s.value} data-decimals={s.decimals || 0}>{s.value.toFixed(s.decimals || 0)}</span>{s.suffix}<small>{s.label}</small></dd></div>)}
        </dl>
      </div>
    </div>
    <ul className="strengths">
      {strengths.map((s, i) => <li key={s.title} className="strength" data-hot><span className="card-rain" aria-hidden="true" /><span>{String(i + 1).padStart(2, '0')}</span><h3>{s.title}</h3><p>{s.text}</p></li>)}
    </ul>
  </section>;
}
