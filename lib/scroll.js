'use client';
// Shared handle to the Lenis instance so nav links can glide instead of jump.
let lenis = null;
export const setLenis = (instance) => { lenis = instance; };

export function scrollToId(id) {
  const target = document.getElementById(id);
  if (!target) return;
  if (lenis) lenis.scrollTo(target, { offset: 0, duration: 1.6 });
  else target.scrollIntoView({ behavior: 'smooth' });
}
