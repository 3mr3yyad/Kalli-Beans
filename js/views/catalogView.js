import { $ } from '../utils.js';
import { BEANS, DRINKS, SALADS, DESSERTS } from '../models/catalog.js';

const RIYAL = '<svg class="sar" role="img" aria-label="Saudi riyals"><use href="#sar"/></svg>';

const beanCard = (b) =>
  `<article class="bag"><img src="${b.image}" alt="${b.name} coffee bag" width="347" height="365"><b>${b.name}</b><small>${b.origin}</small><button class="add" data-p="${b.name}">Shop now ↗</button></article>`;

const price = (p) => `<b class="pr">${p} ${RIYAL}</b>`;

const option = (group, value, label, i) =>
  `<label><input type="radio" name="${group}" value="${value}"${i ? '' : ' checked'}><span>${label}</span></label>`;

const addButton = (d) =>
  `<button class="add mb" data-n="${d.name}"${d.sizes || d.flavors ? ' data-pick' : ''}>Add to bag ↗</button>`;

const drinkCard = (d) => {
  const img = `<img src="${d.image}" alt="${d.name}" loading="lazy">`,
    title = `<h4>${d.name}</h4>`;
  if (d.sizes) {
    const sizes = d.sizes.map((s, i) =>
      option('es', s.name, `${s.name}<small>${s.price} ${RIYAL}</small>`, i),
    );
    return `<article class="mi">${img}${title}<fieldset class="fl es"><legend>Pick a size</legend>${sizes.join('')}</fieldset>${addButton(d)}</article>`;
  }
  if (d.flavors) {
    const flavors = d.flavors.map((f, i) => option('fl', f, f, i));
    return `<article class="mi wide">${img}<div>${title}${price(d.price)}<fieldset class="fl"><legend>Pick a flavor</legend>${flavors.join('')}</fieldset>${addButton(d)}</div></article>`;
  }
  return `<article class="mi">${img}${title}${price(d.price)}${addButton(d)}</article>`;
};

const sideCard = (s) =>
  `<figure><img src="${s.image}" alt="${s.name}"><figcaption>${s.name}</figcaption><button class="add" data-n="${s.name}">Add to bag</button></figure>`;

const fill = (selector, products, card) => ($(selector).innerHTML = products.map(card).join(''));

export function renderCatalog() {
  fill('.bags', BEANS, beanCard);
  fill('.mgrid[data-m=hot]', DRINKS.hot, drinkCard);
  fill('.mgrid[data-m=iced]', DRINKS.iced, drinkCard);
  fill('.rail.s', SALADS, sideCard);
  fill('.rail.d', DESSERTS, sideCard);
}
