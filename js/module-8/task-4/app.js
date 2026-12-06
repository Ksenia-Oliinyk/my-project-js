'use strict';

/*
 * У SmileCare для запису формують чек. Функцію getReceipt вже оголошено —
 * стрілкова, приймає один обʼєкт запису. Тобі лишилось деструктуризувати
 * параметр у сигнатурі й дописати тіло.
 * 1. У сигнатурі getReceipt деструктуризуй параметр: дістань service, price,
 *    sessions і paid. Для sessions задай значення за замовчуванням 1 —
 *    не в кожному записі воно вказане.
 * 2. Порахуй total як price, помножену на sessions.
 * 3. Визнач status: 'paid', якщо paid дорівнює true, інакше 'due'.
 * 4. Поверни рядок у форматі "SERVICE: TOTAL credits (STATUS)".
 * Виклики getReceipt для обох записів уже написані нижче — результат зʼявиться в консолі.
 */

const firstVisit = { service: 'Cleaning', price: 500, paid: true };
const secondVisit = {
  service: 'Whitening',
  price: 800,
  sessions: 3,
  paid: false,
};

const getReceipt = ({ service, price, paid, sessions = 1 }) => {
  const total = price * sessions;
  const status = paid ? 'paid' : 'due';
  return `${service}: ${total} credits (${status})`;
};

console.log(getReceipt(firstVisit));
console.log(getReceipt(secondVisit));
