import { $, $$, clamp01 } from '../utils.js';
import { layoutStream, pour } from '../views/streamView.js';
import { fillWord } from '../views/wordView.js';
import { rain } from '../views/sideDishView.js';

const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
let end, // scroll position where the first stream reaches DRINKS
  stream = 0.3,
  sideStream = 0,
  visible = false,
  flowTime = 0,
  lastScroll = -1e9,
  lastFrame = 0,
  queued = 0;

function draw() {
  if (end === undefined) return;
  const y = scrollY,
    H = innerHeight,
    maxScroll = document.documentElement.scrollHeight - H - 2;
  stream = 0.3 + clamp01(y / end) * 1.3;
  fillWord('', still ? 1 : clamp01((stream - 1) / 0.6), y, 270);

  const top = $('#splash').getBoundingClientRect().top + y,
    s1 = Math.min(top - H * 0.3, maxScroll),
    s0 = Math.min(Math.max(top - H * 0.85, end + H * 0.15), s1 - H * 0.25);
  sideStream = still ? 0 : clamp01((y - end) / Math.max(1, s0 - end));
  fillWord('2', still ? 1 : clamp01((y - s0) / (s1 - s0)), y, 177, 985);
  visible = pour(y, stream, sideStream, flowTime);

  $$('.rail').forEach((r) => {
    const railTop = r.getBoundingClientRect().top + y,
      b = Math.min(railTop - H * 0.42, maxScroll),
      a = Math.min(railTop - H * 0.95, b - H * 0.35),
      p = still ? 1 : clamp01((y - a) / (b - a));
    r.querySelectorAll('figure').forEach((f, i) => rain(f, clamp01(p * 1.36 - i * 0.18)));
  });
}

const layout = () => {
  end = layoutStream();
  draw();
};

// the stream only flows while the page is being scrolled
function tick(now) {
  requestAnimationFrame(tick);
  if (now - lastScroll < 150 && visible && !document.hidden) {
    flowTime += Math.min(now - lastFrame, 50) / 1000;
    visible = pour(scrollY, stream, sideStream, flowTime);
  }
  lastFrame = now;
}

export function initScroll() {
  requestAnimationFrame(tick);
  addEventListener(
    'scroll',
    () => {
      lastScroll = performance.now();
      queued ||= requestAnimationFrame(() => {
        queued = 0;
        draw();
      });
    },
    { passive: true },
  );
  addEventListener('resize', layout);
  addEventListener('load', layout);
  document.fonts.ready.then(layout);
}
