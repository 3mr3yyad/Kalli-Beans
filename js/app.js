import { renderCatalog } from './views/catalogView.js';
import { initMenu } from './controllers/menuController.js';
import { initShop } from './controllers/shopController.js';
import { initScroll } from './controllers/scrollController.js';

renderCatalog();
initMenu();
initShop();
initScroll();
