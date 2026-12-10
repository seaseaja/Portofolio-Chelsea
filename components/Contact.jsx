'use client';
import { useRef } from 'react';
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap';
import { ridgePath } from '../lib/terrain';
import { profile } from '../lib/content';
import Rain from './Rain';
import Train from './Train';
import Meadow from './Meadow';
import { useTheme } from '../lib/theme';

const contacts = [
  ['LinkedIn', profile.links.linkedin, 'Let’s connect'],
  ['GitHub', profile.links.github, 'Browse the code'],
  ['Instagram', profile.links.instagram, 'Say hi'],
  ['CV (ATS)', profile.links.cv, 'Download my'],
];

export default function Contact() {
  const root = useRef(null);
  const theme = useTheme();
  useGSAP(() => {
    // the train keeps running through the station, cab first (right to left)
    const arrival = root.current.querySelector('.arrival');
    gsap.fromTo(arrival, { x: () => window.innerWidth + 80 }, { x: () => -arrival.offsetWidth - 80, duration: () => 10 + arrival.offsetWidth / 220, ease: 'none', repeat: -1, repeatDelay: 1.6, invalidateOnRefresh: true });
    if (prefersReducedMotion()) return undefined;
    gsap.from('.contact-title .line > span', { yPercent: 110, stagger: 0.12, duration: 1, ease: 'power4.out', scrollTrigger: { trigger: '.contact-title', start: 'top 82%' } });
    gsap.from('.contact-card', { y: 40, opacity: 0, stagger: 0.1, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: '.contact-list', start: 'top 92%' } });
    gsap.from('.station-sign', { rotationX: -90, transformOrigin: '50% 0%', duration: 1.2, ease: 'elastic.out(1, .5)', scrollTrigger: { trigger: root.current, start: 'top 70%' } });
    gsap.to('.station-sign', { rotation: 1.5, transformOrigin: '50% 0%', yoyo: true, repeat: -1, duration: 2.4, ease: 'sine.inOut' });
    if (!window.matchMedia('(pointer: fine)').matches) return undefined;
    const offs = gsap.utils.toArray('.contact-card').map((card) => {
      const x = gsap.quickTo(card, 'x', { duration: 0.5 }); const y = gsap.quickTo(card, 'y', { duration: 0.5 });
      const move = (e) => { const b = card.getBoundingClientRect(); x((e.clientX - b.left - b.width / 2) * 0.18); y((e.clientY - b.top - b.height / 2) * 0.3); };
      const leave = () => { x(0); y(0); };
      card.addEventListener('pointermove', move); card.addEventListener('pointerleave', leave);
      return () => { card.removeEventListener('pointermove', move); card.removeEventListener('pointerleave', leave); };
    });
    return () => offs.forEach((o) => o());
  }, { scope: root });

  return <section ref={root} id="contact" className="contact">
    <svg className="contact-hills" viewBox="0 0 1600 600" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <path d={ridgePath({ seed: 91, width: 1600, height: 600, base: 430, amp: 220, peaks: 3 })} className="ch-1" />
      <path d={ridgePath({ seed: 97, width: 1600, height: 600, base: 520, amp: 140, peaks: 5 })} className="ch-2" />
    </svg>
    <div className="platform" aria-hidden="true">
      <div className="arrival"><Train /></div>
      <div className="platform-edge" />
    </div>
    {theme === 'light' ? <Meadow density={0.8} /> : <Rain density={0.6} ground={0.97} />}
    <div className="contact-inner">
      <div className="station-sign" aria-hidden="true"><small>Platform 1</small>Chelsea Arlyn</div>
      <p className="eyebrow">06 · Last stop</p>
      <h2 className="contact-title">
        <span className="line"><span>Your team could be</span></span>
        <span className="line"><span>my <em>next station.</em></span></span>
      </h2>
      <p className="lead">{profile.lookingFor} Based in {profile.location}.</p>
      <ul className="contact-list">
        {contacts.map(([name, href, note]) => <li key={name}>
          <a className="contact-card" href={href} target="_blank" rel="noopener noreferrer"><span className="card-rain" aria-hidden="true" /><small>{note}</small><strong>{name}</strong><span aria-hidden="true">↗</span></a>
        </li>)}
      </ul>
    </div>
    <footer className="footer">
      <span>© {new Date().getFullYear()} Chelsea Arlyn</span>
      <span>Built with Next.js & GSAP · every mountain, raindrop and train is drawn in code</span>
    </footer>
  </section>;
}
