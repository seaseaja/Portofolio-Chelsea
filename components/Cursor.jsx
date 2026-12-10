'use client';
import { useEffect, useRef } from 'react';
import { gsap } from '../lib/gsap';

// A lantern-like light that follows the pointer; clicks leave a raindrop ripple.
export default function Cursor() {
  const dot = useRef(null);
  const glow = useRef(null);
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return undefined;
    document.documentElement.classList.add('has-firefly');
    const dx = gsap.quickTo(dot.current, 'x', { duration: 0.12, ease: 'power3' });
    const dy = gsap.quickTo(dot.current, 'y', { duration: 0.12, ease: 'power3' });
    const gx = gsap.quickTo(glow.current, 'x', { duration: 0.55, ease: 'power3' });
    const gy = gsap.quickTo(glow.current, 'y', { duration: 0.55, ease: 'power3' });
    const move = (e) => { dx(e.clientX); dy(e.clientY); gx(e.clientX); gy(e.clientY); };
    const over = (e) => {
      const hot = e.target.closest('a, button, [data-hot]');
      glow.current?.classList.toggle('is-hot', Boolean(hot));
    };
    const ripple = (e) => {
      const r = document.createElement('span');
      r.className = 'cursor-ripple';
      r.style.left = `${e.clientX}px`; r.style.top = `${e.clientY}px`;
      document.body.appendChild(r);
      r.addEventListener('animationend', () => r.remove());
    };
    window.addEventListener('pointerdown', ripple);
    const leave = () => gsap.to([dot.current, glow.current], { opacity: 0, duration: 0.2 });
    const enter = () => gsap.to([dot.current, glow.current], { opacity: 1, duration: 0.2 });
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerover', over);
    document.addEventListener('pointerleave', leave);
    document.addEventListener('pointerenter', enter);
    return () => {
      document.documentElement.classList.remove('has-firefly');
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerover', over);
      window.removeEventListener('pointerdown', ripple);
      document.removeEventListener('pointerleave', leave);
      document.removeEventListener('pointerenter', enter);
    };
  }, []);
  return <>
    <span ref={glow} className="cursor-glow" aria-hidden="true" />
    <span ref={dot} className="cursor-dot" aria-hidden="true" />
  </>;
}
