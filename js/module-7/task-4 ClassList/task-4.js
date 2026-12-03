'use strict';

/*
 * У меню Sunny Coffee є картка напою з прихованим бейджем знижки.
 * 1. Знайди картку за класом .card.
 * 2. Якщо картка ще не має класу "featured", додай його, щоб виділити напій дня.
 * 3. Знайди бейдж за класом .badge і прибери з нього клас "hidden", щоб показати його.
 */

// Твій код тут
const card = document.querySelector('.card');
console.log(card.classList.contains('featured'));

if (!card.classList.contains('featured')) {
  card.classList.add('fearured');
}

const badge = document.querySelector('.badge');
badge.classList.remove('hidden');
