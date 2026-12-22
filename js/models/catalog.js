export const BEAN_SIZES = ['100 g', '250 g', '500 g', '1 kg'];
export const DEFAULT_BEAN_SIZE = '250 g';

export const BEANS = [
  { name: 'Huila', origin: 'Colombian / Whole beans', image: 'images/beans/huila.webp' },
  { name: 'Sol de Minas', origin: 'Brazilian / Whole beans', image: 'images/beans/sol-de-minas.webp' },
  { name: 'Sidamo', origin: 'Ethiopian / Whole beans', image: 'images/beans/sidamo.webp' },
  { name: 'Banco Gotiti', origin: 'Ethiopian / Whole beans', image: 'images/beans/banco-gotiti.webp' },
];

// prices in Egyptian pounds
export const DRINKS = {
  hot: [
    {
      name: 'Espresso',
      image: 'images/drinks/espresso.webp',
      sizes: [
        { name: 'Single', price: 60 },
        { name: 'Double', price: 80 },
      ],
    },
    { name: 'Americano', price: 75, image: 'images/drinks/americano.webp' },
    { name: 'Cortado', price: 85, image: 'images/drinks/cortado.webp' },
    { name: 'Flat White', price: 100, image: 'images/drinks/flat-white.webp' },
    { name: 'Cappuccino', price: 95, image: 'images/drinks/cappuccino.webp' },
    { name: 'Latte', price: 100, image: 'images/drinks/latte.webp' },
    { name: 'Mocha', price: 115, image: 'images/drinks/mocha.webp' },
  ],
  iced: [
    { name: 'Iced Americano', price: 85, image: 'images/drinks/iced-americano.webp' },
    { name: 'Iced Latte', price: 110, image: 'images/drinks/iced-latte.webp' },
    { name: 'Iced Spanish Latte', price: 125, image: 'images/drinks/iced-spanish-latte.webp' },
    { name: 'Cold Brew', price: 110, image: 'images/drinks/cold-brew.webp' },
    {
      name: 'Iced Flavored Latte',
      price: 135,
      image: 'images/drinks/iced-flavored-latte.webp',
      flavors: [
        'Salted caramel',
        'Caramel macchiato',
        'Hazelnut',
        'Vanilla',
        'White mocha',
        'Dark mocha',
        'Lotus Biscoff',
        'Nutella',
        'Pistachio',
      ],
    },
  ],
};

export const SALADS = [
  { name: 'Kale salad', image: 'images/sides/kale-salad.webp' },
  { name: 'Crunchy salad', image: 'images/sides/crunchy-salad.webp' },
  { name: 'Caesar salad', image: 'images/sides/caesar-salad.webp' },
];

export const DESSERTS = [
  { name: 'Kalli Brownies', image: 'images/sides/brownies.webp' },
  { name: 'Kalli Caramel Bites', image: 'images/sides/caramel-bites.webp' },
  { name: 'Kalli Cookies', image: 'images/sides/cookies.webp' },
];

// `menu` marks entries that live inside the hot or iced menu overlay
const SEARCHABLE = [
  ...BEANS,
  { name: 'Hot drinks' },
  { name: 'Iced drinks' },
  ...DRINKS.hot.map((d) => ({ ...d, menu: 'hot' })),
  ...DRINKS.iced.map((d) => ({ ...d, menu: 'iced' })),
  ...SALADS,
  ...DESSERTS,
];

export const search = (query) => {
  const q = query.toLowerCase();
  return q ? SEARCHABLE.filter((p) => `${p.name} ${p.origin || ''}`.toLowerCase().includes(q)) : [];
};
