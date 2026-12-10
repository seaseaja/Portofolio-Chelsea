'use client';
import { useRef } from 'react';
import { gsap, useGSAP } from '../lib/gsap';

const highlights = [
  { label: 'Learning', title: 'Introduction to QA & Automation Testing', detail: 'Manual testing, automation fundamentals, and the QA/SDET career path.', url: 'https://www.linkedin.com/posts/chelsea-arlyn-575151303_qualityassurance-softwaretesting-automationtesting-activity-7498655985515810816-AatE' },
  { label: 'Recognition · 2026', title: 'Web Development Participant', detail: 'I/O Festival · National student & public category.', image: '/io-festival-certificate.png' },
];

export default function Highlights() {
  const root = useRef(null);
  useGSAP(() => {
    gsap.from('.highlights .label', { x: -18, opacity: 0, duration: .5, scrollTrigger: { trigger: root.current, start: 'top 82%' } });
    gsap.from('.highlight', { x: -28, opacity: 0, stagger: .14, duration: .7, ease: 'power3.out', scrollTrigger: { trigger: '.highlight-list', start: 'top 86%' } });
    gsap.from('.certificate-thumb', { scale: .82, rotation: 4, opacity: 0, duration: .65, ease: 'back.out(1.5)', scrollTrigger: { trigger: '.certificate-thumb', start: 'top 90%' } });
  }, { scope: root });
  return <section ref={root} id="highlights" className="highlights">
    <p className="label">Experience & recognition</p>
    <div className="highlight-list">{highlights.map((item) => <article className="highlight" key={item.title}>
      <p>{item.label}</p>
      <div><h3>{item.title}</h3><span>{item.detail}</span></div>
      {item.url ? <a href={item.url} target="_blank" rel="noopener noreferrer" aria-label="View LinkedIn post">↗</a> : <a className="certificate-thumb" href={item.image} target="_blank" rel="noopener noreferrer" aria-label="Open I/O Festival certificate"><img src={item.image} alt="I/O Festival 2026 Web Development certificate issued to Chelsea Arlyn" /></a>}
    </article>)}</div>
  </section>;
}
