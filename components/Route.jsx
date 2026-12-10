'use client';
import { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from '../lib/gsap';
import { routeLines } from '../lib/content';
import Train from './Train';

// The journey as a train line. On wide screens the line scrolls sideways while the train
// stays put, so each station "arrives"; on phones it becomes a vertical line.
export default function Route() {
  const root = useRef(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 901px) and (prefers-reduced-motion: no-preference)', () => {
      const strip = root.current.querySelector('.route-strip');
      const viewport = root.current.querySelector('.route-viewport');
      const distance = () => strip.scrollWidth - viewport.clientWidth + 80;
      const move = gsap.to(strip, {
        x: () => -distance(), ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: () => `+=${distance()}`, pin: true, scrub: 0.8, invalidateOnRefresh: true },
      });
      gsap.to('.route .wheelspin', { rotation: 360, transformOrigin: '50% 50%', repeat: -1, duration: 0.6, ease: 'none' });
      gsap.utils.toArray('.station').forEach((st) => {
        ScrollTrigger.create({
          trigger: st, containerAnimation: move, start: 'left 42%', end: 'right 30%',
          onToggle: (self) => st.classList.toggle('arrived', self.isActive),
          onLeave: () => st.classList.add('passed'), onEnterBack: () => st.classList.remove('passed'),
        });
      });
      gsap.to('.route-progress', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: () => `+=${distance()}`, scrub: true } });
    });
    mm.add('(max-width: 900px), (prefers-reduced-motion: reduce)', () => {
      if (prefersReducedMotion()) return;
      gsap.utils.toArray('.station').forEach((st) => {
        gsap.from(st, { x: 40, opacity: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: st, start: 'top 85%' } });
        ScrollTrigger.create({ trigger: st, start: 'top 60%', end: 'bottom 40%', onToggle: (self) => st.classList.toggle('arrived', self.isActive) });
      });
    });
    gsap.from('.route-head > *', { y: 30, opacity: 0, stagger: 0.1, duration: 0.8, scrollTrigger: { trigger: root.current, start: 'top 75%' } });
    return () => mm.revert();
  }, { scope: root });

  return <section ref={root} id="route" className="route">
    <header className="route-head">
      <p className="eyebrow">02 · The route so far</p>
      <h2 className="title">Every stop <em>taught me something.</em></h2>
      <p className="lead">Education, organisations, competitions and work — each on its own line. Scroll to ride.</p>
    </header>
    <div className="route-viewport">
      <div className="route-rail" aria-hidden="true"><span className="route-progress" /></div>
      <div className="route-rider" aria-hidden="true">
        <Train className="mini" facing="right" />
        <svg className="wheels" viewBox="0 0 40 20"><circle className="wheelspin" cx="10" cy="10" r="7" /><circle className="wheelspin" cx="30" cy="10" r="7" /></svg>
      </div>
      <ol className="route-strip">
        {routeLines.map((line, li) => [
          <li key={line.name} className={`line-sign ${li ? 'line-break' : ''}`}>
            <span className="line-board"><small>Line {String(li + 1).padStart(2, '0')}</small>{line.name}</span>
          </li>,
          ...line.stops.map((s, i) => <li key={line.name + s.place} className={`station ${i % 2 ? 'down' : 'up'} ${i === line.stops.length - 1 ? 'line-last' : ''}`}>
            <span className="station-pin" aria-hidden="true" />
            <article className="station-card" data-hot>
              <span className="card-rain" aria-hidden="true" />
              <p className="station-when">{s.when}<span>Stop {String(i + 1).padStart(2, '0')}</span></p>
              <h3>{s.place}</h3>
              <p className="station-role">{s.role}</p>
              {s.text && <p>{s.text}</p>}
            </article>
          </li>),
        ])}
        <li className="station terminus" aria-hidden="true"><span className="station-pin" /><p>Next stop:<br /><b>your team?</b></p></li>
      </ol>
    </div>
  </section>;
}
