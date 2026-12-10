'use client';
import { useEffect, useRef } from 'react';

// Raindrops on a window pane: drops bead up, grow, then slide down leaving a trail.
// Wiping the glass with the pointer (or a finger on touch screens) clears drops.
export default function WindowRain() {
  const canvas = useRef(null);

  useEffect(() => {
    const el = canvas.current;
    const host = el.parentElement;
    const ctx = el.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
    const reduce = false; // ambient weather keeps running, as requested
    let w = 0; let h = 0; let raf = 0; let visible = false;
    const drops = [];
    const wipe = { x: -999, y: -999 };

    const add = (big) => drops.push({ x: Math.random() * w, y: Math.random() * h, r: big ? 3 + Math.random() * 4 : 0.8 + Math.random() * 1.8, vy: 0, trail: [] });
    const resize = () => {
      w = host.clientWidth; h = host.clientHeight;
      el.width = w * dpr; el.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drops.length = 0;
      for (let i = 0; i < (w * h) / 1800; i += 1) add(i % 9 === 0);
      if (reduce) draw();
    };
    const drawDrop = (x, y, r) => {
      const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.4, 0, x, y, r);
      g.addColorStop(0, 'rgba(255,255,255,0.55)');
      g.addColorStop(0.5, 'rgba(190,210,240,0.18)');
      g.addColorStop(1, 'rgba(10,16,30,0.35)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x, y, r, r * 1.15, 0, 0, Math.PI * 2); ctx.fill();
    };
    function draw() {
      ctx.clearRect(0, 0, w, h);
      for (const d of drops) {
        for (const t of d.trail) { ctx.fillStyle = `rgba(200,215,240,${t.a})`; ctx.beginPath(); ctx.arc(t.x, t.y, t.r, 0, Math.PI * 2); ctx.fill(); }
        drawDrop(d.x, d.y, d.r);
      }
    }
    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (!visible) return;
      if (Math.random() < 0.5) add(false);
      for (let i = drops.length - 1; i >= 0; i -= 1) {
        const d = drops[i];
        if (Math.hypot(d.x - wipe.x, d.y - wipe.y) < 46) { drops.splice(i, 1); continue; }
        if (d.r > 3.2) {
          d.vy = Math.min(d.vy + 0.08, 4 + d.r * 0.3);
          d.y += d.vy; d.x += (Math.random() - 0.5) * 0.6;
          if (Math.random() < 0.4) d.trail.push({ x: d.x, y: d.y - d.r, r: d.r * 0.3, a: 0.35 });
        } else if (Math.random() < 0.004) d.r += 0.6;
        for (let k = d.trail.length - 1; k >= 0; k -= 1) { d.trail[k].a -= 0.004; if (d.trail[k].a <= 0) d.trail.splice(k, 1); }
        if (d.y > h + 20) { drops.splice(i, 1); continue; }
        // merge with small drops in the way
        if (d.vy > 0) for (let j = drops.length - 1; j >= 0; j -= 1) {
          const o = drops[j];
          if (o !== d && o.r < d.r && Math.abs(o.x - d.x) < d.r && Math.abs(o.y - d.y) < d.r) { d.r = Math.min(d.r + o.r * 0.15, 9); drops.splice(j, 1); if (j < i) i -= 1; }
        }
      }
      if (drops.length > (w * h) / 1000) drops.splice(0, 30);
      draw();
    };
    const move = (e) => { const b = host.getBoundingClientRect(); wipe.x = e.clientX - b.left; wipe.y = e.clientY - b.top; };
    const leave = () => { wipe.x = -999; wipe.y = -999; };
    // On phones the browser cancels pointer events as soon as the finger starts scrolling,
    // so follow the finger with touch events too (passive: the page still scrolls).
    const touch = (e) => { const t = e.touches[0]; if (t) move(t); };

    resize();
    window.addEventListener('resize', resize);
    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
    io.observe(host);
    if (!reduce) { raf = requestAnimationFrame(loop); host.addEventListener('pointermove', move); host.addEventListener('pointerleave', leave); host.addEventListener('touchstart', touch, { passive: true }); host.addEventListener('touchmove', touch, { passive: true }); host.addEventListener('touchend', leave); host.addEventListener('touchcancel', leave); }
    return () => {
      cancelAnimationFrame(raf); io.disconnect();
      window.removeEventListener('resize', resize);
      host.removeEventListener('pointermove', move); host.removeEventListener('pointerleave', leave);
      host.removeEventListener('touchstart', touch); host.removeEventListener('touchmove', touch); host.removeEventListener('touchend', leave); host.removeEventListener('touchcancel', leave);
    };
  }, []);

  return <canvas ref={canvas} className="window-rain" aria-hidden="true" />;
}
