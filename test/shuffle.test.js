import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadBank } from '../src/bank.js';
import { buildQuiz } from '../src/build.js';

const q = (id) => ({ id, topic: 'a', question: `q${id}`, answer: 'right', wrong: ['w1', 'w2', 'w3'] });
const bank = loadBank(Array.from({ length: 20 }, (_, i) => q(i + 1)));

test('the right answer is not always A', () => {
  const quiz = buildQuiz(bank, { count: 20 });
  assert.ok(quiz.some((item) => item.correct !== 0));
});

const orders = (quiz) => Object.fromEntries(quiz.map((item) => [item.question, item.choices.join()]));

test('the same number always gives the same order', () => {
  assert.deepEqual(orders(buildQuiz(bank, { count: 20, shuffle: 7 })), orders(buildQuiz(bank, { count: 20, shuffle: 7 })));
});

test('a different number gives a different order', () => {
  assert.notDeepEqual(orders(buildQuiz(bank, { count: 20, shuffle: 7 })), orders(buildQuiz(bank, { count: 20, shuffle: 8 })));
});

test('without a number, the order is that of number 1', () => {
  assert.deepEqual(orders(buildQuiz(bank, { count: 20 })), orders(buildQuiz(bank, { count: 20, shuffle: 1 })));
});

test('a question keeps its order whatever else is on the sheet', () => {
  const all = orders(buildQuiz(bank, { count: 20, shuffle: 3 }));
  const some = orders(buildQuiz(bank, { count: 5, shuffle: 3 }));
  for (const [question, order] of Object.entries(some)) assert.equal(order, all[question]);
});

test('the right answer is still marked after shuffling', () => {
  for (const item of buildQuiz(bank, { count: 20, shuffle: 5 })) assert.equal(item.choices[item.correct], 'right');
});
