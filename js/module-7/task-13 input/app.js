'use strict';

/*
 * У Sunny Coffee для стаканчика збирають код-підпис: звертання + ім'я через дефіси.
 * Звертання беруть із select, ім'я — з текстового поля.
 * 1. Знайди select .title, поле .name і рядок .preview.
 * 2. Напиши функцію updatePreview: візьми звертання з value select, а ім'я з поля
 *    зроби малими літерами (toLowerCase) і заміни пробіли на дефіси через split і join.
 *    Виведи в .preview рядок "{звертання}-{ім'я}".
 * 3. Виклич updatePreview на подію change для select.
 * 4. Виклич updatePreview на подію input для поля імені.
 */

// Твій код тут
const titleSelect = document.querySelector('.title');
const nameInput = document.querySelector('.name');
const preview = document.querySelector('.preview');

const updatePreview = () => {
  const title = titleSelect.value;
  const name = nameInput.value.toLowerCase().split(' ').join('-');
  preview.textContent = `${title}-${name}`;
};

titleSelect.addEventListener('change', updatePreview);
nameInput.addEventListener('input', updatePreview);
