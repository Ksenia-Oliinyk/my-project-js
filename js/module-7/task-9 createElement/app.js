'use strict';

/*
 * На сторінці SmileCare є порожній список послуг. Дано масив назв послуг.
 * 1. Знайди список за класом .services.
 * 2. Перебери масив послуг циклом for...of.
 * 3. Для кожної послуги створи елемент li через createElement, задай йому текст назви й додай клас "service".
 * 4. Додай кожен створений елемент у кінець списку.
 */

const services = [
  'Consultation',
  'Teeth cleaning',
  'Whitening',
  'Implantation',
];

// Твій код тут
const list = document.querySelector('.services');

for (const service of services) {
  const item = document.createElement('li');
  item.textContent = service;
  item.classList.add('service');
  list.append(item);
}
