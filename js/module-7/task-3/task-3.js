'use strict';

/*
 * Віджет вільних слотів SmileCare показує заглушки, поки скрипт не заповнить його.
 * 1. Знайди заголовок за класом .widget-title і виведи його поточний текст у консоль.
 * 2. Зміни текст заголовка на "Available slots today".
 * 3. Знайди лічильник за класом .slots-count і зміни його текст на "5".
 */

// Твій код тут
const title = document.querySelector('.widget-title');
console.log(title.textContent);
title.textContent = 'Available slots today';

const slotsCount = document.querySelector('.slots-count');
slotsCount.textContent = 5;
