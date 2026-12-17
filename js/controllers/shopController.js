import { $ } from '../utils.js';
import { BEANS, search } from '../models/catalog.js';
import * as bag from '../models/bag.js';
import * as view from '../views/shopView.js';
import { openMenu } from './menuController.js';

const bagChanged = () => view.renderCount(bag.count());

const openSearch = () =>
  view.showSearch((query) =>
    view.renderResults(query, search(query), (result) => {
      view.closeDialog();
      if (result.menu) openMenu(result.menu, $(`.xp[data-m=${result.menu}]`));
      view.scrollToProduct(result.name);
    }),
  );

function onClick(e) {
  const menuButton =
    e.target.closest('button[data-m]') || e.target.closest('.drink .shot')?.parentNode.querySelector('.xp');
  if (menuButton) return openMenu(menuButton.dataset.m, menuButton);

  const t = e.target.closest('button,a,label') || e.target.closest('.bag')?.querySelector('[data-p]');
  if (!t) return;
  const d = t.dataset;

  if (d.s) return view.slideBeans(+d.s);

  if (t.id == 'burger') view.toggleNav();
  else if (t.closest('#links')) view.closeNav();

  if (d.p) view.showBean(BEANS.find((b) => b.name == d.p));
  if (d.q) view.setQuantity(Math.max(1, Math.min(20, view.quantity() + +d.q)));
  if (t.id == 'addp') {
    bag.addBeans(d.nm, view.selectedSize(), view.quantity());
    bagChanged();
    t.textContent = 'Added to bag ✓';
  }
  if (d.n) {
    bag.addItem(d.n, d.pick != null && t.closest('.mi').querySelector('input:checked').value);
    bagChanged();
    t.textContent = 'Added to bag';
  }
  if (d.del) {
    bag.remove(+d.del);
    bagChanged();
    view.showBag(bag.getItems());
  }
  if (t.id == 'cart' || t.id == 'mcart') view.showBag(bag.getItems());
  if (t.id == 'acct') view.showAccount();
  if (t.id == 'find') openSearch();
  if (d.r) {
    const group = t.closest('.group');
    if (group) view.rotateRail(group.querySelector('.rail'), +d.r);
    else view.zoomDrink(t.closest('.drink'), +d.r);
  }
}

export function initShop() {
  bagChanged();
  document.addEventListener('click', onClick);
  $('.bags').addEventListener('scroll', view.renderSliderDots, { passive: true });
}
