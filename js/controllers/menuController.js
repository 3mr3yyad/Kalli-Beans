import { $ } from '../utils.js';
import * as menu from '../views/menuView.js';

// The menu overlay follows the URL: #menu-hot and #menu-iced open it, any other hash closes it.
let openedFrom = null;

const syncWithUrl = () => {
  const kind = (location.hash.match(/^#menu-(hot|iced)$/) || [])[1];
  if (kind) menu.open(kind);
  else if (menu.isOpen()) {
    menu.close();
    openedFrom && openedFrom.focus();
  }
};

export function openMenu(kind, trigger) {
  if (menu.isOpen()) history.replaceState('m', '', '#menu-' + kind);
  else {
    openedFrom = trigger;
    history.pushState('m', '', '#menu-' + kind);
  }
  syncWithUrl();
}

const closeMenu = () => {
  if (openedFrom && history.state == 'm') history.back();
  else {
    history.replaceState(null, '', location.pathname + location.search);
    syncWithUrl();
  }
};

export function initMenu() {
  syncWithUrl();
  addEventListener('hashchange', syncWithUrl);
  addEventListener('keydown', (e) => {
    if (e.key == 'Escape' && menu.isOpen()) closeMenu();
  });
  $('#mback').addEventListener('click', closeMenu);
}
