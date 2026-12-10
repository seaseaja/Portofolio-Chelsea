// Deterministic terrain helpers: the same seed gives the same shapes on the
// server and in the browser, so hydration never mismatches.

export function seeded(seed) {
  let s = typeof seed === 'string' ? [...seed].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7) : seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const r1 = (n) => Math.round(n * 10) / 10;

/** A mountain ridge across `width`, filled down to `height`. */
export function ridgePath({ seed, width = 1600, height = 900, base, amp, peaks = 4, detail = 70 }) {
  const rand = seeded(seed);
  const waves = Array.from({ length: peaks }, (_, i) => ({
    f: (i + 1) * (0.6 + rand() * 0.9),
    p: rand() * Math.PI * 2,
    a: amp / (i * 0.85 + 1),
  }));
  let d = `M0 ${height} `;
  for (let i = 0; i <= detail; i += 1) {
    const x = (i / detail) * width;
    const t = (i / detail) * Math.PI * 2;
    let y = base;
    for (const w of waves) y -= Math.abs(Math.sin(t * w.f + w.p)) * w.a * 0.55 + Math.sin(t * w.f * 2.3 + w.p) * w.a * 0.12;
    y += (rand() - 0.5) * amp * 0.06;
    d += `L${r1(x)} ${r1(y)} `;
  }
  return `${d}L${width} ${height} Z`;
}

/** A row of pine silhouettes along the bottom edge. */
export function pinesPath({ seed, width = 1600, height = 900, base, count = 34, min = 60, max = 170 }) {
  const rand = seeded(seed);
  let d = '';
  for (let i = 0; i < count; i += 1) {
    const x = (i / (count - 1)) * width + (rand() - 0.5) * 40;
    const h = min + rand() * (max - min);
    const w = h * (0.32 + rand() * 0.1);
    const y = base + rand() * 30;
    // three stacked tiers
    for (let k = 0; k < 3; k += 1) {
      const top = y - h + k * h * 0.26;
      const bottom = y - h * 0.22 + k * h * 0.2;
      const half = (w / 2) * (0.55 + k * 0.28);
      d += `M${r1(x)} ${r1(top)} L${r1(x + half)} ${r1(bottom)} L${r1(x - half)} ${r1(bottom)} Z `;
    }
    d += `M${r1(x - w * 0.06)} ${r1(y - h * 0.1)} h${r1(w * 0.12)} V${height} h${r1(-w * 0.12)} Z `;
  }
  return `${d}M0 ${base + 20} H${width} V${height} H0 Z`;
}

/** Wobbly closed contour lines around a few summits (topographic map look). */
export function contourPaths({ seed, width, height, summits = 4, rings = 9 }) {
  const rand = seeded(seed);
  const paths = [];
  for (let s = 0; s < summits; s += 1) {
    const cx = rand() * width;
    const cy = rand() * height;
    const phase = rand() * 10;
    for (let r = 1; r <= rings; r += 1) {
      const radius = r * (26 + rand() * 10);
      let d = '';
      for (let i = 0; i <= 48; i += 1) {
        const a = (i / 48) * Math.PI * 2;
        const wobble = 1 + 0.16 * Math.sin(a * 3 + phase + r * 0.4) + 0.08 * Math.sin(a * 5 - phase);
        const x = cx + Math.cos(a) * radius * wobble * 1.25;
        const y = cy + Math.sin(a) * radius * wobble;
        d += `${i ? 'L' : 'M'}${r1(x)} ${r1(y)} `;
      }
      paths.push(`${d}Z`);
    }
  }
  return paths;
}

/** A dark tree that leans in from one side, used to frame the scene. */
export function treePath({ seed, side = 'left', width = 1600, height = 900 }) {
  const rand = seeded(seed);
  const dir = side === 'left' ? 1 : -1;
  const X = (x) => (side === 'left' ? x : width - x);
  const leaf = (x, y, r) => {
    const rx = r; const ry = r * (0.55 + rand() * 0.3);
    return `M${r1(X(x) - rx)} ${r1(y)} a${r1(rx)} ${r1(ry)} 0 1 0 ${r1(2 * rx)} 0 a${r1(rx)} ${r1(ry)} 0 1 0 ${r1(-2 * rx)} 0 `;
  };
  // tapered trunk leaning inward
  const base = 70 + rand() * 40;
  const top = { x: 150 + rand() * 60, y: 60 };
  let d = `M${r1(X(base - 46))} ${height} C${r1(X(base - 30))} ${r1(height * 0.6)}, ${r1(X(top.x - 40))} ${r1(height * 0.35)}, ${r1(X(top.x - 8))} ${top.y} `
    + `L${r1(X(top.x + 8))} ${top.y} C${r1(X(top.x - 6))} ${r1(height * 0.38)}, ${r1(X(base + 20))} ${r1(height * 0.62)}, ${r1(X(base + 46))} ${height} Z `;
  const trunkAt = (k) => ({ x: base + (top.x - base) * Math.pow(k, 0.8), y: height - (height - top.y) * k });
  // branches as tapered wedges reaching toward the centre, leaves at the tips
  for (let b = 0; b < 5; b += 1) {
    const k = 0.42 + b * 0.12 + rand() * 0.05;
    const o = trunkAt(k);
    const len = 90 + rand() * 120;
    const lift = 60 + rand() * 110;
    const tip = { x: o.x + len, y: o.y - lift };
    const th = 9 * (1 - k * 0.6);
    d += `M${r1(X(o.x))} ${r1(o.y - th)} Q${r1(X(o.x + len * 0.5))} ${r1(o.y - lift * 0.3 - th)} ${r1(X(tip.x))} ${r1(tip.y)} Q${r1(X(o.x + len * 0.5))} ${r1(o.y - lift * 0.3 + th)} ${r1(X(o.x))} ${r1(o.y + th)} Z `;
    for (let l = 0; l < 26; l += 1) {
      const a = rand() * Math.PI * 2; const dist = rand() * 70;
      d += leaf(tip.x + Math.cos(a) * dist * 1.2 - 10, tip.y + Math.sin(a) * dist * 0.6, 6 + rand() * 16);
    }
  }
  // canopy hugging the top corner, thinning toward the centre
  for (let i = 0; i < 140; i += 1) {
    const t = Math.pow(rand(), 1.6);
    const x = t * 360; const y = rand() * (190 - t * 150) - 20;
    d += leaf(x, y, 8 + rand() * 22 * (1 - t * 0.6));
  }
  // leaves along the trunk
  for (let i = 0; i < 40; i += 1) {
    const p = trunkAt(0.3 + rand() * 0.65);
    d += leaf(p.x + (rand() - 0.3) * 60, p.y + (rand() - 0.5) * 40, 6 + rand() * 14);
  }
  return d;
}

/** Bushes along the bottom edge. */
export function bushPath({ seed, width = 1600, height = 900, base = 860, count = 40 }) {
  const rand = seeded(seed);
  let d = `M0 ${height} V${base} `;
  for (let i = 0; i < count; i += 1) {
    const x = (i / (count - 1)) * width;
    const r = 26 + rand() * 60;
    d += `M${r1(x - r)} ${r1(base + rand() * 30)} a${r1(r)} ${r1(r * 0.8)} 0 1 1 ${r1(2 * r)} 0 `;
  }
  return `${d}M0 ${base + 30} H${width} V${height} H0 Z`;
}
