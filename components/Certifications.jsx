'use client';
import { useRef } from 'react';
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap';
import { certifications } from '../lib/content';

export default function Certifications() {
  const root = useRef(null);
  useGSAP(() => {
    if (prefersReducedMotion()) return;
    gsap.from('.certs-head > *', { y: 30, opacity: 0, stagger: 0.1, duration: 0.8, scrollTrigger: { trigger: root.current, start: 'top 75%' } });
    gsap.from('.cert', { y: 40, opacity: 0, stagger: 0.04, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: '.cert-grid', start: 'top 85%' } });
  }, { scope: root });

  return <section ref={root} id="certifications" className="certs section">
    <header className="certs-head">
      <p className="eyebrow">04</p>
      <h2 className="title">Certifications</h2>
      <p className="lead">{certifications.length} certificates. Open one to check its credential.</p>
    </header>
    <ul className="cert-grid">
      {certifications.map(([name, by, date, id, url]) => {
        const body = <>
          <p className="cert-top"><span>{by}</span><span>{date}</span></p>
          <h3>{name}</h3>
          <p className="cert-id">{id ? <>ID <code>{id}</code></> : 'No credential ID'}</p>
          {url && <span className="cert-go" aria-hidden="true">Verify ↗</span>}
        </>;
        return <li key={name}>
          {url
            ? <a className="cert is-link" href={url} target="_blank" rel="noopener noreferrer" data-hot>{body}</a>
            : <div className="cert">{body}</div>}
        </li>;
      })}
    </ul>
  </section>;
}
