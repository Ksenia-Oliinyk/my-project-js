'use strict';

/*
 * Гість за столиком кавʼярні Sunny Coffee кличе офіціанта кнопкою. Пейджер пікає кожні 2 секунди,
 * доки офіціант не відповість.
 * 1. Знайди кнопки .call-btn і .accept-btn та абзац .status, збережи кожен у свою змінну.
 * 2. Оголоси змінну intervalId без значення — у ній зберігатимеш id інтервалу.
 *    Оголоси змінну signalCount зі значенням 0 — вона рахуватиме сигнали пейджера.
 * 3. Додай кнопці .call-btn обробник кліку. У ньому:
 *    - заблокуй .call-btn і розблокуй .accept-btn через властивість disabled;
 *    - присвой signalCount значення 0, щоб новий виклик рахував сигнали заново;
 *    - запусти setInterval із затримкою SIGNAL_DELAY і збережи його id в intervalId.
 * 4. У callback інтервалу:
 *    - збільш signalCount на 1;
 *    - напиши в статус "🔔 Столик 5 кличе офіціанта (сигнал 3)", де замість 3 — signalCount.
 * 5. Додай кнопці .accept-btn обробник кліку. У ньому:
 *    - зупини інтервал через clearInterval(intervalId);
 *    - напиши в статус "Офіціант іде до столика 5";
 *    - розблокуй .call-btn і заблокуй .accept-btn.
 */

const SIGNAL_DELAY = 2000;

const callBtn = document.querySelector('.call-btn');
const acceptBtn = document.querySelector('.accept-btn');
const statusText = document.querySelector('.status');

let intervalId;
let signalCount = 0;

callBtn.addEventListener('click', () => {
  callBtn.disabled = true;
  acceptBtn.disabled = false;

  signalCount = 0;

  intervalId = setInterval(() => {
    signalCount += 1;
    statusText.textContent = `🔔 Столик 5 кличе офіціанта (сигнал ${signalCount})`;
  }, SIGNAL_DELAY);
});

acceptBtn.addEventListener('click', () => {
  clearInterval(intervalId);
  statusText.textContent = 'Офіціант іде до столика 5';
  callBtn.disabled = false;
  acceptBtn.disabled = true;
});
