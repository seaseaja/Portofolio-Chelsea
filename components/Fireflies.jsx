'use client';
import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../lib/gsap';

// Fireflies drift above the treeline and gather around the pointer.
export default function Fireflies({ count = 34 }) {
  const canvas = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const el = canvas.current;
    const host = el.parentElement;
    const ctx = el.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0; let h = 0; let raf = 0; let visible = true;
    const pointer = { x: -9999, y: -9999, active: false };

    // pre-rendered glow sprite
    const sprite = document.createElement('canvas');
    sprite.width = sprite.height = 48;
    const sc = sprite.getContext('2d');
    const g = sc.createRadialGradient(24, 24, 0, 24, 24, 24);
    g.addColorStop(0, 'rgba(255,246,190,1)');
    g.addColorStop(0.18, 'rgba(255,226,120,0.85)');
    g.addColorStop(0.5, 'rgba(214,255,140,0.18)');
    g.addColorStop(1, 'rgba(214,255,140,0)');
    sc.fillStyle = g; sc.fillRect(0, 0, 48, 48);

    const flies = Array.from({ length: count }, () => ({
      x: Math.random(), y: 0.45 + Math.random() * 0.5, vx: 0, vy: 0,
      seed: Math.random() * 1000, size: 10 + Math.random() * 16, blink: 0.5 + Math.random() * 1.5,
    }));

    let placed = false;
    const resize = () => {
      w = host.clientWidth; h = host.clientHeight;
      el.width = w * dpr; el.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!placed) { flies.forEach((f) => { f.x *= w; f.y *= h; }); placed = true; }
    };

    const loop = (t) => {
      raf = requestAnimationFrame(loop);
      if (!visible) return;
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'lighter';
      for (const f of flies) {
        const s = t * 0.0004 + f.seed;
        f.vx += Math.cos(s * 1.3 + Math.sin(s * 0.7)) * 0.04;
        f.vy += Math.sin(s * 1.1 + Math.cos(s * 0.5)) * 0.03;
        if (pointer.active) {
          const dx = pointer.x - f.x; const dy = pointer.y - f.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 260 && dist > 30) { f.vx += (dx / dist) * 0.09; f.vy += (dy / dist) * 0.09; }
          else if (dist <= 30) { f.vx -= (dx / dist || 0) * 0.2; f.vy -= (dy / dist || 0) * 0.2; }
        }
        f.vx *= 0.95; f.vy *= 0.95;
        f.x += f.vx; f.y += f.vy;
        if (f.x < -20) f.x = w + 20; if (f.x > w + 20) f.x = -20;
        if (f.y < h * 0.3) f.vy += 0.05; if (f.y > h - 10) f.vy -= 0.08;
        const a = 0.25 + 0.75 * Math.max(0, Math.sin(t * 0.001 * f.blink + f.seed));
        ctx.globalAlpha = a;
        ctx.drawImage(sprite, f.x - f.size / 2, f.y - f.size / 2, f.size, f.size);
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
    };

    const onMove = (e) => {
      const box = host.getBoundingClientRect();
      pointer.x = e.clientX - box.left; pointer.y = e.clientY - box.top; pointer.active = true;
    };
    const onLeave = () => { pointer.active = false; };

    resize();
    window.addEventListener('resize', resize);
    host.addEventListener('pointermove', onMove);
    host.addEventListener('pointerleave', onLeave);
    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
    io.observe(host);
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf); io.disconnect();
      window.removeEventListener('resize', resize);
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerleave', onLeave);
    };
  }, [count]);

  return <canvas ref={canvas} className="firefly-canvas" aria-hidden="true" />;
}
