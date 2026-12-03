'use strict';

/*
 * У Sunny Coffee клієнт обирає додатки до кави трьома кнопками: Milk, Sugar, Cinnamon.
 * Клік по кнопці вмикає додаток (підсвічує), повторний клік — вимикає.
 * 1. Оголоси один обробник, який через event.target перемикає клас "selected"
 *    на кнопці, де сталася подія.
 * 2. Знайди кнопки за класами .addon-milk, .addon-sugar і .addon-cinnamon.
 * 3. Додай кожній кнопці цей самий обробник на подію click.
 */

// Твій код тут
const milkBtn = document.querySelector('.addon-milk');
const sugarBtn = document.querySelector('.addon-sugar');
const cinnamonBtn = document.querySelector('.addon-cinnamon');

const toggleSelected = event => {
  event.target.classList.toggle('selected');
};

milkBtn.addEventListener('click', toggleSelected);
sugarBtn.addEventListener('click', toggleSelected);
cinnamonBtn.addEventListener('click', toggleSelected);
