'use client';
import { gsap, useGSAP } from '../lib/gsap';
import { goTo } from '../lib/goTo';
import MusicPlayer from './MusicPlayer';

export default function Nav() {
  useGSAP(() => {
    gsap.from('.nav', { yPercent: -110, opacity: 0, duration: .75, ease: 'power3.out' });
    gsap.from('.nav ul li', { y: -8, opacity: 0, duration: .45, stagger: .06, delay: .24, ease: 'power2.out' });
    gsap.to('.progress', {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: { start: 0, end: 'max', scrub: 0.3 },
    });
  }, []);

  return (
    <nav className="nav">
      <button className="logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>CA.</button>
      <ul>
        <li><button onClick={() => goTo('top')}>Home</button></li>
        <li><button onClick={() => goTo('about')}>About</button></li>
        <li><button onClick={() => goTo('projects')}>Projects</button></li>
        <li><button onClick={() => goTo('language')}>Language</button></li>
        <li><button onClick={() => goTo('contact')}>Contact</button></li>
      </ul>
      <MusicPlayer />
      <div className="progress" />
    </nav>
  );
}
