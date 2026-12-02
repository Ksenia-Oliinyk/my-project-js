'use strict';

/*
 * На сторінці Sunny Coffee є промо-банер: зображення всередині посилання.
 * 1. Знайди зображення за класом .promo.
 * 2. Зміни його src на "https://picsum.photos/id/431/600/300" і alt на "Autumn coffee promo".
 * 3. Знайди посилання за класом .order і зміни його href на "https://sunny-coffee.example/menu".
 * 4. Виведи оновлений href посилання в консоль.
 */

// Твій код тут
const photo = document.querySelector('.promo');
photo.src = 'https://picsum.photos/id/431/600/300';
photo.alt = 'Autumn coffee promo';

const link = document.querySelector('.order');
link.href = 'https://sunny-coffee.example/menu';
console.log(link.href);
