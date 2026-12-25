// 3. Створи файл render-functions.js. Оголоси й експортуй у ньому дві стрілочні функції:
//  *    - renderProducts з параметром products: збирає для кожного товару елемент <li>
//  *      з текстом "TITLE: PRICE USD" і додає розмітку в кінець списку .product-list;
//  *    - showError з параметром message: записує message в елемент .error.

const productList = document.querySelector('.product-list');
const errorText = document.querySelector('.error');

export const renderProducts = products => {
  const markup = products
    .map(product => `<li>${product.title}: ${product.price} USD</li>`)
    .join(' ');
  productList.insertAdjacentHTML('beforeend', markup);
};

export const showError = message => {
  errorText.textContent = message;
};
