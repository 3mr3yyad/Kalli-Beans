export const $ = (q) => document.querySelector(q);
export const $$ = (q) => [...document.querySelectorAll(q)];
export const clamp01 = (v) => Math.max(0, Math.min(1, v));

// stable pseudo-random number in [0, 1) for a given seed
export const rand = (n) => {
  const x = Math.sin(n * 127.1) * 43758.5453;
  return x - Math.floor(x);
};
