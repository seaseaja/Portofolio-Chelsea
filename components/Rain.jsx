'use client';
import { useEffect, useRef } from 'react';

/**
 * Rain on a canvas: streaks in three depths, splashes on the ground line,
 * wind that follows the pointer, and optional lightning (random + on click).
 */
const LAYER_STYLE = [[0.16, 0.7], [0.28, 1], [0.42, 1.4]];

export default function Rain({ density = 1, ground = 0.92, lightning = false, className = '' }) {
  const canvas = useRef(null);
  const flash = useRef(null);

  useEffect(() => {
    const el = canvas.current;
    const host = el.parentElement;
    const ctx = el.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
    const reduce = false; // ambient weather keeps running, as requested
    let w = 0; let h = 0; let raf = 0; let visible = true;
    let wind = -0.18; let windTarget = -0.18;
    let nextBolt = 5000 + Math.random() * 6000; let lastBolt = 0;
    const drops = []; const splashes = []; const bolts = [];

    const makeDrop = (anyY) => {
      const z = Math.random();
      return { x: Math.random() * (w + 200) - 100, y: anyY ? Math.random() * h : -20 - Math.random() * h * 0.3,
        z, len: 10 + z * 26, speed: 9 + z * 16, alpha: 0.12 + z * 0.35 };
    };

    const resize = () => {
      w = host.clientWidth; h = host.clientHeight;
      el.width = w * dpr; el.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const target = Math.min(Math.round((w * h) / 2600 * density), 520);
      drops.length = 0;
      for (let i = 0; i < target; i += 1) drops.push(makeDrop(true));
      if (reduce) drawStatic();
    };

    function drawStatic() {
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(190,205,235,0.25)'; ctx.lineWidth = 1;
      for (const d of drops) { ctx.beginPath(); ctx.moveTo(d.x, d.y); ctx.lineTo(d.x + wind * d.len, d.y + d.len); ctx.stroke(); }
    }

    const strike = (x) => {
      const pts = [[x, 0]];
      let cx = x; let cy = 0;
      while (cy < h * (0.35 + Math.random() * 0.2)) { cx += (Math.random() - 0.5) * 60; cy += 18 + Math.random() * 30; pts.push([cx, cy]); }
      bolts.push({ pts, life: 1 });
      const f = flash.current;
      if (f) { f.classList.remove('on'); void f.offsetWidth; f.classList.add('on'); }
      host.dispatchEvent(new CustomEvent('lightning'));
    };

    const loop = (t) => {
      raf = requestAnimationFrame(loop);
      if (!visible) return;
      wind += (windTarget - wind) * 0.03;
      ctx.clearRect(0, 0, w, h);
      ctx.lineCap = 'round';
      const groundY = h * ground;
      // drops are drawn in three depth layers, one stroke per layer (much cheaper than one per drop)
      const layers = [[], [], []];
      for (const d of drops) {
        d.y += d.speed; d.x += wind * d.speed;
        const floor = d.z > 0.55 ? groundY + (d.z - 0.55) * h * 0.18 : h + 30;
        if (d.y > floor) {
          if (d.z > 0.55 && splashes.length < 120) splashes.push({ x: d.x, y: floor, r: 0, life: 1, z: d.z });
          Object.assign(d, makeDrop(false));
        }
        if (d.x < -120) d.x = w + 100; else if (d.x > w + 120) d.x = -100;
        layers[d.z < 0.34 ? 0 : d.z < 0.67 ? 1 : 2].push(d);
      }
      LAYER_STYLE.forEach(([alpha, width], li) => {
        ctx.strokeStyle = `rgba(200,214,240,${alpha})`; ctx.lineWidth = width;
        ctx.beginPath();
        for (const d of layers[li]) { ctx.moveTo(d.x, d.y); ctx.lineTo(d.x - wind * d.len, d.y - d.len); }
        ctx.stroke();
      });
      ctx.strokeStyle = 'rgba(210,222,245,.22)'; ctx.lineWidth = 0.8;
      ctx.beginPath();
      for (let i = splashes.length - 1; i >= 0; i -= 1) {
        const s = splashes[i];
        s.r += 0.6 + s.z; s.life -= 0.06;
        if (s.life <= 0) { splashes.splice(i, 1); continue; }
        ctx.moveTo(s.x + s.r, s.y); ctx.ellipse(s.x, s.y, s.r, s.r * 0.28, 0, 0, Math.PI * 2);
      }
      ctx.stroke();
      if (lightning) {
        if (t - lastBolt > nextBolt) { strike(w * (0.15 + Math.random() * 0.7)); lastBolt = t; nextBolt = 7000 + Math.random() * 9000; }
        for (let i = bolts.length - 1; i >= 0; i -= 1) {
          const b = bolts[i];
          b.life -= 0.05;
          if (b.life <= 0) { bolts.splice(i, 1); continue; }
          ctx.strokeStyle = `rgba(235,240,255,${b.life})`; ctx.lineWidth = 2.2;
          ctx.shadowColor = 'rgba(180,200,255,0.9)'; ctx.shadowBlur = 18;
          ctx.beginPath(); b.pts.forEach(([x, y], k) => (k ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke();
          ctx.shadowBlur = 0;
        }
      }
    };

    const onMove = (e) => { windTarget = ((e.clientX / window.innerWidth) - 0.5) * 0.7; };
    const onClick = (e) => {
      if (!lightning || e.target.closest('a, button')) return;
      const box = host.getBoundingClientRect();
      if (e.clientY - box.top < box.height * 0.6) { strike(e.clientX - box.left); host.classList.add('struck'); }
    };

    resize();
    window.addEventListener('resize', resize);
    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
    io.observe(host);
    if (!reduce) {
      raf = requestAnimationFrame(loop);
      window.addEventListener('pointermove', onMove);
      host.addEventListener('click', onClick);
    }
    return () => {
      cancelAnimationFrame(raf); io.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      host.removeEventListener('click', onClick);
    };
  }, [density, ground, lightning]);

  return <>
    <canvas ref={canvas} className={`rain-canvas ${className}`} aria-hidden="true" />
    {lightning && <span ref={flash} className="lightning-flash" aria-hidden="true" />}
  </>;
}
