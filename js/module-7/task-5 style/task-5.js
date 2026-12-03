'use strict';

/*
 * На сторінці SmileCare є смужка завантаженості клініки: підпис і порожня шкала.
 * 1. Оголоси змінну percent зі значенням завантаженості 65.
 * 2. Знайди заповнення шкали за класом .bar-fill і задай його ширину рівною percent у відсотках.
 * 3. Знайди підпис за класом .bar-label і виведи в ньому значення percent у відсотках.
 */

// Твій код тут
const percent = 65;

const barFill = document.querySelector('.bar-fill');
barFill.style.width = `${percent}%`;

const barlabel = document.querySelector('.bar-label');
barlabel.textContent = `${percent}%`;
