'use client';
import { useRef } from 'react';
import { gsap, useGSAP } from '../lib/gsap';
import DecorativeBurst from './DecorativeBurst';

export default function Footer() {
  const root = useRef(null);
  useGSAP(() => {
    gsap.from('.fl > span', { y: 34, opacity: 0, duration: .8, stagger: .1, ease: 'power3.out', scrollTrigger: { trigger: root.current, start: 'top 80%' } });
    gsap.from('.flinks > *', { y: 12, stagger: .08, duration: .45, ease: 'power2.out', scrollTrigger: { trigger: '.flinks', start: 'top 90%' } });
  }, { scope: root });
  return <footer ref={root} id="contact" className="footer">
    <DecorativeBurst className="footer-burst" />
    <div className="big"><div className="fl"><span>Let’s make</span></div><div className="fl"><span style={{ color: 'var(--pink)' }}>something good.</span></div></div>
    <div className="flinks">
      <a href="https://github.com/seaseaja" target="_blank" rel="noopener noreferrer">GitHub</a>
      <a href="https://www.linkedin.com/in/chelsea-arlyn-575151303/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
      <a href="https://www.instagram.com/archrllx" target="_blank" rel="noopener noreferrer">Instagram</a>
      <span>© 2026 Chelsea Arlyn</span>
    </div>
  </footer>;
}
