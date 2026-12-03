'use strict';

/*
 * На сторінці Sunny Coffee є промо-банер і кнопка замовлення, поки що неактивна.
 * 1. Знайди зображення за класом .promo і виведи значення його атрибута alt у консоль.
 * 2. Задай атрибуту alt нове значення "Autumn coffee promo".
 * 3. Знайди кнопку за класом .order.
 * 4. Якщо кнопка має атрибут disabled, видали його, щоб зробити її активною.
 */

// Твій код тут
const banner = document.querySelector('.promo');
console.log(banner.getAttribute('alt'));
banner.setAttribute('alt', 'Autumn coffee promo');

const orderBtn = document.querySelector('.order');
const isBtnDisable = orderBtn.hasAttribute('disabled');

if (isBtnDisable) {
  orderBtn.removeAttribute('disabled');
}

console.der(orderBtn);
