'use client';
import { useEffect, useRef } from 'react';
import { gsap } from '../lib/gsap';

export default function DecorativeBurst({ className = '' }) {
  const burst = useRef(null);

  useEffect(() => {
    const element = burst.current;
    const section = element?.closest('section, footer');
    if (!element || !section || window.matchMedia('(pointer: coarse)').matches) return;

    const moveX = gsap.quickTo(element, 'x', { duration: .8, ease: 'power3.out' });
    const moveY = gsap.quickTo(element, 'y', { duration: .8, ease: 'power3.out' });
    const rotate = gsap.quickTo(element, 'rotation', { duration: .8, ease: 'power3.out' });
    const onMove = (event) => {
      const bounds = element.getBoundingClientRect();
      const dx = event.clientX - (bounds.left + bounds.width / 2);
      const dy = event.clientY - (bounds.top + bounds.height / 2);
      moveX(dx * .1);
      moveY(dy * .1);
      rotate(Math.max(-18, Math.min(18, dx * .035)));
    };
    const onLeave = () => { moveX(0); moveY(0); rotate(0); };

    section.addEventListener('pointermove', onMove);
    section.addEventListener('pointerleave', onLeave);
    return () => {
      section.removeEventListener('pointermove', onMove);
      section.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return <span ref={burst} className={`decorative-burst ${className}`} aria-hidden="true" />;
}
