// Moteurs des petits jeux de mots et de calcul : Pendu, Anagrammes, Mémoire, Calcul mental. Logique pure, testable.
import { shuffle } from '../quiz/engine';
import { anagramWords, hangmanWords, lettersOf, memoryKinds, type Pair, type Word } from './wordbank';

const pick = (n: number, rnd: () => number) => Math.floor(rnd() * n);

// =========================== PENDU ===========================
export const HANGMAN_WORDS = 5;
export const HANGMAN_ERRORS = 7;
export const HANGMAN_BASE = 100;
export const HANGMAN_PER_LIFE = 25;
export const HANGMAN_MAX = HANGMAN_WORDS * (HANGMAN_BASE + HANGMAN_PER_LIFE * HANGMAN_ERRORS);
export type HangmanState = { words: Word[]; index: number; guessed: string[]; errors: number; results: ('won' | 'lost')[]; points: number };

export const newHangman = (rnd: () => number = Math.random): HangmanState => ({ words: shuffle(hangmanWords, rnd).slice(0, HANGMAN_WORDS), index: 0, guessed: [], errors: 0, results: [], points: 0 });
export const hangmanWord = (s: HangmanState) => s.words[s.index];
/** Le mot est-il entièrement trouvé ? */
export const hangmanFound = (s: HangmanState) => { const w = hangmanWord(s); return !!w && [...w.letters].every(l => s.guessed.includes(l)); };
export const hangmanDone = (s: HangmanState) => s.results.length === s.words.length;
/** Affichage : une entrée par caractère du mot ; les non-lettres (espaces, tirets, apostrophes) sont toujours visibles. */
export function hangmanMask(s: HangmanState, reveal = false) {
  const w = hangmanWord(s); if (!w) return [];
  return [...w.text].map(ch => { const L = lettersOf(ch); const isLetter = L.length === 1; return { ch, shown: !isLetter || s.guessed.includes(L) || reveal, isLetter }; });
}
/** Propose une lettre. Retourne 'hit', 'miss' ou 'repeat'. Clôt le mot si trouvé ou si les essais sont épuisés. */
export function guessLetter(s: HangmanState, letter: string): 'hit' | 'miss' | 'repeat' | 'over' {
  const w = hangmanWord(s); const L = lettersOf(letter);
  if (!w || L.length !== 1 || !/[A-Z]/.test(L) || s.results.length > s.index) return 'over';
  if (s.guessed.includes(L)) return 'repeat';
  s.guessed.push(L);
  if (w.letters.includes(L)) { if (hangmanFound(s)) { s.results.push('won'); s.points += HANGMAN_BASE + HANGMAN_PER_LIFE * (HANGMAN_ERRORS - s.errors); } return 'hit'; }
  s.errors++; if (s.errors >= HANGMAN_ERRORS) s.results.push('lost'); return 'miss';
}
export function nextHangmanWord(s: HangmanState) { if (s.results.length > s.index && s.index + 1 < s.words.length) { s.index++; s.guessed = []; s.errors = 0; } }

// =========================== ANAGRAMMES ===========================
export const ANAGRAM_SECONDS = 90;
export const ANAGRAM_POINTS = 100;
export const ANAGRAM_STREAK_STEP = 10;
export const ANAGRAM_STREAK_MAX = 50;
export type AnagramState = { queue: Word[]; current: Word; scrambled: string; solved: number; skipped: number; streak: number; points: number; timeLeft: number; over: boolean };

/** Mélange les lettres d'un mot, en garantissant un résultat différent du mot. */
export function scramble(letters: string, rnd: () => number = Math.random): string {
  if (new Set(letters).size < 2) return letters;
  for (let i = 0; i < 30; i++) { const s = shuffle([...letters], rnd).join(''); if (s !== letters) return s; }
  return [...letters].reverse().join('');
}
const sorted = (l: string) => [...l].sort().join('');
export function newAnagram(rnd: () => number = Math.random): AnagramState {
  const queue = shuffle(anagramWords, rnd); const current = queue.pop()!;
  return { queue, current, scrambled: scramble(current.letters, rnd), solved: 0, skipped: 0, streak: 0, points: 0, timeLeft: ANAGRAM_SECONDS, over: false };
}
const advance = (s: AnagramState, rnd: () => number) => { if (!s.queue.length) s.queue = shuffle(anagramWords, rnd); s.current = s.queue.pop()!; s.scrambled = scramble(s.current.letters, rnd); };
/** Une réponse est valable si elle utilise exactement les mêmes lettres ET désigne un mot de la banque (un autre pays qui s'écrit pareil est accepté). */
export function checkAnagram(s: AnagramState, input: string): boolean {
  const L = lettersOf(input); if (!L) return false;
  if (L === s.current.letters) return true;
  return sorted(L) === sorted(s.current.letters) && anagramWords.some(w => w.letters === L);
}
export function submitAnagram(s: AnagramState, input: string, rnd: () => number = Math.random): boolean {
  if (s.over) return false;
  if (!checkAnagram(s, input)) { s.streak = 0; return false; }
  s.points += ANAGRAM_POINTS + Math.min(ANAGRAM_STREAK_MAX, ANAGRAM_STREAK_STEP * s.streak); s.streak++; s.solved++; advance(s, rnd); return true;
}
export function skipAnagram(s: AnagramState, rnd: () => number = Math.random) { if (s.over) return; s.skipped++; s.streak = 0; advance(s, rnd); }
export function tickAnagram(s: AnagramState, dt: number) { if (s.over) return; s.timeLeft = Math.max(0, s.timeLeft - Math.min(dt, 0.5)); if (s.timeLeft <= 0) s.over = true; }

// =========================== MÉMOIRE ===========================
export const MEMORY_PAIRS = 8;
export const MEMORY_BASE = 1000;
export const MEMORY_MOVE_COST = 20;
export const MEMORY_SECOND_COST = 3;
export const MEMORY_MIN = 100;
export type Card = { id: number; pair: number; text: string; side: 'left' | 'right' };
export type MemoryState = { kind: (typeof memoryKinds)[number]['id']; cards: Card[]; open: number[]; matched: number[]; moves: number };

export function newMemory(rnd: () => number = Math.random, kindId?: (typeof memoryKinds)[number]['id']): MemoryState {
  const kind = memoryKinds.find(k => k.id === kindId) ?? memoryKinds[pick(memoryKinds.length, rnd)]!;
  const chosen: Pair[] = shuffle([...kind.pairs], rnd).slice(0, MEMORY_PAIRS);
  const cards = shuffle(chosen.flatMap(([l, r], pair): Omit<Card, 'id'>[] => [{ pair, text: l, side: 'left' }, { pair, text: r, side: 'right' }]), rnd).map((c, id) => ({ ...c, id }));
  return { kind: kind.id, cards, open: [], matched: [], moves: 0 };
}
/** Retourne une carte. Retourne 'match', 'mismatch' (les deux cartes restent visibles : appeler hideMismatch ensuite), 'flip' ou 'ignored'. */
export function flipCard(s: MemoryState, id: number): 'flip' | 'match' | 'mismatch' | 'ignored' {
  const c = s.cards[id]; if (!c || s.open.length >= 2 || s.open.includes(id) || s.matched.includes(id)) return 'ignored';
  s.open.push(id); if (s.open.length < 2) return 'flip';
  s.moves++; const [a, b] = s.open.map(i => s.cards[i]!) as [Card, Card];
  if (a.pair === b.pair) { s.matched.push(a.id, b.id); s.open = []; return 'match'; }
  return 'mismatch';
}
export const hideMismatch = (s: MemoryState) => { s.open = []; };
export const memoryDone = (s: MemoryState) => s.matched.length === s.cards.length;
/** Score : 1000, moins 20 par coup au-delà du minimum, moins 3 par seconde (100 au minimum). */
export const memoryScore = (moves: number, seconds: number) => Math.max(MEMORY_MIN, MEMORY_BASE - MEMORY_MOVE_COST * Math.max(0, moves - MEMORY_PAIRS) - Math.round(MEMORY_SECOND_COST * seconds));

// =========================== CALCUL MENTAL ===========================
export const CALCUL_SECONDS = 60;
export const CALCUL_POINTS = 100;
export const CALCUL_STREAK_STEP = 10;
export const CALCUL_STREAK_MAX = 50;
export type CalculQuestion = { text: string; answer: number; level: number };
export type CalculState = { q: CalculQuestion; solved: number; wrong: number; streak: number; points: number; timeLeft: number; over: boolean };

const between = (a: number, b: number, rnd: () => number) => a + pick(b - a + 1, rnd);
/** Génère une opération dont la difficulté monte avec le nombre de bonnes réponses (niveau 0 à 4). */
export function makeQuestion(solved: number, rnd: () => number = Math.random): CalculQuestion {
  const level = Math.min(4, Math.floor(solved / 4)); let a: number, b: number, c: number;
  switch (level) {
    case 0: a = between(2, 20, rnd); b = between(2, 20, rnd); return { text: `${a} + ${b}`, answer: a + b, level };
    case 1: if (rnd() < 0.5) { a = between(10, 50, rnd); b = between(10, 50, rnd); return { text: `${a} + ${b}`, answer: a + b, level }; } a = between(20, 60, rnd); b = between(5, a - 1, rnd); return { text: `${a} − ${b}`, answer: a - b, level };
    case 2: if (rnd() < 0.6) { a = between(2, 9, rnd); b = between(2, 9, rnd); return { text: `${a} × ${b}`, answer: a * b, level }; } a = between(30, 99, rnd); b = between(10, a - 1, rnd); return { text: `${a} − ${b}`, answer: a - b, level };
    case 3: if (rnd() < 0.5) { a = between(6, 12, rnd); b = between(6, 12, rnd); return { text: `${a} × ${b}`, answer: a * b, level }; } a = between(40, 99, rnd); b = between(20, 99, rnd); return { text: `${a} + ${b}`, answer: a + b, level };
    default: if (rnd() < 0.5) { a = between(10, 40, rnd); b = between(10, 40, rnd); c = between(2, 9, rnd); return { text: `${a} + ${b} − ${c}`, answer: a + b - c, level }; } a = between(11, 19, rnd); b = between(3, 9, rnd); return { text: `${a} × ${b}`, answer: a * b, level };
  }
}
export const newCalcul = (rnd: () => number = Math.random): CalculState => ({ q: makeQuestion(0, rnd), solved: 0, wrong: 0, streak: 0, points: 0, timeLeft: CALCUL_SECONDS, over: false });
export function submitCalcul(s: CalculState, input: string, rnd: () => number = Math.random): boolean {
  if (s.over || !/^-?\d+$/.test(input.trim())) return false;
  if (Number(input.trim()) !== s.q.answer) { s.wrong++; s.streak = 0; return false; }
  s.points += CALCUL_POINTS + Math.min(CALCUL_STREAK_MAX, CALCUL_STREAK_STEP * s.streak); s.streak++; s.solved++; s.q = makeQuestion(s.solved, rnd); return true;
}
export function tickCalcul(s: CalculState, dt: number) { if (s.over) return; s.timeLeft = Math.max(0, s.timeLeft - Math.min(dt, 0.5)); if (s.timeLeft <= 0) s.over = true; }
