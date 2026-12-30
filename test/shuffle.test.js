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
