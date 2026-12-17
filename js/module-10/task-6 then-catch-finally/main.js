'use strict';

/*
 * tableBooking — готовий проміс: Sunny Coffee бронює столик для гостя.
 * Через 2 секунди він або виконається (столик заброньовано), або відхилиться (вільних столиків немає).
 * 1. Додай до tableBooking метод then() і виведи в консоль значення, передане в resolve.
 * 2. Додай catch() і виведи в консоль значення, передане в reject.
 * 3. Додай finally() і виведи в консоль "Request processed".
 * 4. Запусти код з isAvailable = true, потім зміни на false і запусти ще раз.
 */

const isAvailable = true;

const tableBooking = new Promise((resolve, reject) => {
  setTimeout(() => {
    if (isAvailable) {
      resolve('Table booked for 19:00');
    } else {
      reject('No free tables');
    }
  }, 2000);
});

tableBooking
  .then(message => {
    console.log(message);
  })
  .catch(error => {
    console.log(error);
  })
  .finally(() => {
    console.log('Request processed');
  });
