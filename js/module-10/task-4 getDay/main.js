'use strick';

/*
 * Кавʼярня Sunny Coffee приймає онлайн-замовлення щодня з 8:00 до 20:00, крім неділі.
 * 1. Оголоси стрілочну функцію checkOrderTime, яка приймає дату date.
 * 2. У checkOrderTime запиши в змінну weekDay день тижня через getDay(),
 *    а в змінну hours — годину через getHours().
 * 3. Якщо weekDay дорівнює 0 (неділя), поверни рядок "Неділя — кавʼярня зачинена".
 * 4. Якщо hours менше 8 або більше чи дорівнює 20, поверни рядок "Поза робочими годинами".
 * 5. В усіх інших випадках поверни рядок "Замовлення прийнято".
 */

const checkOrderTime = date => {
  const weekDay = date.getDay();
  const hours = date.getHours();

  if (weekDay === 0) {
    return 'Неділя — кавʼярня зачинена';
  }

  if (hours < 8 || hours >= 20) {
    return 'Поза робочими годинами';
  }

  return 'Замовлення прийнято';
};

console.log(checkOrderTime(new Date('2030-03-16T10:00:00'))); // Замовлення прийнято
console.log(checkOrderTime(new Date('2030-03-17T10:00:00'))); // Неділя — кавʼярня зачинена
console.log(checkOrderTime(new Date('2030-03-18T21:30:00'))); // Поза робочими годинами
