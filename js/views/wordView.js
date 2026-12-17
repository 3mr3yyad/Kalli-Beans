import { $ } from '../utils.js';

// coffee rising inside a word: waves settle as it fills, crema on top with a lit meniscus, ripples where the stream lands (px)
export function fillWord(k, f, y, Hh, px = 50) {
  const top = Hh + 8 - (Hh - 20) * f,
    pr = f > 0 && f < 1 ? 1 : 0,
    wave = (x) =>
      top +
      (Math.sin(x / 70 + y / 40) * 5 + Math.sin(x / 23 - y / 25) * 1.5) * (1 - f * 0.8) +
      pr * 7 * Math.exp(-Math.abs(x - px) / 160) * Math.sin(Math.abs(x - px) / 13 - y / 9);
  const ln = [];
  for (let x = 0; x <= 1000; x += 10) ln.push([x, wave(x)]);
  const line = 'M' + ln.join(' L');
  $('#liq' + k).setAttribute('d', line + ` V${Hh + 10} H0Z`);
  $('#crema' + k).setAttribute(
    'd',
    line +
      ' L' +
      ln
        .reverse()
        .map(([x, v]) => x + ' ' + (v + 16 + Math.sin(x / 31 + y / 60) * 3))
        .join(' L') +
      'Z',
  );
  $('#mns' + k).setAttribute('d', line);
}
