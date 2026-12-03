'use strict';

/*
 * На сторінці SmileCare є форма запису на прийом і порожній рядок для підтвердження.
 * 1. Знайди форму за класом .booking і рядок підтвердження за класом .result.
 * 2. Додай формі слухача події submit і скасуй перезавантаження сторінки.
 * 3. Через FormData зчитай значення полів fullName та email.
 * 4. Виведи в .result підтвердження, наприклад:
 *    "Appointment for {fullName} is booked. A reminder was sent to {email}".
 * 5. Очисти форму методом reset.
 */

// Твій код тут
const bookingForm = document.querySelector('.booking');
const result = document.querySelector('.result');

bookingForm.addEventListener('submit', event => {
  event.preventDefault();

  const formData = new FormData(event.target);
  const fullName = formData.get('fullName');
  const email = formData.get('email');

  result.textContent = `Appointment for ${fullName} is booked. A reminder was sent to ${email}`;

  event.target.reset();
});
