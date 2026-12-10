'use client';
import { useRef } from 'react';
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap';
import { ridgePath } from '../lib/terrain';
import { profile } from '../lib/content';

const contacts = [
  ['LinkedIn', profile.links.linkedin, 'Let’s connect'],
  ['GitHub', profile.links.github, 'Browse the code'],
  ['Instagram', profile.links.instagram, 'Say hi'],
];

// The final scene: as you reach the end, night turns into dawn behind the summit.
export default function Summit() {
  const root = useRef(null);

  useGSAP(() => {
    if (prefersReducedMotion()) { root.current.style.setProperty('--dawn', 1); return undefined; }
    gsap.fromTo(root.current, { '--dawn': 0 }, { '--dawn': 1, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top 90%', end: 'bottom bottom', scrub: true } });
    gsap.from('.sun', { yPercent: 120, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top 80%', end: 'bottom bottom', scrub: true } });
    gsap.from('.summit-title .line > span', { yPercent: 110, stagger: 0.12, duration: 1, ease: 'power4.out', scrollTrigger: { trigger: '.summit-title', start: 'top 82%' } });
    gsap.from('.contact-card', { y: 40, opacity: 0, stagger: 0.1, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: '.contact-list', start: 'top 90%' } });

    if (!window.matchMedia('(pointer: fine)').matches) return undefined;
    const cards = gsap.utils.toArray('.contact-card');
    const offs = cards.map((card) => {
      const x = gsap.quickTo(card, 'x', { duration: 0.5, ease: 'power3' });
      const y = gsap.quickTo(card, 'y', { duration: 0.5, ease: 'power3' });
      const move = (e) => { const b = card.getBoundingClientRect(); x((e.clientX - b.left - b.width / 2) * 0.18); y((e.clientY - b.top - b.height / 2) * 0.3); };
      const leave = () => { x(0); y(0); };
      card.addEventListener('pointermove', move); card.addEventListener('pointerleave', leave);
      return () => { card.removeEventListener('pointermove', move); card.removeEventListener('pointerleave', leave); };
    });
    return () => offs.forEach((off) => off());
  }, { scope: root });

  return <section ref={root} id="contact" className="summit">
    <div className="dawn-sky" aria-hidden="true" />
    <div className="sun" aria-hidden="true" />
    <svg className="summit-ridges" viewBox="0 0 1600 600" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <path d={ridgePath({ seed: 91, width: 1600, height: 600, base: 420, amp: 240, peaks: 3 })} className="sr-1" />
      <path d={ridgePath({ seed: 97, width: 1600, height: 600, base: 520, amp: 160, peaks: 5 })} className="sr-2" />
      <path d={ridgePath({ seed: 99, width: 1600, height: 600, base: 590, amp: 90, peaks: 7 })} className="sr-3" />
    </svg>
    <div className="summit-inner">
      <p className="eyebrow">05 — Contact</p>
      <h2 className="summit-title">
        <span className="line"><span>Let’s reach the</span></span>
        <span className="line"><span><em>next summit</em> together.</span></span>
      </h2>
      <p className="lead">I’m open to internships, freelance web projects and collaborations. My inbox (and DMs) are always open.</p>
      <ul className="contact-list">
        {contacts.map(([name, href, note]) => <li key={name}>
          <a className="contact-card" href={href} target="_blank" rel="noopener noreferrer"><small>{note}</small><strong>{name}</strong><span aria-hidden="true">↗</span></a>
        </li>)}
      </ul>
    </div>
    <footer className="footer">
      <span>© {new Date().getFullYear()} Chelsea Arlyn</span>
      <span>Built with Next.js & GSAP · hand-drawn mountains in SVG</span>
    </footer>
  </section>;
}
