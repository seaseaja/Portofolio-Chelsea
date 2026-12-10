'use client';
import { useRef } from 'react';
import Image from 'next/image';
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap';
import { profile, projects } from '../lib/content';
import Topo from './Topo';

const stats = [
  { value: projects.length, suffix: '', label: 'projects built' },
  { value: 3, suffix: '', label: 'platforms: web, mobile & AI' },
  { value: 20, suffix: '+', label: 'tools in my pack' },
];

export default function About() {
  const root = useRef(null);
  const frame = useRef(null);

  useGSAP(() => {
    const reduce = prefersReducedMotion();
    if (!reduce) {
      gsap.fromTo('.about .topo path', { strokeDashoffset: 1 }, {
        strokeDashoffset: 0, ease: 'none', stagger: 0.004,
        scrollTrigger: { trigger: root.current, start: 'top 85%', end: 'center 40%', scrub: 1 },
      });
      gsap.from('.about-frame', { clipPath: 'inset(100% 0% 0% 0% round 999px 999px 28px 28px)', duration: 1.4, ease: 'power4.inOut', scrollTrigger: { trigger: '.about-frame', start: 'top 80%' } });
      gsap.from('.about-frame img', { scale: 1.25, duration: 1.8, ease: 'power3.out', scrollTrigger: { trigger: '.about-frame', start: 'top 80%' } });
      gsap.to('.about-badge', { rotation: 360, duration: 22, repeat: -1, ease: 'none' });
      gsap.from('.about .reveal', { y: 40, opacity: 0, stagger: 0.12, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: '.about-copy', start: 'top 78%' } });
      gsap.from('.about-tags li', { y: 16, opacity: 0, scale: 0.8, stagger: 0.06, duration: 0.5, ease: 'back.out(2)', scrollTrigger: { trigger: '.about-tags', start: 'top 90%' } });
    }
    gsap.utils.toArray('.stat-value').forEach((el) => {
      const target = Number(el.dataset.value);
      if (reduce) { el.textContent = target; return; }
      const counter = { v: 0 };
      gsap.to(counter, { v: target, duration: 1.6, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 90%' }, onUpdate: () => { el.textContent = Math.round(counter.v); } });
    });

    // tilt the portrait toward the pointer
    if (reduce || !window.matchMedia('(pointer: fine)').matches) return undefined;
    const card = frame.current;
    const rx = gsap.quickTo(card, 'rotationX', { duration: 0.6, ease: 'power3' });
    const ry = gsap.quickTo(card, 'rotationY', { duration: 0.6, ease: 'power3' });
    const move = (e) => {
      const b = card.getBoundingClientRect();
      ry(((e.clientX - b.left) / b.width - 0.5) * 14);
      rx(-((e.clientY - b.top) / b.height - 0.5) * 14);
      card.style.setProperty('--gx', `${((e.clientX - b.left) / b.width) * 100}%`);
      card.style.setProperty('--gy', `${((e.clientY - b.top) / b.height) * 100}%`);
    };
    const reset = () => { rx(0); ry(0); };
    card.addEventListener('pointermove', move);
    card.addEventListener('pointerleave', reset);
    return () => { card.removeEventListener('pointermove', move); card.removeEventListener('pointerleave', reset); };
  }, { scope: root });

  return <section ref={root} id="about" className="about section">
    <Topo seed={5} />
    <div className="about-grid">
      <div className="about-visual">
        <div ref={frame} className="about-frame" data-hot>
          <Image src="/chelsea-arlyn.png" alt="Portrait of Chelsea Arlyn" fill sizes="(max-width: 900px) 80vw, 420px" />
          <span className="about-glare" aria-hidden="true" />
        </div>
        <svg className="about-badge" viewBox="0 0 120 120" aria-hidden="true">
          <defs><path id="badge-circle" d="M60 60 m-46 0 a46 46 0 1 1 92 0 a46 46 0 1 1 -92 0" /></defs>
          <text><textPath href="#badge-circle">open to internships · open to internships · </textPath></text>
          <path className="badge-peak" d="M42 72 L55 52 L62 61 L70 48 L82 72 Z" />
        </svg>
      </div>
      <div className="about-copy">
        <p className="eyebrow reveal">01 — About me</p>
        <h2 className="title reveal">Curious mind, <em>steady climber.</em></h2>
        {profile.about.map((p) => <p className="lead reveal" key={p.slice(0, 20)}>{p}</p>)}
        <dl className="stats reveal">
          {stats.map((s) => <div key={s.label}><dt className="sr-only">{s.label}</dt><dd><span className="stat-value" data-value={s.value}>{s.value}</span>{s.suffix}<small>{s.label}</small></dd></div>)}
        </dl>
        <div className="reveal">
          <p className="mini-label">Off the trail</p>
          <ul className="about-tags">{profile.offScreen.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
      </div>
    </div>
  </section>;
}
