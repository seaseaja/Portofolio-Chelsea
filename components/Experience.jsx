'use client';
import { useLayoutEffect, useRef, useState } from 'react';
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap';
import { experience } from '../lib/content';

const tabs = Object.keys(experience);

function Entry({ item }) {
  return <li className="xp-item" data-hot>
    <p className="xp-when">{item.when}</p>
    <div>
      <h3>{item.place}</h3>
      <p className="xp-role">{item.role}</p>
      <p>{item.text}</p>
      {item.url && <a href={item.url} target="_blank" rel="noopener noreferrer">Read more ↗</a>}
    </div>
  </li>;
}

function Ticket({ item }) {
  return <li className="ticket" data-hot>
    <div className="ticket-main">
      <p className="ticket-by">{item.by}</p>
      <h3>{item.place}</h3>
      <p>{item.text}</p>
      {item.url && <a href={item.url} target="_blank" rel="noopener noreferrer">Read more ↗</a>}
      {item.image && <a href={item.image} target="_blank" rel="noopener noreferrer">View certificate ↗</a>}
    </div>
    <div className="ticket-stub"><span className="stamp" style={item.badge.length > 9 ? { fontSize: '.56rem', letterSpacing: '.02em' } : undefined}>{item.badge}</span><span className="barcode" aria-hidden="true" /></div>
  </li>;
}

export default function Experience() {
  const root = useRef(null);
  const marker = useRef(null);
  const [tab, setTab] = useState(tabs[0]);

  // slide the little train under the active tab
  useLayoutEffect(() => {
    const btn = root.current?.querySelector(`[data-tab="${tab}"]`);
    if (!btn || !marker.current) return;
    gsap.to(marker.current, { x: btn.offsetLeft, width: btn.offsetWidth, duration: prefersReducedMotion() ? 0 : 0.6, ease: 'power3.inOut' });
  }, [tab]);

  useGSAP(() => {
    if (prefersReducedMotion()) return;
    gsap.from('.xp-panel > li', { y: 30, opacity: 0, stagger: 0.06, duration: 0.6, ease: 'power3.out', clearProps: 'all' });
  }, { scope: root, dependencies: [tab] });

  useGSAP(() => {
    if (prefersReducedMotion()) return;
    gsap.from('.xp-head > *', { y: 30, opacity: 0, stagger: 0.1, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: root.current, start: 'top 75%' } });
  }, { scope: root });

  const items = experience[tab];
  const isTickets = tab === 'Competition';

  return <section ref={root} id="experience" className="xp section">
    <header className="xp-head">
      <p className="eyebrow">02</p>
      <h2 className="title">Experience</h2>
      <div className="xp-tabs" role="tablist" aria-label="Experience type">
        {tabs.map((t) => <button key={t} role="tab" data-tab={t} aria-selected={t === tab} className={t === tab ? 'is-on' : ''} onClick={() => setTab(t)}>
          {t}<sup>{experience[t].length}</sup>
        </button>)}
        <span ref={marker} className="xp-marker" aria-hidden="true"><i /></span>
      </div>
    </header>
    <ul key={tab} className={`xp-panel ${isTickets ? 'ticket-grid' : 'xp-list'}`} role="tabpanel">
      {items.map((it) => (isTickets ? <Ticket key={it.place} item={it} /> : <Entry key={it.place} item={it} />))}
    </ul>
  </section>;
}
