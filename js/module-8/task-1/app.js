'use strict';

/*
 * У Sunny Coffee рахуємо чайові. Користувач вводить суму рахунку в поле .bill
 * і обирає відсоток чайових, клікнувши одну з кнопок у контейнері .tips.
 * Результат показуємо в елементі .result. Кліки по кнопках обробляємо делегуванням —
 * одним обробником на контейнері.
 * 1. Знайди поле .bill, контейнер .tips і елемент .result.
 * 2. Повісь на контейнер .tips обробник кліка.
 * 3. Клік може влучити між кнопками. Тому через event.target перевір: якщо в елемента,
 *    по якому клікнули, є клас "tip" — це кнопка відсотка.
 * 4. Якщо клікнули по кнопці:
 *    - дістань відсоток із тексту кнопки. Текст кнопки — рядок на кшталт "10%".
 *      Скористайся функцією Number.parseInt: вона зчитує число з початку рядка
 *      й ігнорує все, що йде далі, тож із "10%" отримаєш число 10.
 *    - дістань суму рахунку з поля .bill і перетвори на число;
 *    - порахуй суму до сплати: рахунок плюс чайові, і округли через Math.round;
 *    - виведи в .result у форматі "Total: СУМА credits".
 */

// Твій код тут

const inputBill = document.querySelector('.bill');
const tipsContainer = document.querySelector('.tips');
const result = document.querySelector('.result');

tipsContainer.addEventListener('click', event => {
  if (event.target.classList.contains('tip')) {
    const percent = Number.parseInt(event.target.textContent);
    const bill = Number(inputBill.value);
    const total = Math.round(bill + (bill * percent) / 100);

    result.textContent = `Total: ${total} credits`;
  }
});
