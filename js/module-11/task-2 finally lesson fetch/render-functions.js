const recipeList = document.querySelector('.recipe-list');

export const renderRecipes = recipes => {
  const markup = recipes
    .map(
      recipe =>
        `<li><b>${recipe.name}</b> — ${recipe.cuisine}, ${recipe.difficulty}</li>`
    )
    .join('');
  recipeList.insertAdjacentHTML('beforeend', markup);
};
