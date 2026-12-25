'use strict';

/*
 * Застосунок-планувальник показує список справ: треба отримати з сервера список справ
 * і вивести їх у консоль із позначкою виконання.
 * 1. Імпортуй axios.
 * 2. Зроби запит axios.get за адресою https://dummyjson.com/todos.
 * 3. У then виведи в консоль код відповіді у форматі "Status: STATUS".
 * 4. Масив справ лежить у response.data, у властивості todos. Для кожної справи
 *    виведи рядок "[x] TODO", якщо completed дорівнює true, або "[ ] TODO", якщо false.
 * 5. У catch виведи помилку в консоль.
 */
import axios from 'axios';

axios
  .get('https://dummyjson.com/todos')
  .then(response => {
    console.log(`Status: ${response.status}`);
    response.data.todos.forEach(todo => {
      const mark = todo.completed ? '[x]' : '[ ]';
      console.log(`${mark} ${todo.todo}`);
    });
  })
  .catch(error => console.log(error));
