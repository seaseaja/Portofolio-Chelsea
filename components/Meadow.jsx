'use client';
import { useEffect, useRef } from 'react';

/**
 * Day-mode counterpart of <Rain>: dandelion seeds and leaves drifting on a wind that
 * follows the pointer, butterflies that wander toward the cursor, and flocks of birds
 * (now and then, and wherever the sky is clicked).
 */
export default function Meadow({ density = 1, birds = false, className = '' }) {
  const canvas = useRef(null);

  useEffect(() => {
    const el = canvas.current;
    const host = el.parentElement;
    const ctx = el.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
    let w = 0; let h = 0; let raf = 0; let visible = true;
    let wind = 0.4; let windTarget = 0.4;
    const pointer = { x: -999, y: -999, inside: false };
    const motes = []; const flies = []; const flocks = [];
    let nextFlock = 3000 + Math.random() * 4000; let lastFlock = 0;

    const makeMote = (anyX) => {
      const z = 0.3 + Math.random() * 0.7;
      const seed = Math.random() < 0.6;
      return {
        x: anyX ? Math.random() * w : -30, y: Math.random() * h * 0.85, z, seed,
        vy: (Math.random() - 0.5) * 0.3, spin: Math.random() * Math.PI * 2, spinV: (Math.random() - 0.5) * 0.05,
        size: seed ? 3 + z * 5 : 4 + z * 6, hue: 70 + Math.random() * 60, phase: Math.random() * 10,
      };
    };
    const makeFly = () => ({
      x: Math.random() * w, y: h * (0.45 + Math.random() * 0.4), vx: 0, vy: 0, t: Math.random() * 10,
      hue: [38, 12, 200, 290][Math.floor(Math.random() * 4)], size: 7 + Math.random() * 4,
    });
    const spawnFlock = (x, y, fromClick) => {
      const n = fromClick ? 7 + Math.floor(Math.random() * 5) : 4 + Math.floor(Math.random() * 4);
      const dir = fromClick ? (x < w / 2 ? 1 : -1) : 1;
      const members = Array.from({ length: n }, (_, i) => ({
        dx: -Math.ceil(i / 2) * 22 * dir, dy: (i % 2 ? 1 : -1) * Math.ceil(i / 2) * 12 + (Math.random() - 0.5) * 6,
        flap: Math.random() * Math.PI * 2, s: 0.7 + Math.random() * 0.5,
      }));
      flocks.push({ x: fromClick ? x : -60, y: fromClick ? y : h * (0.08 + Math.random() * 0.25), vx: (fromClick ? 3.2 : 1.6 + Math.random()) * dir, vy: fromClick ? -1.2 : -0.1, members });
    };

    const resize = () => {
      w = host.clientWidth; h = host.clientHeight;
      el.width = w * dpr; el.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      motes.length = 0;
      const n = Math.round((w * h) / 26000 * density);
      for (let i = 0; i < n; i += 1) motes.push(makeMote(true));
      flies.length = 0;
      for (let i = 0; i < Math.max(2, Math.round(w / 500)); i += 1) flies.push(makeFly());
    };

    const drawSeed = (m) => {
      ctx.save(); ctx.translate(m.x, m.y); ctx.rotate(m.spin * 0.2);
      ctx.strokeStyle = `rgba(255,255,255,${0.5 + m.z * 0.4})`; ctx.lineWidth = 0.7;
      for (let k = 0; k < 8; k += 1) {
        const a = (k / 8) * Math.PI * 2;
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * m.size, Math.sin(a) * m.size - m.size * 0.6); ctx.stroke();
      }
      ctx.strokeStyle = 'rgba(120,110,80,.6)'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, m.size * 1.2); ctx.stroke();
      ctx.restore();
    };
    const drawLeaf = (m) => {
      ctx.save(); ctx.translate(m.x, m.y); ctx.rotate(m.spin);
      ctx.fillStyle = `hsla(${m.hue}, 55%, ${38 + m.z * 14}%, ${0.55 + m.z * 0.35})`;
      ctx.beginPath(); ctx.ellipse(0, 0, m.size, m.size * 0.45 * Math.abs(Math.cos(m.spin * 1.7)) + 0.6, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    };
    const drawFly = (f) => {
      const open = Math.abs(Math.sin(f.t * 9));
      ctx.save(); ctx.translate(f.x, f.y); ctx.rotate(Math.atan2(f.vy, f.vx) * 0.25);
      ctx.fillStyle = `hsla(${f.hue}, 85%, 60%, .9)`;
      for (const side of [-1, 1]) {
        ctx.beginPath(); ctx.ellipse(side * f.size * 0.55 * open, -f.size * 0.2, f.size * 0.6 * open + 0.5, f.size * 0.75, side * 0.5, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(side * f.size * 0.4 * open, f.size * 0.45, f.size * 0.4 * open + 0.4, f.size * 0.45, side * 0.3, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = '#2b2a22'; ctx.fillRect(-0.8, -f.size * 0.6, 1.6, f.size * 1.3);
      ctx.restore();
    };
    const drawBird = (x, y, flap, s) => {
      const wing = Math.sin(flap) * 6 * s;
      ctx.beginPath();
      ctx.moveTo(x - 9 * s, y - wing); ctx.quadraticCurveTo(x - 4 * s, y - 2 * s - wing * 0.3, x, y);
      ctx.quadraticCurveTo(x + 4 * s, y - 2 * s - wing * 0.3, x + 9 * s, y - wing);
      ctx.stroke();
    };

    const loop = (t) => {
      raf = requestAnimationFrame(loop);
      if (!visible) return;
      wind += (windTarget - wind) * 0.02;
      ctx.clearRect(0, 0, w, h);
      for (const m of motes) {
        m.phase += 0.02;
        m.x += (wind + 0.15) * (0.6 + m.z) ; m.y += m.vy + Math.sin(m.phase) * 0.35 * m.z;
        m.spin += m.spinV + wind * 0.01;
        const dx = m.x - pointer.x; const dy = m.y - pointer.y; const d2 = dx * dx + dy * dy;
        if (d2 < 9000) { const f = (9000 - d2) / 9000; m.x += (dx / Math.sqrt(d2 + 1)) * f * 3; m.y += (dy / Math.sqrt(d2 + 1)) * f * 3; }
        if (m.x > w + 40 || m.y < -40 || m.y > h + 40) Object.assign(m, makeMote(false));
        if (m.seed) drawSeed(m); else drawLeaf(m);
      }
      for (const f of flies) {
        f.t += 0.016;
        const tx = pointer.inside ? pointer.x : f.x + Math.cos(f.t * 0.7) * 60;
        const ty = pointer.inside ? pointer.y : f.y + Math.sin(f.t * 0.9) * 40;
        f.vx += (tx - f.x) * 0.0009 + Math.cos(f.t * 3.1) * 0.08; f.vy += (ty - f.y) * 0.0009 + Math.sin(f.t * 2.3) * 0.08;
        f.vx *= 0.96; f.vy *= 0.96;
        f.x += f.vx; f.y += f.vy;
        f.x = Math.min(Math.max(f.x, 10), w - 10); f.y = Math.min(Math.max(f.y, h * 0.2), h - 10);
        drawFly(f);
      }
      if (birds) {
        if (t - lastFlock > nextFlock) { spawnFlock(0, 0, false); lastFlock = t; nextFlock = 9000 + Math.random() * 7000; }
        ctx.strokeStyle = 'rgba(40,52,44,.75)'; ctx.lineWidth = 1.6; ctx.lineCap = 'round';
        for (let i = flocks.length - 1; i >= 0; i -= 1) {
          const fl = flocks[i];
          fl.x += fl.vx; fl.y += fl.vy; fl.vy *= 0.995;
          for (const b of fl.members) { b.flap += 0.25; drawBird(fl.x + b.dx, fl.y + b.dy + Math.sin(b.flap * 0.3) * 2, b.flap, b.s); }
          if (fl.x > w + 300 || fl.x < -300 || fl.y < -200) flocks.splice(i, 1);
        }
      }
    };

    const onMove = (e) => {
      windTarget = ((e.clientX / window.innerWidth) - 0.5) * 1.6;
      const box = host.getBoundingClientRect();
      pointer.x = e.clientX - box.left; pointer.y = e.clientY - box.top;
      pointer.inside = pointer.y > 0 && pointer.y < box.height;
    };
    const onLeave = () => { pointer.inside = false; pointer.x = -999; };
    const onClick = (e) => {
      if (!birds || e.target.closest('a, button')) return;
      const box = host.getBoundingClientRect();
      if (e.clientY - box.top < box.height * 0.6) spawnFlock(e.clientX - box.left, e.clientY - box.top, true);
    };

    resize();
    window.addEventListener('resize', resize);
    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
    io.observe(host);
    raf = requestAnimationFrame(loop);
    window.addEventListener('pointermove', onMove);
    host.addEventListener('pointerleave', onLeave);
    host.addEventListener('click', onClick);
    return () => {
      cancelAnimationFrame(raf); io.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerleave', onLeave);
      host.removeEventListener('click', onClick);
    };
  }, [density, birds]);

  return <canvas ref={canvas} className={`meadow-canvas ${className}`} aria-hidden="true" />;
}
