'use client';
import { useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap';
import { scrollToId } from '../lib/scroll';
import { setTheme, useTheme } from '../lib/theme';

const items = [
  ['top', 'Home'], ['about', 'About'], ['route', 'Route'], ['highlights', 'Highlights'],
  ['skills', 'Skills'], ['projects', 'Projects'], ['contact', 'Contact'],
];

export default function Nav() {
  const root = useRef(null);
  const pill = useRef(null);
  const [active, setActive] = useState('top');
  const [open, setOpen] = useState(false);
  const theme = useTheme();

  const movePill = (id) => {
    const link = root.current?.querySelector(`[data-target="${id}"]`);
    if (!link || !pill.current) return;
    gsap.to(pill.current, { x: link.offsetLeft, width: link.offsetWidth, duration: 0.55, ease: 'elastic.out(1, 0.75)' });
  };

  useGSAP(() => {
    gsap.from(root.current, { y: -80, opacity: 0, duration: 0.9, ease: 'power3.out', delay: 0.2 });
    // wait one tick so pinned sections (the Route) have created their pin spacers
    const timer = setTimeout(() => {
      items.forEach(([id]) => {
        const section = document.getElementById(id);
        if (!section) return;
        const box = section.parentElement?.classList.contains('pin-spacer') ? section.parentElement : section;
        ScrollTrigger.create({
          trigger: box, start: 'top 45%', end: 'bottom 45%', refreshPriority: -1,
          onToggle: (self) => self.isActive && setActive(id),
        });
      });
      ScrollTrigger.refresh();
    }, 0);
    // hide on scroll down, show on scroll up
    ScrollTrigger.create({
      start: 120, end: 'max',
      onUpdate: (self) => root.current?.classList.toggle('is-hidden', self.direction === 1 && self.scroll() > 400),
    });
    return () => clearTimeout(timer);
  }, { scope: root });

  useEffect(() => { movePill(active); }, [active]);
  useEffect(() => {
    const onResize = () => movePill(active);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  });

  const go = (id) => { setOpen(false); scrollToId(id); };

  return <header ref={root} className={`nav ${open ? 'is-open' : ''}`}>
    <button className="nav-brand" onClick={() => go('top')} aria-label="Back to top">
      <svg viewBox="0 0 32 20" aria-hidden="true"><path d="M1 19 L10 6 L15 12 L21 2 L31 19 Z" /></svg>
    </button>
    <nav aria-label="Sections" className="nav-links">
      <span ref={pill} className="nav-pill" aria-hidden="true" />
      {items.map(([id, label]) => (
        <a key={id} href={`#${id}`} data-target={id} className={active === id ? 'is-active' : ''}
          aria-current={active === id ? 'true' : undefined}
          onMouseEnter={() => movePill(id)} onMouseLeave={() => movePill(active)}
          onClick={(e) => { e.preventDefault(); go(id); }}>{label}</a>
      ))}
    </nav>
    <button className="theme-toggle" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} aria-label={theme === 'light' ? 'Switch to night mode' : 'Switch to day mode'} title={theme === 'light' ? 'Night mode' : 'Day mode'} data-hot>
      <span className="tt-track" aria-hidden="true"><span className="tt-knob"><svg className="tt-sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.5" />{[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <rect key={a} x="11" y="1.5" width="2" height="4" rx="1" transform={`rotate(${a} 12 12)`} />)}</svg><svg className="tt-moon" viewBox="0 0 24 24"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" /></svg></span></span>
    </button>
    <button className="nav-toggle" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((v) => !v)}>
      <span /><span /><span className="sr-only">Menu</span>
    </button>
    <div id="mobile-menu" className="nav-sheet" hidden={!open}>
      {items.map(([id, label], i) => (
        <a key={id} href={`#${id}`} style={{ '--i': i }} onClick={(e) => { e.preventDefault(); go(id); }}>
          <small>{String(i + 1).padStart(2, '0')}</small>{label}
        </a>
      ))}
    </div>
  </header>;
}
