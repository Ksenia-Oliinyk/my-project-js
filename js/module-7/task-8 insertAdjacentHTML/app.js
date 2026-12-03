'use strict';

/*
 * Меню Sunny Coffee уже містить два напої. Дано масив нових напоїв.
 * 1. Знайди список меню за класом .menu.
 * 2. Через map перетвори масив нових напоїв на рядок розмітки <li>назва</li> і зведи його в один рядок через join.
 * 3. Додай цю розмітку в кінець списку через insertAdjacentHTML, не стираючи наявні напої.
 */

const newDrinks = ['Latte', 'Americano', 'Mocha'];

// Твій код тут
const listMenu = document.querySelector('.menu');

const markup = newDrinks.map(drink => `<li>${drink}</li>`).join('');
listMenu.insertAdjacentHTML('beforeend', markup);
