// Small helpers that turn plain geometry into slightly wobbly pen lines.
// Everything is seeded, so a drawing looks the same on every render.
export type Pt = [number, number];

export const rng = (seed: number) => {
  let s = (seed * 2654435761) >>> 0 || 1;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

const n = (v: number) => Math.round(v * 10) / 10;

// Smooth curve through the points (Catmull-Rom written as beziers).
export const curve = (pts: Pt[], closed = false): string => {
  const at = (i: number): Pt =>
    closed
      ? pts[(i + pts.length) % pts.length]
      : pts[Math.max(0, Math.min(pts.length - 1, i))];
  let d = `M${n(pts[0][0])} ${n(pts[0][1])}`;
  const last = closed ? pts.length : pts.length - 1;
  for (let i = 0; i < last; i++) {
    const [p0, p1, p2, p3] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    d += `C${n(p1[0] + (p2[0] - p0[0]) / 6)} ${n(p1[1] + (p2[1] - p0[1]) / 6)} ${n(
      p2[0] - (p3[0] - p1[0]) / 6
    )} ${n(p2[1] - (p3[1] - p1[1]) / 6)} ${n(p2[0])} ${n(p2[1])}`;
  }
  return closed ? d + "Z" : d;
};

const jitter = (pts: Pt[], seed: number, amp: number): Pt[] => {
  const r = rng(seed);
  return pts.map(([x, y]) => [x + (r() - 0.5) * 2 * amp, y + (r() - 0.5) * 2 * amp]);
};

export const line = (pts: Pt[], seed = 1, amp = 0.8) => curve(jitter(pts, seed, amp));
export const shape = (pts: Pt[], seed = 1, amp = 0.8) => curve(jitter(pts, seed, amp), true);

export const oval = (cx: number, cy: number, rx: number, ry: number, seed = 1, amp = 0.8, rot = 0) => {
  const count = Math.max(8, Math.round((rx + ry) / 6));
  const pts: Pt[] = [];
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2;
    const x = Math.cos(a) * rx;
    const y = Math.sin(a) * ry;
    pts.push([cx + x * Math.cos(rot) - y * Math.sin(rot), cy + x * Math.sin(rot) + y * Math.cos(rot)]);
  }
  return shape(pts, seed, amp);
};

export const wave = (x1: number, y1: number, x2: number, y2: number, bumps: number, h: number, seed = 1) => {
  const pts: Pt[] = [];
  const steps = bumps * 2;
  const len = Math.hypot(x2 - x1, y2 - y1) || 1;
  const [nx, ny] = [-(y2 - y1) / len, (x2 - x1) / len];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const o = i === 0 || i === steps ? 0 : (i % 2 ? 1 : -1) * h;
    pts.push([x1 + (x2 - x1) * t + nx * o, y1 + (y2 - y1) * t + ny * o]);
  }
  return line(pts, seed, 0.6);
};
