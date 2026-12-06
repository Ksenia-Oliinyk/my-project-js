'use strict';

/*
 * У конструкторі тестів є налаштування за замовчуванням defaultSettings.
 * Під час створення тесту частину з них перевизначають — це overrideSettings.
 * 1. Через spread склади finalSettings: візьми defaultSettings і поверх них накладай overrideSettings.
 * 2. Виведи finalSettings у консоль.
 */

const defaultSettings = {
  theme: 'light',
  public: true,
  withPassword: false,
  minNumberOfQuestions: 10,
  timePerQuestion: 60,
};

const overrideSettings = {
  public: false,
  withPassword: true,
  timePerQuestion: 30,
};

const finalSettings = { ...defaultSettings, ...overrideSettings };

console.log(finalSettings);
