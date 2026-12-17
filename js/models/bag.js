// Lines are stored as display text, e.g. "Huila beans 250 g × 2".
let items = [];
try {
  items = JSON.parse(localStorage.hm) || [];
} catch {
  // nothing saved yet, or storage is blocked
}

const save = () => {
  try {
    localStorage.hm = JSON.stringify(items);
  } catch {
    // storage is blocked: the bag lasts until the page closes
  }
};

export const getItems = () => [...items];

export const count = () => items.reduce((n, x) => n + +(x.match(/ × (\d+)$/)?.[1] || 1), 0);

export const addBeans = (name, size, quantity) => {
  items.push(`${name} beans ${size} × ${quantity}`);
  save();
};

export const addItem = (name, option) => {
  items.push(name + (option ? ` (${option})` : ''));
  save();
};

export const remove = (index) => {
  items.splice(index, 1);
  save();
};
