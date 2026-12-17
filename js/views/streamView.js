import { $, clamp01, rand } from '../utils.js';

const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const svgPath = () => document.createElementNS('http://www.w3.org/2000/svg', 'path');
const cv = $('#cv'),
  g = cv.getContext('2d'),
  path = svgPath(), // beans and espresso, from the grinder to the word DRINKS
  path2 = svgPath(); // espresso, from DRINKS to SIDE DISHES
let W,
  H,
  L,
  L2 = 1,
  pts = [],
  pts2 = [];

// four roast shades with a crease and a glint, so the stream isn't one cloned bean
const spr = [
    ['#a9663b', '#2c1206'],
    ['#8d4b25', '#200d05'],
    ['#bb7a42', '#3a1a0a'],
    ['#7a3f1e', '#1c0b04'],
  ].map(([c0, c1], v) => {
    const e = document.createElement('canvas');
    e.width = 96;
    e.height = 128;
    const b = e.getContext('2d');
    b.scale(2, 2);
    const f = b.createRadialGradient(16, 18, 2, 24, 32, 31);
    f.addColorStop(0, c0);
    f.addColorStop(1, c1);
    b.fillStyle = f;
    b.beginPath();
    b.ellipse(24, 32, 19, 28, 0, 0, 7);
    b.fill();
    b.save();
    b.clip();
    for (let i = 0; i < 14; i++) {
      b.fillStyle = `rgba(20,8,2,${0.08 + rand(v * 20 + i) * 0.1})`;
      b.beginPath();
      b.arc(
        6 + rand(v * 20 + i + 0.3) * 36,
        6 + rand(v * 20 + i + 0.6) * 52,
        1.5 + rand(v * 20 + i + 0.9) * 3,
        0,
        7,
      );
      b.fill();
    }
    b.restore();
    b.strokeStyle = 'rgba(15,5,1,.55)';
    b.lineWidth = 2;
    b.beginPath();
    b.ellipse(24, 32, 18.5, 27.5, 0, 0, 7);
    b.stroke();
    b.lineCap = 'round';
    b.strokeStyle = '#120502';
    b.lineWidth = 4.5;
    b.beginPath();
    b.moveTo(26, 6);
    b.bezierCurveTo(13, 24, 37, 40, 22, 58);
    b.stroke();
    b.strokeStyle = 'rgba(214,150,100,.38)';
    b.lineWidth = 1.3;
    b.beginPath();
    b.moveTo(29, 8);
    b.bezierCurveTo(16, 25, 40, 41, 25, 58);
    b.stroke();
    const s = b.createRadialGradient(15, 17, 0, 15, 17, 11);
    s.addColorStop(0, 'rgba(255,236,214,.38)');
    s.addColorStop(1, 'rgba(255,236,214,0)');
    b.fillStyle = s;
    b.beginPath();
    b.ellipse(15, 18, 8, 12, -0.35, 0, 7);
    b.fill();
    const r = b.createRadialGradient(31, 40, 0, 31, 40, 10);
    r.addColorStop(0, 'rgba(255,226,192,.17)');
    r.addColorStop(1, 'rgba(255,226,192,0)');
    b.fillStyle = r;
    b.beginPath();
    b.ellipse(31, 40, 7, 12, 0.3, 0, 7);
    b.fill();
    b.fillStyle = 'rgba(255,248,236,.5)';
    b.beginPath();
    b.ellipse(14, 16, 2, 3.8, -0.35, 0, 7);
    b.fill();
    return e;
  }),
  shd = (() => {
    const e = document.createElement('canvas');
    e.width = 64;
    e.height = 40;
    const b = e.getContext('2d');
    b.filter = 'blur(5px)';
    b.fillStyle = 'rgba(45,20,6,.5)';
    b.beginPath();
    b.ellipse(32, 20, 20, 9, 0, 0, 7);
    b.fill();
    return e;
  })(),
  sprB = spr.map((c) => {
    const e = document.createElement('canvas');
    e.width = 96;
    e.height = 128;
    const b = e.getContext('2d');
    b.filter = 'blur(3px)';
    b.drawImage(c, 0, 0);
    return e;
  });

const pointOn = (points, u) => {
  const v = clamp01(u) * 200,
    i = Math.min(199, v | 0),
    t = v - i,
    a = points[i],
    b = points[i + 1];
  return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
};
const at = (u) => pointOn(pts, u),
  at2 = (u) => pointOn(pts2, u);

// Fits the canvas and both stream paths to the page. Returns the scroll position where the first stream ends.
export function layoutStream() {
  const d = Math.min(devicePixelRatio, 1.5);
  W = innerWidth;
  H = innerHeight;
  cv.width = W * d;
  cv.height = H * d;
  g.setTransform(d, 0, 0, d, 0, 0);
  const box = (q) => {
      const r = $(q).getBoundingClientRect();
      return { x: r.left, y: r.top + scrollY, w: r.width, h: r.height };
    },
    m = box('#mach'),
    w = box('#word'),
    b = box('#beans'),
    x = W * 0.035,
    o = [m.x + m.w * 0.04, m.y + m.h * 0.8];
  path.setAttribute(
    'd',
    `M${o} C${o[0] - W * 0.12} ${o[1] + m.h * 0.5} ${W * 0.3} ${b.y - 30} ${x * 2} ${b.y + 40} S${-x * 0.3} ${b.y + b.h * 0.6} ${x} ${b.y + b.h} S${x * 2.4} ${w.y} ${w.x + w.w * 0.05} ${w.y + w.h * 0.8}`,
  );
  L = path.getTotalLength();
  pts = Array.from({ length: 201 }, (_, i) => path.getPointAtLength((L * i) / 200));
  {
    const sw = box('#splash'),
      A = [w.x + w.w * 0.99, w.y + (w.h * 228) / 270],
      B = [sw.x + sw.w * 0.985, sw.y + (sw.h * 28) / 177],
      d = B[1] - A[1];
    path2.setAttribute('d', `M${A} C${W * 1.12} ${A[1] + d * 0.12} ${W * 1.1} ${B[1] - d * 0.45} ${B}`);
    L2 = path2.getTotalLength();
    pts2 = Array.from({ length: 201 }, (_, i) => path2.getPointAtLength((L2 * i) / 200));
  }
  return Math.max(1, w.y + w.h / 2 - H * 0.55);
}

// Draws one frame: y = scroll position, h = how far the stream has come, side = progress of the second
// stream (0 to 1), T = flow time in seconds. Returns true while any of it is on screen.
export function pour(y, h, side, T) {
  g.clearRect(0, 0, W, H);
  let live = false;
  if (still) return live;
  const sm = W < 760,
    a = 0.68,
    z = Math.min(h, 1),
    tail = a;
  const liq = (pt, a, b, wf) => {
    const N = Math.max(2, Math.ceil((b - a) / 0.004)),
      P = [];
    for (let j = 0; j <= N; j++) {
      const u = a + ((b - a) * j) / N,
        q = pt(u);
      P.push([q.x, q.y - y, u]);
    }
    g.lineCap = 'round';
    for (const [c, k, o] of [
      ['#1a0702', 1, 0],
      ['#4a1d08', 0.8, 0],
      ['#7a3816c0', 0.46, -0.1],
      ['#b36b38a0', 0.22, -0.2],
      ['#ffe3c2b0', 0.08, -0.3],
    ]) {
      g.strokeStyle = c;
      for (let j = 0; j < N; j++) {
        const [x0, y0, u] = P[j],
          [x1, y1] = P[j + 1],
          dx = x1 - x0,
          dy = y1 - y0,
          l = Math.hypot(dx, dy) || 1,
          w = wf(u),
          ox = (-dy / l) * w * o,
          oy = (dx / l) * w * o;
        g.lineWidth = Math.max(0.6, w * k);
        g.beginPath();
        g.moveTo(x0 + ox, y0 + oy);
        g.lineTo(x1 + ox, y1 + oy);
        g.stroke();
      }
    }
    live = true;
  };
  if (z > tail)
    liq(
      (u) => {
        const q = at(u);
        return { x: q.x + Math.sin(u * 40 + y / 90 + T * 4) * 2, y: q.y };
      },
      tail,
      z,
      (u) =>
        ((sm ? 6 : 13) * clamp01((u - a) * 9) * (1 - 0.35 * clamp01((u - a) / (1 - a))) + 1) *
        (1 + 0.12 * Math.sin((u * L) / 16 - T * 9)),
    );
  if (side > 0)
    liq(
      (u) => {
        const q = at2(u);
        return { x: q.x + Math.sin(u * 22 + T * 5) * 0.7, y: q.y };
      },
      0,
      side,
      (u) => (sm ? 6 : 10) * (1 + 0.13 * Math.sin((u * L2) / 15 - T * 9)) * clamp01(u * 30 + 0.25),
    );
  // beans are released one every `gap` px of flow and stay attached to the spout, so the line never breaks however far you scroll
  const len = Math.min(h, 0.8) * L,
    v = sm ? 260 : 420,
    gap = sm ? 5 : 6,
    head = T * v + L,
    k0 = Math.max(0, Math.floor((head - len) / gap) - 1),
    k1 = Math.floor(head / gap) + 1;
  for (let k = k1; k >= k0; k--) {
    const d = head - k * gap + (rand(k + 0.15) - 0.5) * gap * 0.9;
    if (d < 0 || d > len) continue;
    const u = d / L,
      q = at(u),
      n = at(u + 0.003),
      dx = n.x - q.x,
      dy = n.y - q.y,
      l = Math.hypot(dx, dy) || 1,
      j = (rand(k) + rand(k + 0.3) + rand(k + 0.7) - 1.5) / 1.5,
      e = rand(k + 0.5) * 2 - 1,
      bs = Math.min(32, Math.max(11, W * 0.017)),
      sp = u < 0.55 ? 3 + bs * 3.2 * Math.min(1, d / 350) : 2 + (sm ? 10 : 23) * Math.min(1, d / 400),
      px = q.x - (dy / l) * j * sp + (dx / l) * e * sp * 0.4,
      py = q.y + (dx / l) * j * sp + (dy / l) * e * sp * 0.4 - y;
    if (py < -30 || py > H + 30) continue;
    live = true;
    const z = rand(k + 0.35) * 2 - 1,
      s = bs * (0.62 + rand(k + 0.9) * 0.5) * (1 + z * 0.3),
      al = Math.min(1, d / 12, (len - d) / 40) * (0.8 + z * 0.2),
      soft = Math.abs(z) > 0.78;
    g.globalAlpha = al;
    if (u < 0.55) {
      const sv = (rand(k + 0.2) - 0.5) * 7,
        ang = rand(k + 0.4) * 7 + T * sv,
        fx = 0.22 + 0.78 * Math.abs(Math.cos(T * (1.5 + rand(k + 0.6) * 2.5) + k));
      g.globalAlpha = al * 0.28;
      g.drawImage(shd, px - s * 0.55 + s * 0.35, py - s * 0.3 + s * 0.7, s * 1.1, s * 0.6);
      g.globalAlpha = al;
      g.save();
      g.translate(px, py);
      g.rotate(ang);
      g.scale(fx, 1);
      g.drawImage((soft ? sprB : spr)[(rand(k + 0.8) * 4) | 0], -s / 2, -s * 0.66, s, s * 1.33);
      g.restore();
    } else if (rand(k + 0.11) < gap / (sm ? 14 : 21)) {
      const m = clamp01((u - 0.55) / 0.25),
        s0 = (sm ? 10 : 18) * (0.75 + rand(k + 0.9) * 0.5);
      g.fillStyle = '#5a2810';
      for (let n = 0; n < 4; n++) {
        g.beginPath();
        g.arc(
          px + Math.sin(k + n * 2) * m * 14 * (1 - m) * 3,
          py + Math.cos(k * 3 + n) * m * 12,
          s0 * 0.22 * (1 - m) + 1,
          0,
          7,
        );
        g.fill();
      }
    }
  }
  g.globalAlpha = 1;
  return live;
}
