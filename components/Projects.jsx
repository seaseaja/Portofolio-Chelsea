'use client';
import { useRef, useState } from 'react';
import { gsap, Flip, useGSAP, prefersReducedMotion } from '../lib/gsap';
import { projects, projectFilters } from '../lib/content';
import Image from 'next/image';

function Preview({ project }) {
  const host = (project.demo || project.repo || '').replace(/^https?:\/\//, '').replace(/\/$/, '');
  return <div className="pc-media">
    <div className="pc-bar" aria-hidden="true"><i /><i /><i /><span>{project.demo ? host : 'localhost'}</span></div>
    <div className="pc-shot"><Image src={project.image} alt={`Screenshot of ${project.name}`} fill sizes="(max-width: 900px) 92vw, 560px" /><span className="pc-rain" aria-hidden="true" /></div>
    {project.featured && <span className="pc-flag">Featured</span>}
  </div>;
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
      const shot = card.querySelector('.pc-shot img');
      const move = (e) => {
        const b = card.getBoundingClientRect();
        const px = (e.clientX - b.left) / b.width - 0.5;
        const py = (e.clientY - b.top) / b.height - 0.5;
        rx(-py * 10); ry(px * 12);
        card.style.setProperty('--gx', `${(px + 0.5) * 100}%`);
        card.style.setProperty('--gy', `${(py + 0.5) * 100}%`);
        if (shot) gsap.to(shot, { x: px * -10, y: py * -8, scale: 1.04, duration: 0.6, overwrite: 'auto' });
      };
      const leave = () => { rx(0); ry(0); if (shot) gsap.to(shot, { x: 0, y: 0, scale: 1, duration: 0.8 }); };
      card.addEventListener('pointermove', move);
      card.addEventListener('pointerleave', leave);
      return () => { card.removeEventListener('pointermove', move); card.removeEventListener('pointerleave', leave); };
    });
    return () => handlers.forEach((off) => off());
  }, { scope: root });

  const shown = projects.filter((p) => filter === 'All' || p.category.includes(filter))
    .sort((a, b) => Number(Boolean(b.image)) - Number(Boolean(a.image)));

  return <section ref={root} id="projects" className="projects section">
    <header className="projects-head">
      <p className="eyebrow">05</p>
      <h2 className="title">Projects</h2>
      <div className="filters" role="group" aria-label="Filter projects">
        {projectFilters.map((f) => <button key={f} className={f === filter ? 'is-on' : ''} aria-pressed={f === filter} onClick={() => choose(f)}>
          {f}<sup>{f === 'All' ? projects.length : projects.filter((p) => p.category.includes(f)).length}</sup>
        </button>)}
      </div>
    </header>
    <div className="project-grid">
      {shown.map((p) => <article key={p.name} data-flip-id={p.name} className={`pcard ${p.featured ? 'featured' : ''} ${p.image ? '' : 'no-shot'}`}>
        {p.image ? <Preview project={p} /> : <><span className="pc-rain" aria-hidden="true" /><p className="pc-kind">{p.category.join(' · ')}</p></>}
        <div className="pc-body">
          <h3>{p.name}</h3>
          <p>{p.blurb}</p>
          <ul className="pc-tags">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
          <div className="pc-links">
            {p.demo && <a href={p.demo} target="_blank" rel="noopener noreferrer" className="primary">Open site ↗</a>}
            {p.repo && <a href={p.repo} target="_blank" rel="noopener noreferrer">Source code ↗</a>}
            {p.link && <a href={p.link} target="_blank" rel="noopener noreferrer">Read more ↗</a>}
            {!p.demo && !p.repo && !p.link && <span className="pc-private">Private project</span>}
          </div>
        </div>
        <span className="pc-glare" aria-hidden="true" />
      </article>)}
    </div>
  </section>;
}
