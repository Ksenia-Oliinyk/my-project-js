'use strict';

/*
 * На сторінці Sunny Coffee є кнопка й меню, яке спочатку приховане класом hidden.
 * 1. Знайди кнопку за класом .toggle і меню за класом .menu.
 * 2. Додай кнопці слухача події click.
 * 3. У обробнику перемикай на меню клас "hidden", щоб показувати й ховати його по кліку.
 */

// Твій код тут
const btn = document.querySelector('.toggle');
const menu = document.querySelector('.menu');

btn.addEventListener('click', () => {
  menu.classList.toggle('hidden');
});
