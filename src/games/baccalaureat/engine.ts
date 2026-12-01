import { categories, normalize, type Category } from './data';

export const ROUNDS = 3;
export const ROUND_SECONDS = 60;
export const POINTS_PER_ANSWER = 10;

const firstLetter = (text: string) => normalize(text).charAt(0);

/** Lettres jouables : chaque catégorie doit proposer au moins 2 réponses valides. */
export const playableLetters = (cats: Category[] = categories) =>
  'abcdefghijklmnopqrstuvwxyz'.split('').filter(l => cats.every(c => c.answers.filter(a => firstLetter(a) === l).length >= 2));

/** Tire `count` lettres distinctes. */
export function pickLetters(count: number, rnd: () => number = Math.random, cats: Category[] = categories) {
  const pool = playableLetters(cats);
  for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [pool[i], pool[j]] = [pool[j]!, pool[i]!]; }
  return pool.slice(0, count);
}

export type Verdict = 'empty' | 'wrong-letter' | 'unknown' | 'valid';

export function checkAnswer(category: Category, letter: string, input: string): Verdict {
  const n = normalize(input);
  if (!n) return 'empty';
  if (n.charAt(0) !== letter) return 'wrong-letter';
  return category.answers.some(a => normalize(a) === n) ? 'valid' : 'unknown';
}

export type RoundResult = { letter: string; verdicts: Record<string, Verdict>; valid: number; points: number; bonus: number };

/** Score d'une manche : 10 points par réponse valide, plus les secondes restantes si les 5 catégories sont justes. */
export function scoreRound(letter: string, answers: Record<string, string>, secondsLeft: number, cats: Category[] = categories): RoundResult {
  const verdicts: Record<string, Verdict> = {};
  let valid = 0;
  for (const c of cats) { const v = checkAnswer(c, letter, answers[c.id] ?? ''); verdicts[c.id] = v; if (v === 'valid') valid++; }
  const bonus = valid === cats.length ? Math.max(0, Math.floor(secondsLeft)) : 0;
  return { letter, verdicts, valid, points: valid * POINTS_PER_ANSWER + bonus, bonus };
}

/** Quelques exemples de réponses possibles pour la correction. */
export const examples = (category: Category, letter: string, n = 3) =>
  category.answers.filter(a => firstLetter(a) === letter).slice(0, n);
