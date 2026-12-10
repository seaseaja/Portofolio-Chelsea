'use client';
import { useRef, useState } from 'react';
import { gsap, Flip, useGSAP, prefersReducedMotion } from '../lib/gsap';
import { projects, projectFilters } from '../lib/content';
import { ridgePath } from '../lib/terrain';

function Scene({ project }) {
  const h = project.hue;
  const seed = project.name;
  return <svg className="pc-scene" viewBox="0 0 400 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <linearGradient id={`sky-${seed.replace(/\W/g, '')}`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={`hsl(${h} 35% 9%)`} /><stop offset="1" stopColor={`hsl(${h} 45% 26%)`} />
      </linearGradient>
    </defs>
    <rect width="400" height="220" fill={`url(#sky-${seed.replace(/\W/g, '')})`} />
    <circle className="pc-sun" cx="300" cy="64" r="20" fill={`hsl(${(h + 40) % 360} 80% 85%)`} opacity=".85" />
    <path className="pc-r1" d={ridgePath({ seed: `${seed}a`, width: 400, height: 220, base: 170, amp: 110, peaks: 3, detail: 30 })} fill={`hsl(${h} 35% 30%)`} />
    <path className="pc-r2" d={ridgePath({ seed: `${seed}b`, width: 400, height: 220, base: 200, amp: 80, peaks: 4, detail: 30 })} fill={`hsl(${h} 40% 18%)`} />
    <path className="pc-r3" d={ridgePath({ seed: `${seed}c`, width: 400, height: 220, base: 225, amp: 50, peaks: 5, detail: 30 })} fill={`hsl(${h} 45% 9%)`} />
  </svg>;
}

export default function Projects() {
  const root = useRef(null);
  const [filter, setFilter] = useState('All');
  const flipState = useRef(null);

  const choose = (f) => {
    if (f === filter) return;
    flipState.current = Flip.getState('.pcard');
    setFilter(f);
  };

  useGSAP(() => {
    if (!flipState.current) return;
    if (prefersReducedMotion()) { flipState.current = null; return; }
    Flip.from(flipState.current, {
      duration: 0.7, ease: 'power3.inOut', absolute: true, stagger: 0.03,
      onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.85, y: 30 }, { opacity: 1, scale: 1, y: 0, duration: 0.6, ease: 'back.out(1.4)' }),
      onLeave: (els) => gsap.to(els, { opacity: 0, scale: 0.85, duration: 0.4 }),
    });
    flipState.current = null;
  }, { scope: root, dependencies: [filter] });

  useGSAP(() => {
    if (prefersReducedMotion()) return undefined;
    gsap.from('.projects-head > *', { y: 30, opacity: 0, stagger: 0.1, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: '.projects-head', start: 'top 80%' } });
    gsap.from('.pcard', { y: 80, opacity: 0, rotateX: -12, stagger: 0.07, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.project-grid', start: 'top 82%' } });

    if (!window.matchMedia('(pointer: fine)').matches) return undefined;
    const cards = gsap.utils.toArray('.pcard');
    const handlers = cards.map((card) => {
      const rx = gsap.quickTo(card, 'rotationX', { duration: 0.5, ease: 'power3' });
      const ry = gsap.quickTo(card, 'rotationY', { duration: 0.5, ease: 'power3' });
      const layers = [...card.querySelectorAll('.pc-r1, .pc-r2, .pc-r3, .pc-sun')];
      const move = (e) => {
        const b = card.getBoundingClientRect();
        const px = (e.clientX - b.left) / b.width - 0.5;
        const py = (e.clientY - b.top) / b.height - 0.5;
        rx(-py * 10); ry(px * 12);
        card.style.setProperty('--gx', `${(px + 0.5) * 100}%`);
        card.style.setProperty('--gy', `${(py + 0.5) * 100}%`);
        layers.forEach((l, i) => gsap.to(l, { x: px * (i === 3 ? -14 : 6 + i * 8), duration: 0.6, overwrite: 'auto' }));
      };
      const leave = () => { rx(0); ry(0); gsap.to(layers, { x: 0, duration: 0.8 }); };
      card.addEventListener('pointermove', move);
      card.addEventListener('pointerleave', leave);
      return () => { card.removeEventListener('pointermove', move); card.removeEventListener('pointerleave', leave); };
    });
    return () => handlers.forEach((off) => off());
  }, { scope: root });

  const shown = projects.filter((p) => filter === 'All' || p.category.includes(filter));

  return <section ref={root} id="projects" className="projects section">
    <header className="projects-head">
      <p className="eyebrow">05 · Selected work</p>
      <h2 className="title">Carriages full of <em>things I built.</em></h2>
      <div className="filters" role="group" aria-label="Filter projects">
        {projectFilters.map((f) => <button key={f} className={f === filter ? 'is-on' : ''} aria-pressed={f === filter} onClick={() => choose(f)}>
          {f}<sup>{f === 'All' ? projects.length : projects.filter((p) => p.category.includes(f)).length}</sup>
        </button>)}
      </div>
    </header>
    <div className="project-grid">
      {shown.map((p) => <article key={p.name} data-flip-id={p.name} className={`pcard ${p.featured ? 'featured' : ''}`} style={{ '--hue': p.hue }}>
        <div className="pc-media"><Scene project={p} /><span className="pc-rain" aria-hidden="true" />{p.featured && <span className="pc-flag">Featured</span>}</div>
        <div className="pc-body">
          <h3>{p.name}</h3>
          <p>{p.blurb}</p>
          <ul className="pc-tags">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
          <div className="pc-links">
            {p.demo && <a href={p.demo} target="_blank" rel="noopener noreferrer" className="primary">Live demo ↗</a>}
            {p.repo && <a href={p.repo} target="_blank" rel="noopener noreferrer">Source code ↗</a>}
            {p.link && <a href={p.link} target="_blank" rel="noopener noreferrer">See the story ↗</a>}
            {!p.demo && !p.repo && !p.link && <span className="pc-private">Private project</span>}
          </div>
        </div>
        <span className="pc-glare" aria-hidden="true" />
      </article>)}
    </div>
  </section>;
}
