/*
 * Форма коментаря до кави має памʼятати введене після перезавантаження сторінки.
 * 1. Знайди форму .coffee-form і поля .coffee-author та .coffee-comment.
 * 2. На подію "input" збери значення обох полів в обʼєкт { author, comment } і збережи
 *    його в localStorage за ключем "coffee-form". Обʼєкт напряму не зберегти, тож спершу
 *    перетвори його на JSON через JSON.stringify.
 * 3. Під час завантаження сторінки візьми збережене з localStorage за тим самим ключем
 *    і перетвори назад на обʼєкт через JSON.parse, а тоді постав значення в поля.
 *    Якщо збереженого ще немає — залиш поля порожніми.
 * 4. На submit: скасуй перезавантаження, виведи в консоль подяку з іменем,
 *    видали збережений обʼєкт (removeItem) і очисти форму (form.reset()).
 */

const form = document.querySelector('.coffee-form');
const authorInput = document.querySelector('.coffee-author');
const commentInput = document.querySelector('.coffee-comment');
const storageKey = 'coffee-form';

const savedState = localStorage.getItem(storageKey);
if (savedState) {
  const state = JSON.parse(savedState);
  authorInput.value = state.author;
  commentInput.value = state.comment;
}

form.addEventListener('input', () => {
  console.log(authorInput.value, commentInput.value);
  const formState = {
    author: authorInput.value,
    comment: commentInput.value,
  };

  localStorage.setItem(storageKey, JSON.stringify(formState));
});

form.addEventListener('submit', event => {
  event.preventDefault();
  console.log(`Thanks for your comment ${authorInput.value}`);
  localStorage.removeItem(storageKey);
  form.reset();
});
