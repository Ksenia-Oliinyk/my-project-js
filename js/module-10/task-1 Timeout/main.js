'use strict';

/*
 * Кавомашина Sunny Coffee готує капучино 5 секунд. Поки напій не готовий, приготування можна скасувати.
 * 1. Знайди кнопки .brew-btn і .cancel-btn та абзац .status, збережи кожен у свою змінну.
 * 2. Оголоси змінну timerId без значення. У ній зберігатимеш id таймера.
 * 3. Додай кнопці .brew-btn обробник кліку. У ньому:
 *    - заблокуй .brew-btn і розблокуй .cancel-btn через властивість disabled;
 *    - напиши в статус "Готую капучино…";
 *    - запусти setTimeout із затримкою BREW_TIME і збережи його id в timerId.
 * 4. У callback таймера:
 *    - напиши в статус "Капучино готове ☕";
 *    - розблокуй .brew-btn і заблокуй .cancel-btn.
 * 5. Додай кнопці .cancel-btn обробник кліку. У ньому:
 *    - скасуй таймер через clearTimeout(timerId);
 *    - напиши в статус "Приготування скасовано";
 *    - розблокуй .brew-btn і заблокуй .cancel-btn.
 */

const BREW_TIME = 2000;

// Твій код тут
const brewBtn = document.querySelector('.brew-btn');
const cancelBtn = document.querySelector('.cancel-btn');
const statusText = document.querySelector('.status');

let timerId;

brewBtn.addEventListener('click', () => {
  brewBtn.disabled = true;
  cancelBtn.disabled = false;
  statusText.textContent = 'Готую капучино…';

  timerId = setTimeout(() => {
    statusText.textContent = 'Капучино готове ☕';
    brewBtn.disabled = false;
    cancelBtn.disabled = true;
  }, BREW_TIME);
});

cancelBtn.addEventListener('click', () => {
  clearTimeout(timerId);
  statusText.textContent = 'Приготування скасовано';
  brewBtn.disabled = false;
  cancelBtn.disabled = true;
});
