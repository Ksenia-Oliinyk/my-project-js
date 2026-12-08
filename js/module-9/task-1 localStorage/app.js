'use strict';

/*
 * Поле для нікнейму має памʼятати введене значення після перезавантаження сторінки.
 * 1. Знайди інпут .nickname-input.
 * 2. Під час завантаження сторінки постав у поле збережене значення з localStorage
 *    за ключем "nickname"; якщо його немає — залиши поле порожнім.
 * 3. На подію "input" зберігай поточне значення поля в localStorage під тим самим ключем.
 */

const input = document.querySelector('.nickname-input');

const savedValue = localStorage.getItem('nickname');
if (savedValue) {
  input.value = savedValue;
}

input.addEventListener('input', event => {
  localStorage.setItem('nickname', event.target.value);
});
