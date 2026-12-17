import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { BEANS, DRINKS, SALADS, DESSERTS, search } from '../js/models/catalog.js';

globalThis.localStorage = { hm: JSON.stringify(['Latte']) };
const bag = await import('../js/models/bag.js');

test('bag restores, counts quantities, removes and saves', () => {
  assert.equal(bag.count(), 1);
  bag.addBeans('Huila', '250 g', 3);
  bag.addItem('Espresso', 'Double');
  bag.addItem('Mocha');
  assert.deepEqual(bag.getItems(), ['Latte', 'Huila beans 250 g × 3', 'Espresso (Double)', 'Mocha']);
  assert.equal(bag.count(), 6);
  bag.remove(1);
  assert.equal(bag.count(), 3);
  assert.deepEqual(JSON.parse(localStorage.hm), bag.getItems());
});

test('search matches names and bean origins', () => {
  const names = (q) => search(q).map((p) => p.name);
  assert.deepEqual(names('BRAZIL'), ['Sol de Minas']);
  assert.deepEqual(names('salad'), ['Kale salad', 'Crunchy salad', 'Caesar salad']);
  assert.equal(search('mocha')[0].menu, 'hot');
  assert.deepEqual(names(''), []);
});

test('every product image exists', () => {
  for (const p of [...BEANS, ...DRINKS.hot, ...DRINKS.iced, ...SALADS, ...DESSERTS])
    assert.ok(existsSync(new URL('../' + p.image, import.meta.url)), p.image);
});
