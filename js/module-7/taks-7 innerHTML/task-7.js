'use strict';

/*
 * На сторінці SmileCare є порожній список послуг.
 * Дано масив назв послуг.
 * 1. Знайди список за класом .services.
 * 2. Через map перетвори масив на масив рядків <li>назва</li>, а через join зведи його в один рядок розмітки.
 * 3. Запиши отриману розмітку в innerHTML списку, щоб послуги зʼявились на сторінці.
 */

const services = [
  'Consultation',
  'Teeth cleaning',
  'Whitening',
  'Implantation',
];

// Твій код тут
const list = document.querySelector('.services');

const markup = services.map(service => `<li>${service}</li>`).join('');
list.innerHTML = markup;
