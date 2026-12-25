/*
 * Інтернет-магазин показує каталог кухонних аксесуарів: по кліку треба отримати
 * з сервера 6 товарів за абеткою і показати їх списком, а якщо запит не вдасться —
 * повідомлення про помилку. Код розклади по трьох файлах.
 * 1. Створи файл products-api.js. Імпортуй у ньому axios і задай базову адресу
 *    https://dummyjson.com через axios.defaults.baseURL.
 * 2. У products-api.js оголоси й експортуй стрілочну функцію fetchKitchenProducts.
 *    Вона робить запит axios.get за відносним шляхом /products/category/kitchen-accessories,
 *    передає параметри обʼєктом params (limit — 6, sortBy — title, order — asc)
 *    і повертає проміс.
 * 3. Створи файл render-functions.js. Оголоси й експортуй у ньому дві стрілочні функції:
 *    - renderProducts з параметром products: збирає для кожного товару елемент <li>
 *      з текстом "TITLE: PRICE USD" і додає розмітку в кінець списку .product-list;
 *    - showError з параметром message: записує message в елемент .error.
 * 4. У main.js імпортуй функції з обох файлів. Додай кнопці .load-btn обробник кліка:
 *    виклич fetchKitchenProducts, а потім передай у renderProducts масив products
 *    із response.data.
 * 5. У catch виклич showError з текстом "Could not load products. Try again later."
 * 6. Заміни в products-api.js у шляху products на productz і натисни кнопку ще раз:
 *    на сторінці має зʼявитися повідомлення про помилку. Потім поверни правильний шлях.
 */

import axios from 'axios';

axios.defaults.baseURL = 'https://dummyjson.com';

export const fetchKitchenProducts = () => {
  return axios.get('/products/category/kitchen-accessories', {
    params: {
      limit: 6,
      sortBy: 'price',
      order: 'asc',
    },
  });
};
