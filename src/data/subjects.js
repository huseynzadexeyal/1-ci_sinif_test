import bank from './bank.json';

/** Number of questions in one set. */
export const SET_SIZE = 20;

/** Option letters shown on the answer buttons. */
export const LETTERS = ['A', 'B', 'C'];

/**
 * Subject metadata. Each question in bank.json is [text, [3 options], correctIndex].
 */
export const SUBJECTS = {
  az: { name: 'Azərbaycan dili', icon: 'Əə', color: '#e8452c', questions: bank.az },
  en: { name: 'İngilis dili', icon: 'Ab', color: '#2f6bff', questions: bank.en },
  math: { name: 'Riyaziyyat', icon: '1+2', color: '#e39a00', questions: bank.math },
};

export const SUBJECT_KEYS = Object.keys(SUBJECTS);

export const TOTAL_QUESTIONS = SUBJECT_KEYS.reduce(
  (sum, key) => sum + SUBJECTS[key].questions.length,
  0,
);

/** How many sets a subject has (the last one may be shorter than SET_SIZE). */
export const setCount = (key) => Math.ceil(SUBJECTS[key].questions.length / SET_SIZE);

/**
 * Questions of one set, each with its subject key and 1-based number in the subject.
 * @returns {{subject: string, number: number, text: string, options: string[], answer: number}[]}
 */
export function getSet(key, setIndex) {
  const start = setIndex * SET_SIZE;
  return SUBJECTS[key].questions.slice(start, start + SET_SIZE).map(([text, options, answer], i) => ({
    subject: key,
    number: start + i + 1,
    text,
    options,
    answer,
  }));
}
