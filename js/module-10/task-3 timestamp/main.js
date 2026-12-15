'use strict';
/*
 * Клініка SmileCare рахує, скільки тривав прийом: від кліку «Почати прийом» до кліку
 * «Завершити прийом».
 * 1. Знайди кнопки .start-btn і .finish-btn та абзац .status, збережи кожен у свою змінну.
 * 2. Оголоси змінну startTime без значення — у ній зберігатимеш момент початку прийому.
 * 3. Додай кнопці .start-btn обробник кліку. У ньому:
 *    - запиши в startTime поточний час через Date.now();
 *    - заблокуй .start-btn і розблокуй .finish-btn через властивість disabled;
 *    - напиши в статус "Прийом триває…".
 * 4. Додай кнопці .finish-btn обробник кліку. У ньому:
 *    - запиши в змінну endTime поточний час через Date.now();
 *    - запиши в змінну duration різницю endTime і startTime — це тривалість у мілісекундах;
 *    - напиши в статус "Прийом тривав 4250 мс (4.25 с)", де замість 4250 — duration,
 *      а замість 4.25 — duration, поділене на 1000;
 *    - розблокуй .start-btn і заблокуй .finish-btn.
 */

// Твій код тут
const startBtn = document.querySelector('.start-btn');
const finishBtn = document.querySelector('.finish-btn');
const statusText = document.querySelector('.status');

let startTime;

startBtn.addEventListener('click', () => {
  startTime = Date.now();
  startBtn.disabled = true;
  finishBtn.disabled = false;
  statusText.textContent = 'Прийом триває…';
});

finishBtn.addEventListener('click', () => {
  const endTime = Date.now();
  const duration = endTime - startTime;
  statusText.textContent = `Прийом тривав ${duration} мс (${duration / 1000} с)`;
  startBtn.disabled = false;
  finishBtn.disabled = true;
});
