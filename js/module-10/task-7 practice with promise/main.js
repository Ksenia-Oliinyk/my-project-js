'use strict';

/*
 * Лабораторія SmileCare обробляє аналізи: результат приходить не одразу, а через якийсь час.
 * 1. Оголоси стрілочну функцію getLabResult, яка приймає один параметр — обʼєкт із властивостями
 *    result, delay та isReady. Діставай їх деструктуризацією, а для isReady задай значення
 *    за замовчуванням true.
 * 2. Усередині поверни новий Promise. У setTimeout через delay мілісекунд виклич resolve(result),
 *    якщо isReady дорівнює true, інакше — reject(result).
 * 3. До кожного виклику getLabResult нижче додай then() і catch(), які виводять значення в консоль.
 */

const getLabResult = ({ result, delay, isReady = true }) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (isReady) {
        resolve(result);
      } else {
        reject(result);
      }
    }, delay);
  });
};

getLabResult({ result: 'Blood test ready', delay: 1000 })
  .then(value => {
    console.log(value);
  })
  .catch(error => {
    console.log(error);
  });
// через 1 с: Blood test ready

getLabResult({ result: 'Sample rejected', delay: 2000, isReady: false })
  .then(value => {
    console.log(value);
  })
  .catch(error => {
    console.log(error);
  });
// через 2 с: Sample rejected
