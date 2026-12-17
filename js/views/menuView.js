import { $, $$ } from '../utils.js';

export const isOpen = () => !$('#menu').hidden;

export function open(kind) {
  const hot = kind == 'hot',
    swap = $('#mswap');
  $$('.mgrid').forEach((g) => (g.hidden = g.dataset.m != kind));
  $('#mh').textContent = hot ? 'Hot drinks' : 'Iced drinks';
  $('#ml').textContent = hot ? '03/01 / Hot drinks' : '03/02 / Iced drinks';
  swap.dataset.m = hot ? 'iced' : 'hot';
  swap.textContent = hot ? 'Iced drinks ↗' : 'Hot drinks ↗';
  $('#menu').hidden = false;
  $('#menu').scrollTop = 0;
  document.documentElement.style.overflow = 'hidden';
  $('#mback').focus();
}

export function close() {
  $('#menu').hidden = true;
  document.documentElement.style.overflow = '';
}
