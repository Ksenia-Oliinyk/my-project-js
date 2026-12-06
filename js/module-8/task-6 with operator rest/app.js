'use strict';

/*
 * Оголоси функцію getReceiptTotal, яка рахує підсумок чека.
 * Перший параметр обовʼязковий — taxRate, ставка податку (наприклад, 0.1 означає 10%).
 * Далі функція отримує будь-яку кількість цін позицій: другу, третю і скільки завгодно —
 * усі їх треба зібрати в один масив.
 * 1. Оголоси змінну subtotal зі значенням 0.
 * 2. Перебери зібрані ціни циклом for...of і додай кожну до subtotal.
 * 3. Порахуй податок: subtotal * taxRate.
 * 4. Поверни суму subtotal і податку.
 */

const getReceiptTotal = (taxRate, ...prices) => {
  let subtotal = 0;

  for (const price of prices) {
    subtotal += price;
  }

  const tax = subtotal * taxRate;

  return subtotal + tax;
};

console.log(getReceiptTotal(0.1, 100, 200)); // 330
console.log(getReceiptTotal(0.2, 50, 75, 25)); // 180
console.log(getReceiptTotal(0.1, 85, 60, 75, 90)); // 341
