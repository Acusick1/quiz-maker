import { pickQuestions } from './pick.js';
import { shuffle } from './shuffle.js';

const LETTERS = 'ABCDEF';

export function buildQuiz(bank, options) {
  return pickQuestions(bank, options).map((q, i) => {
    const choices = shuffle([q.answer, ...q.wrong.slice(0, LETTERS.length - 1)], options.shuffle ?? 1, q.id);
    return {
      number: i + 1,
      topic: q.topic,
      question: q.question,
      choices,
      correct: choices.indexOf(q.answer),
    };
  });
}

export const letter = (index) => LETTERS[index];
