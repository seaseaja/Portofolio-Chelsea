'use client';
import { useEffect, useRef } from 'react';
import { seeded } from '../lib/terrain';
import { prefersReducedMotion } from '../lib/gsap';

// Twinkling stars plus shooting stars: one every few seconds, and one wherever the sky is clicked.
export default function NightSky() {
  const canvas = useRef(null);

  useEffect(() => {
    const el = canvas.current;
    const host = el.parentElement;
    const ctx = el.getContext('2d');
    const rand = seeded(2026);
    const stars = Array.from({ length: 260 }, () => ({
      x: rand(), y: Math.pow(rand(), 1.6) * 0.72, r: rand() * 1.3 + 0.25,
      speed: 0.6 + rand() * 2.2, phase: rand() * Math.PI * 2, warm: rand() > 0.85,
    }));
    const meteors = [];
    let w = 0; let h = 0; let raf = 0; let visible = true; let last = 0; let nextAuto = 2500;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const reduce = prefersReducedMotion();

    const resize = () => {
      w = host.clientWidth; h = host.clientHeight;
      el.width = w * dpr; el.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduce) draw(0);
    };

    const spawn = (x, y) => {
      const angle = Math.PI * (0.78 + Math.random() * 0.12);
      meteors.push({ x, y, vx: Math.cos(angle) * -9, vy: Math.sin(angle) * 9, life: 1 });
      if (meteors.length > 6) meteors.shift();
    };

    function draw(t) {
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        const a = reduce ? 0.7 : 0.35 + 0.65 * Math.abs(Math.sin(t * 0.001 * s.speed + s.phase));
        ctx.globalAlpha = a;
        ctx.fillStyle = s.warm ? '#ffe7b8' : '#e8eeff';
        ctx.beginPath(); ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2); ctx.fill();
      }
      for (const m of meteors) {
        const tail = 16;
        const grad = ctx.createLinearGradient(m.x, m.y, m.x - m.vx * tail, m.y - m.vy * tail);
        grad.addColorStop(0, `rgba(255,255,255,${m.life})`);
        grad.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.globalAlpha = 1; ctx.strokeStyle = grad; ctx.lineWidth = 2; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(m.x, m.y); ctx.lineTo(m.x - m.vx * tail, m.y - m.vy * tail); ctx.stroke();
        m.x += m.vx; m.y += m.vy; m.life -= 0.012;
      }
      for (let i = meteors.length - 1; i >= 0; i -= 1) if (meteors[i].life <= 0) meteors.splice(i, 1);
      ctx.globalAlpha = 1;
    }

    const loop = (t) => {
      raf = requestAnimationFrame(loop);
      if (!visible) return;
      if (t - last > nextAuto) { spawn(w * (0.3 + Math.random() * 0.7), h * Math.random() * 0.3); last = t; nextAuto = 4000 + Math.random() * 5000; }
      draw(t);
    };

    const onClick = (e) => {
      if (e.target.closest('a, button')) return;
      const box = host.getBoundingClientRect();
      const y = e.clientY - box.top;
      if (y > box.height * 0.7) return;
      spawn(e.clientX - box.left, y);
      host.classList.add('wished');
    };

    resize();
    window.addEventListener('resize', resize);
    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
    io.observe(host);
    if (!reduce) { raf = requestAnimationFrame(loop); host.addEventListener('click', onClick); }
    return () => {
      cancelAnimationFrame(raf); io.disconnect();
      window.removeEventListener('resize', resize);
      host.removeEventListener('click', onClick);
    };
  }, []);

  return <canvas ref={canvas} className="sky-canvas" aria-hidden="true" />;
}
