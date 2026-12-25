'use strict';
/*
 * Сайт рецептів показує картку страви: треба отримати з сервера DummyJSON рецепт
 * за його id і вивести в консоль назву, кухню та загальний час приготування.
 * 1. Зроби запит через fetch за адресою https://dummyjson.com/recipes/ + recipeId.
 *    Збери адресу шаблонним рядком.
 * 2. У першому then перевір response.ok: якщо запит не вдався, кинь помилку
 *    з текстом "HTTP error! Status: STATUS", інакше поверни response.json().
 * 3. У другому then порахуй загальний час: prepTimeMinutes + cookTimeMinutes.
 * 4. Виведи в консоль рядок у форматі "NAME (CUISINE): TOTAL min".
 * 5. У catch виведи помилку в консоль.
 * 6. Зміни recipeId на 9999 і перевір, що тепер спрацьовує catch.
 */

const recipeId = 9999;

fetch(`https://dummyjson.com/recipes/${recipeId}`)
  .then(response => {
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    return response.json();
  })
  .then(data => {
    console.log(data);
    const time = data.prepTimeMinutes + data.cookTimeMinutes;
    console.log(`${data.name} (${data.cuisine}): ${time} min`);
  })
  .catch(error => {
    console.log(error);
  });
