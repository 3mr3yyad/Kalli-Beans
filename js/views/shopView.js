import { $, $$ } from '../utils.js';
import { BEAN_SIZES, DEFAULT_BEAN_SIZE } from '../models/catalog.js';

const showDialog = (html) => {
  $('#body').innerHTML = html;
  $('#dlg').open || $('#dlg').showModal();
};

export const closeDialog = () => $('#dlg').close();

export const renderCount = (n) => ($('#n').textContent = $('#mn').textContent = n);

export const toggleNav = () => $('#links').classList.toggle('on');
export const closeNav = () => $('#links').classList.remove('on');

export const showBag = (items) =>
  showDialog(
    '<h2>Your bag</h2>' +
      (items.map((x, i) => `<p>${x} <button data-del="${i}">Remove</button></p>`).join('') ||
        '<p>Your bag is empty. Add beans, drinks or food.</p>') +
      '<p>Online checkout is not connected yet.</p>',
  );

export const showAccount = () =>
  showDialog(
    '<h2>Account</h2><p>Sign-in needs Half Million’s customer system, which is not connected yet.</p>',
  );

export const showBean = (bean) =>
  showDialog(
    `<div class="pd"><img src="${bean.image}" alt="${bean.name} coffee bag"><div><small>${bean.origin}</small><h2>${bean.name}</h2><p>Single origin, roasted by Half Million.</p><p class="lb" id="szl">Size</p><div class="sz" role="radiogroup" aria-labelledby="szl">${BEAN_SIZES.map((v) => `<label><input type="radio" name="sz" value="${v}"${v == DEFAULT_BEAN_SIZE ? ' checked' : ''}><span>${v}</span></label>`).join('')}</div><p class="lb">Bags</p><div class="qty"><button data-q="-1" aria-label="One bag less">−</button><output id="qn" aria-live="polite">1</output><button data-q="1" aria-label="One bag more">+</button></div><button class="cta" id="addp" data-nm="${bean.name}">Add to bag</button></div></div>`,
  );

export const selectedSize = () => $('.sz input:checked').value;
export const quantity = () => +$('#qn').textContent;
export const setQuantity = (n) => ($('#qn').textContent = n);

export function showSearch(onInput) {
  showDialog('<h2>Search</h2><input id="q" placeholder="Try brazil or salad"><div id="res"></div>');
  $('#q').oninput = (e) => onInput(e.target.value);
}

export function renderResults(query, results, onPick) {
  $('#res').replaceChildren(
    ...results.map((r) => {
      const b = document.createElement('button');
      b.textContent = r.name + ' ↗';
      b.style.display = 'block';
      b.onclick = () => onPick(r);
      return b;
    }),
  );
  if (query && !results.length) $('#res').textContent = 'No matches. Try another word.';
}

export const scrollToProduct = (name) =>
  $$('.bag b,figcaption,.drink h3,.mi h4')
    .find((e) => e.textContent == name)
    .scrollIntoView({ block: 'center' });

export function slideBeans(step) {
  const b = $('.bags'),
    w = b.clientWidth,
    k = Math.max(0, Math.min(b.children.length - 1, Math.round(b.scrollLeft / w) + step));
  b.scrollTo({ left: k * w, behavior: 'smooth' });
}

export function renderSliderDots() {
  const b = $('.bags'),
    k = Math.round(b.scrollLeft / b.clientWidth);
  $$('.sl i').forEach((x, i) => x.classList.toggle('on', i == k));
}

export const rotateRail = (rail, step) =>
  step > 0 ? rail.append(rail.firstElementChild) : rail.prepend(rail.lastElementChild);

// the drink photos show several cups: each step zooms in on another one
export function zoomDrink(card, step) {
  const img = card.querySelector('.shot img'),
    k = ((+card.dataset.k || 0) + step + 4) % 4;
  card.dataset.k = k;
  img.style.transformOrigin = ['', '18% 70%', '50% 70%', '82% 50%'][k] || '50% 50%';
  img.style.transform = k ? 'scale(1.8)' : '';
}
