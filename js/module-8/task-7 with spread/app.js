'use strict';

/*
 * У Sunny Coffee різні меню — масиви позицій, де кожна позиція має name і price.
 * Функцію getPriceRange уже оголошено — стрілкова, приймає одне меню.
 * Допиши її тіло так, щоб вона повертала обʼєкт із двома властивостями:
 *   minPrice — найдешевша ціна в меню, maxPrice — найдорожча.
 * Виклики getPriceRange для двох меню вже написані нижче — результат зʼявиться в консолі.
 */

const coffeeMenu = [
  { name: 'Latte', price: 85 },
  { name: 'Espresso', price: 60 },
  { name: 'Cappuccino', price: 75 },
  { name: 'Mocha', price: 95 },
];

const teaMenu = [
  { name: 'Green Tea', price: 50 },
  { name: 'Chai', price: 70 },
  { name: 'Matcha', price: 90 },
];

const getPriceRange = menu => {
  const prices = menu.map(menuItem => menuItem.price);
  return {
    minPrice: Math.min(...prices),
    maxPrice: Math.max(...prices),
  };
};

console.log(getPriceRange(coffeeMenu));
console.log(getPriceRange(teaMenu));
