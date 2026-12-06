'use strict';

/*
 * У SmileCare візит на послугу описано обʼєктом visit. Дістань із нього дані
 * через деструктуризацію й порахуй вартість.
 * 1. Здеструктуризуй з обʼєкта visit властивості service, price і sessions.
 * 2. Порахуй загальну вартість: ціна за сеанс, помножена на кількість сеансів.
 * 3. Виведи в консоль рядок у форматі "SERVICE: TOTAL credits for N sessions".
 */

const visit = {
  service: 'Whitening',
  price: 800,
  sessions: 3,
};

// Твій код тут
const { service, price, sessions } = visit;

const total = price * sessions;

console.log(`${service}: ${total} credits for ${sessions} sessions`);
