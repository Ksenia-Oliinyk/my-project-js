'use strict';

/*
 * У firstGroupScores, secondGroupScores і thirdGroupScores зберігаються результати
 * тестування трьох груп.
 * 1. Через spread обʼєднай усі три масиви в один allScores — від першої групи до третьої.
 * 2. Знайди найвищий бал bestScore за допомогою Math.max() і spread на allScores.
 * 3. Знайди найнижчий бал worstScore за допомогою Math.min() і spread на allScores.
 * 4. Виведи bestScore і worstScore у консоль.
 */

const firstGroupScores = [64, 42, 93];
const secondGroupScores = [89, 14, 51, 26];
const thirdGroupScores = [29, 47, 18, 97, 81];

const allScores = [
  ...firstGroupScores,
  ...secondGroupScores,
  ...thirdGroupScores,
];

const bestScore = Math.max(...allScores);
const worstScore = Math.min(...allScores);

console.log(bestScore); // 97
console.log(worstScore); // 14
