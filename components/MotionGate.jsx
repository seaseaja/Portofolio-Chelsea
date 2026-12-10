'use client';
import { useEffect } from 'react';

// Adds .in-view to each section while it is on screen, so CSS loops (the rain on cards)
// only run where someone can see them.
export default function MotionGate() {
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => e.target.classList.toggle('in-view', e.isIntersecting));
    }, { rootMargin: '200px 0px' });
    document.querySelectorAll('main > section, main > div').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
