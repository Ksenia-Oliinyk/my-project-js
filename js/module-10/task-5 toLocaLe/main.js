'use strict';
/*
 * Клініка SmileCare записує, коли пацієнт зареєструвався на рецепції, і показує це повідомленням.
 * 1. Оголоси стрілочну функцію formatCheckIn, яка приймає дату date.
 * 2. У formatCheckIn запиши в змінну dateText дату через toLocaleDateString('uk-UA').
 * 3. Запиши в змінну timeText час через toLocaleTimeString('uk-UA').
 * 4. Поверни рядок "Пацієнт зареєструвався 16.03.2030 о 09:05:07", де замість дати й часу —
 *    dateText і timeText.
 */

const formatCheckIn = date => {
  const dateText = date.toLocaleDateString('uk-UA');
  const timeText = date.toLocaleTimeString('uk-UA');

  return `Пацієнт зареєструвався ${dateText} о ${timeText}`;
};

console.log(formatCheckIn(new Date('2030-03-16T09:05:07')));
// Пацієнт зареєструвався 16.03.2030 о 09:05:07

console.log(formatCheckIn(new Date('2030-04-02T14:30:00')));
// Пацієнт зареєструвався 02.04.2030 о 14:30:00
