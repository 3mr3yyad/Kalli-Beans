# Kalli Beans

Website for Kalli Beans, an Egyptian coffee roastery. Scrolling pours beans from the grinder into espresso.
Visitors can browse beans, drinks, salads and desserts, search them and add items to a bag.

Plain HTML, CSS and JavaScript modules: no framework, no build step, no dependencies.
Checkout and sign-in are not connected yet.

## Run locally

JavaScript modules do not load from a double-clicked file, so serve the folder:

```sh
python -m http.server 8000
```

Then open http://localhost:8000. Any other static server works too.

## Test

Needs Node.js 22 or newer.

```sh
npm test
```

## Structure (MVC)

```
index.html            page shell
css/style.css
images/
js/
  app.js              starts everything
  utils.js            shared helpers
  models/             data and rules, no DOM access
    catalog.js        products, prices, search
    bag.js            bag contents, saved in localStorage
  views/              everything that draws to the page
    catalogView.js    product cards
    menuView.js       hot and iced drinks overlay
    shopView.js       dialogs, bag counter, sliders
    streamView.js     bean and coffee stream (canvas)
    wordView.js       coffee filling the big words
    sideDishView.js   falling salad and dessert pieces
  controllers/        turn user actions into model and view calls
    shopController.js clicks, bag, search
    menuController.js menu overlay and its URL
    scrollController.js scroll-driven animation
test/                 model tests
```

To change a product or price, edit `js/models/catalog.js`. A new salad or dessert also needs its falling
pieces listed in `js/views/sideDishView.js`.
