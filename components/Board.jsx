'use client';
import { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from '../lib/gsap';
import { departures, certifications } from '../lib/content';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789·';

// Split-flap style: letters spin through random glyphs before settling.
function flap(el, delay = 0) {
  const final = el.dataset.text;
  let frame = 0;
  const total = 14 + Math.floor(Math.random() * 10);
  const tick = () => {
    frame += 1;
    const settled = Math.floor((frame / total) * final.length);
    el.textContent = final.split('').map((c, i) => (i < settled || c === ' ' ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)])).join('');
    if (frame < total) el._raf = requestAnimationFrame(() => setTimeout(tick, 28));
    else el.textContent = final;
  };
  clearTimeout(el._t); cancelAnimationFrame(el._raf);
  el._t = setTimeout(tick, delay);
}

export default function Board() {
  const root = useRef(null);
  useGSAP(() => {
    if (prefersReducedMotion()) return;
    gsap.from('.board-head > *', { y: 30, opacity: 0, stagger: 0.1, duration: 0.8, scrollTrigger: { trigger: root.current, start: 'top 75%' } });
    gsap.utils.toArray('.board').forEach((b) => {
      ScrollTrigger.create({ trigger: b, start: 'top 80%', once: true, onEnter: () => b.querySelectorAll('[data-text]').forEach((el, i) => flap(el, i * 40)) });
    });
    gsap.to('.board-clock-colon', { opacity: 0, repeat: -1, yoyo: true, duration: 0.5, ease: 'steps(1)' });
  }, { scope: root });

  const reflap = (e) => { if (!prefersReducedMotion()) e.currentTarget.querySelectorAll('[data-text]').forEach((el, i) => flap(el, i * 30)); };

  return <section ref={root} id="skills" className="boards section">
    <header className="board-head">
      <p className="eyebrow">04 · Skills & certifications</p>
      <h2 className="title">Departures <em>on the board.</em></h2>
      <p className="lead">Hover a row to flip it again. Click a certificate to verify it.</p>
    </header>
    <div className="board" role="table" aria-label="Skills">
      <span className="card-rain" aria-hidden="true" />
      <div className="board-top" role="row">
        <span role="columnheader">Line</span><span role="columnheader">Destination</span><span role="columnheader">Calling at</span>
        <span className="board-clock" aria-hidden="true">20<span className="board-clock-colon">:</span>26</span>
      </div>
      {departures.map((d) => <div key={d.line} className="board-row" role="row" onMouseEnter={reflap}>
        <span className="board-line" role="cell" data-text={d.line}>{d.line}</span>
        <span className="board-to" role="cell" data-text={d.to.toUpperCase()}>{d.to.toUpperCase()}</span>
        <span className="board-via" role="cell">{d.via}</span>
        <span className="board-status" aria-hidden="true">On time</span>
      </div>)}
    </div>
    <div className="board certs" role="table" aria-label="Certifications">
      <span className="card-rain" aria-hidden="true" />
      <div className="board-top" role="row"><span role="columnheader">Certification</span><span role="columnheader">Issued by</span><span role="columnheader">Date</span><span className="board-count">{certifications.length} total</span></div>
      {certifications.map(([name, by, date, id, url]) => {
        const cells = <>
          <span className="board-to" role="cell" data-text={name.toUpperCase()}>{name.toUpperCase()}</span>
          <span className="board-via" role="cell">{by}{id && <span className="cert-id">ID {id}</span>}</span>
          <span className="board-date" role="cell"><span data-text={date.toUpperCase()}>{date.toUpperCase()}</span>{url && <span className="go" aria-hidden="true">↗</span>}</span>
        </>;
        return url
          ? <a key={name} className="board-row" role="row" href={url} target="_blank" rel="noopener noreferrer" onMouseEnter={reflap} aria-label={`${name}, ${by}: verify credential`}>{cells}</a>
          : <div key={name} className="board-row" role="row" onMouseEnter={reflap}>{cells}</div>;
      })}
    </div>
  </section>;
}
