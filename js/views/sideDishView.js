import { clamp01, rand } from '../utils.js';

const SALAD_PIECES = {
  'Kale salad': ['broccoli', 'tomato', 'broccoli-and-tomato'],
  'Crunchy salad': ['chicken-and-fries', 'chicken-salad', 'chicken-on-lettuce'],
  'Caesar salad': ['chicken-and-lettuce', 'chicken-on-lettuce', 'chicken-salad'],
};
// desserts: 3 whole pieces, each reveals its own part of the photo; r = [left,top,right,bottom] of that piece in the photo, base = where the empty plate band starts
const DESSERT_PIECES = {
  'Half M Brownies': {
    img: 'brownie',
    base: 0.8,
    r: [
      [0.1, 0.4, 0.53, 1],
      [0.53, 0.4, 0.92, 1],
      [0.27, 0.05, 0.75, 0.62],
    ],
  },
  'Half M Caramel Bites': {
    img: 'caramel-bite',
    base: 0.82,
    r: [
      [0.12, 0.35, 0.5, 1],
      [0.5, 0.33, 0.9, 1],
      [0.28, 0, 0.66, 0.6],
    ],
  },
  'Half M Cookies': {
    img: 'cookie',
    base: 0.88,
    r: [
      [0.55, 0.15, 1, 0.6],
      [0.55, 0.45, 1, 1],
      [0, 0, 0.78, 1],
    ],
  },
};
// a dish's position seeds its random scatter
const SEED_ORDER = [...Object.keys(SALAD_PIECES), ...Object.keys(DESSERT_PIECES)];

// Builds one plate from its falling pieces: f = the figure, v = progress (0 to 1).
export function rain(f, v) {
  const im = f.querySelector('img'),
    nm = f.querySelector('figcaption').textContent,
    D = DESSERT_PIECES[nm];
  let k = f._r;
  if (!k) {
    const images = D ? [D.img] : SALAD_PIECES[nm];
    k = f._r = Array.from({ length: D ? 3 : 14 }, (_, j) => {
      const e = new Image();
      e.src = `images/pieces/${images[j % images.length]}.webp`;
      e.alt = '';
      e.className = 'pc';
      f.append(e);
      return e;
    });
    if (!D) {
      const b = document.createElement('i');
      b.className = 'bowl';
      f.insertBefore(b, im);
      f._b = b;
    }
    if (D)
      f._l = D.r.map((r) => {
        const c = im.cloneNode();
        c.alt = '';
        c.className = 'lay';
        c.setAttribute('aria-hidden', 'true');
        c.style.mask = `radial-gradient(ellipse ${(r[2] - r[0]) * 62}% ${(r[3] - r[1]) * 62}% at ${(r[0] + r[2]) * 50}% ${(r[1] + r[3]) * 50}%,#000 72%,#0000),radial-gradient(closest-side,#000 85%,#0000)`;
        c.style.maskComposite = 'intersect';
        f.insertBefore(c, im.nextSibling);
        return c;
      });
  }
  const left = f.closest('.s'),
    bw = im.offsetWidth,
    bh = im.offsetHeight,
    ox = im.offsetLeft,
    oy = im.offsetTop,
    n = k.length,
    sd = SEED_ORDER.indexOf(nm) * 40;
  if (D) {
    const done = v >= 0.92;
    im.style.clipPath = done ? '' : `inset(${D.base * 100}% 0 0 0)`;
    k.forEach((e, j) => {
      const r = D.r[j],
        z = sd + j,
        st = j * 0.27,
        t = clamp01((v - st) / 0.3),
        a = clamp01((v - st - 0.3) / 0.08),
        s = (r[2] - r[0]) * bw * 0.95,
        tx = ox + (bw * (r[0] + r[2])) / 2,
        ty = oy + (bh * (r[1] + Math.min(r[3], 0.8))) / 2,
        sx = ox + bw + 120 + rand(z + 0.2) * 120,
        sy = oy - 60 - rand(z + 0.3) * 50,
        x = sx + (tx - sx) * t,
        yy = sy + (ty - sy) * t * t;
      f._l[j].style.opacity = done ? 0 : a;
      e.style.opacity = t <= 0 ? 0 : 1 - a;
      e.style.width = s + 'px';
      e.style.transform = `translate(${x - s / 2}px,${yy - (e.offsetHeight || s) / 2}px) rotate(${(rand(z + 0.5) - 0.5) * 120 * (1 - t)}deg)`;
    });
    return;
  }
  const fl = clamp01(v / 0.92),
    bs = f._b.style;
  im.style.clipPath = fl >= 1 ? '' : `inset(${(1 - fl) * 56}% 0 0 0)`;
  bs.left = ox + bw * 0.05 + 'px';
  bs.top = oy + bh * 0.42 + 'px';
  bs.width = bw * 0.9 + 'px';
  bs.height = bh * 0.16 + 'px';
  bs.opacity = fl >= 1 ? 0 : 1;
  k.forEach((e, j) => {
    const z = sd + j,
      st = (j / n) * 0.62,
      du = 0.3,
      t = clamp01((v - st) / du),
      s = bh * (0.1 + 0.08 * rand(z + 0.1)),
      lv = clamp01((st + du) / 0.92),
      sx = left ? ox - 140 - rand(z + 0.2) * 160 : ox + bw + 140 + rand(z + 0.2) * 160,
      sy = oy - 40 - rand(z + 0.3) * 70,
      tx = ox + bw * (0.18 + 0.64 * rand(z + 0.4)),
      ty = oy + bh * (0.5 - 0.42 * lv),
      x = sx + (tx - sx) * t,
      yy = sy + (ty - sy) * t * t,
      o = t <= 0 ? 0 : t < 1 ? 1 : 1 - clamp01((v - st - du) / 0.12);
    e.style.opacity = o;
    e.style.width = s + 'px';
    e.style.transform = `translate(${x - s / 2}px,${yy - s / 2}px) rotate(${(rand(z + 0.5) - 0.5) * 720 * (1 - t)}deg)`;
  });
}
