'use strict';

/*
 * На сторінці SmileCare є лічильник пацієнтів у черзі.
 * Керувати ним треба стрілками на клавіатурі.
 * 1. Знайди лічильник за класом .counter і оголоси змінну count зі значенням 0.
 * 2. Додай на document слухача події keydown.
 * 3. Якщо натиснута ArrowUp (event.key) — збільш count на 1 і онови текст лічильника.
 * 4. Якщо натиснута ArrowDown — зменш count на 1 і онови текст лічильника.
 */

// Твій код тут
const counter = document.querySelector('.counter');
let count = 0;

document.addEventListener('keydown', event => {
  if (event.key === 'ArrowUp') {
    count += 1;
    counter.textContent = count;
  }

  if (event.key === 'ArrowDown' && count >= 1) {
    count -= 1;
    counter.textContent = count;
  }
});
