'use client';
import { useRef } from 'react';
import { gsap, useGSAP } from '../lib/gsap';
import Magnetic from './Magnetic';
import { goTo } from '../lib/goTo';
import Image from 'next/image';
import DecorativeBurst from './DecorativeBurst';

export default function Hero() {
  const root = useRef(null);
  useGSAP(() => {
    const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
    intro.from('.hero-tag', { y: 16, opacity: 0, duration: .5 })
      .from('.hero-greeting', { y: 16, opacity: 0, duration: .45 }, '-=.18')
      .from('.hero-title-line > span', { yPercent: 115, rotate: -4, opacity: 0, duration: .8, stagger: .13 }, '-=.12')
      .from('.hero-sub, .hero-cta', { y: 18, opacity: 0, duration: .55, stagger: .1 }, '-=.28')
      .fromTo('.hero-portrait', { clipPath: 'inset(100% 0 0 0 round 48% 48% 4px 4px)', scale: 1.08 }, { clipPath: 'inset(0% 0 0 0 round 48% 48% 4px 4px)', scale: 1, duration: 1.15, ease: 'power3.inOut' }, '-=1.05')
      .from('.photo-note', { y: 10, opacity: 0, duration: .4 }, '-=.35')
      .from('.hero-spark', { scale: 0, opacity: 0, stagger: .12, duration: .45, ease: 'back.out(2)' }, '-=.45');

    gsap.to('.hero-spark.one', { rotation: 360, duration: 12, repeat: -1, ease: 'none' });
    gsap.to('.hero-spark.two', { y: -12, duration: 2.2, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    gsap.to('.hero-portrait', { yPercent: -3, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: .7 } });

    const hero = root.current;
    const orb = hero?.querySelector('.hero-orb');
    if (!hero || !orb || window.matchMedia('(pointer: coarse)').matches) return;
    const moveOrb = (event) => {
      const bounds = hero.getBoundingClientRect();
      const offsetX = event.clientX - bounds.left - bounds.width * .5;
      const offsetY = event.clientY - bounds.top - bounds.height * .5;
      gsap.to(orb, {
        x: offsetX,
        y: offsetY,
        duration: .8,
        ease: 'power3.out',
      });
    };
    hero.addEventListener('pointermove', moveOrb);
    return () => hero.removeEventListener('pointermove', moveOrb);
  }, { scope: root });

  return <section ref={root} className="hero" id="top">
    <span className="hero-orb" aria-hidden="true" />
    <DecorativeBurst className="hero-burst" />
    <DecorativeBurst className="hero-burst hero-burst-small" />
    <span className="hero-spark one" aria-hidden="true">✦</span>
    <span className="hero-spark two" aria-hidden="true">✧</span>
    <div className="hero-inner">
      <span className="hero-tag">Informatics student · Universitas Bunda Mulia</span>
      <p className="hero-greeting">Hello, I'm</p>
      <h1 className="hero-title"><span className="hero-title-line"><span>Chelsea</span></span><span className="hero-title-line"><span>Arlyn.</span></span></h1>
      <p className="hero-sub">I make thoughtful, easy-to-use web experiences. Currently learning front-end and cybersecurity.</p>
      <div className="hero-cta">
        <Magnetic><button className="btn" onClick={() => goTo('projects')}>See my work ↘</button></Magnetic>
        <Magnetic><button className="btn alt" onClick={() => goTo('about')}>A little about me</button></Magnetic>
      </div>
    </div>
    <div className="hero-visual">
      <div className="hero-portrait">
        <Image src="/chelsea-arlyn.png" alt="Chelsea Arlyn" fill priority sizes="(max-width: 767px) 80vw, 34vw" />
      </div>
      <p className="photo-note">Chelsea Arlyn <span>·</span> 2026</p>
    </div>
  </section>;
}
