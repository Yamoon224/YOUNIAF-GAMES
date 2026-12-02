import { describe, expect, it } from 'vitest';
import {
  ANAGRAM_POINTS, ANAGRAM_SECONDS, CALCUL_POINTS, CALCUL_SECONDS, HANGMAN_BASE, HANGMAN_ERRORS, HANGMAN_MAX, HANGMAN_PER_LIFE, HANGMAN_WORDS, MEMORY_BASE, MEMORY_PAIRS,
  checkAnagram, flipCard, guessLetter, hangmanDone, hangmanFound, hangmanMask, hangmanWord, hideMismatch, makeQuestion, memoryDone, memoryScore, newAnagram, newCalcul, newHangman,
  newMemory, nextHangmanWord, scramble, skipAnagram, submitAnagram, submitCalcul, tickAnagram, tickCalcul,
} from './engines';
import { allWords, anagramWords, capitalePairs, hangmanWords, lettersOf, memoryKinds, platPairs } from './wordbank';

const seeded = (seed: number) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

describe('Banque de mots', () => {
  it('contient assez de mots pour varier les parties', () => { expect(hangmanWords.length).toBeGreaterThan(120); expect(anagramWords.length).toBeGreaterThan(60); });
  it('normalise les lettres (accents et ponctuation retirés)', () => { expect(lettersOf('Côte d’Ivoire')).toBe('COTEDIVOIRE'); expect(lettersOf('Éléphant')).toBe('ELEPHANT'); });
  it('les mots sont uniques et ne contiennent que A-Z', () => { expect(new Set(allWords.map(w => w.letters)).size).toBe(allWords.length); for (const w of allWords) expect(w.letters).toMatch(/^[A-Z]+$/); });
  it('les mots d’anagramme sont d’un seul mot de 5 à 9 lettres', () => { for (const w of anagramWords) { expect(w.text).not.toMatch(/[\s’'-]/); expect(w.letters.length).toBeGreaterThanOrEqual(5); expect(w.letters.length).toBeLessThanOrEqual(9); } });
  it('aucune carte en double dans les listes de paires', () => {
    for (const k of memoryKinds) { const texts = k.pairs.flat(); expect(new Set(texts).size).toBe(texts.length); expect(k.pairs.length).toBeGreaterThanOrEqual(MEMORY_PAIRS); }
    expect(capitalePairs.length).toBeGreaterThan(20); expect(platPairs.length).toBeGreaterThanOrEqual(MEMORY_PAIRS);
  });
});

describe('Le Pendu africain', () => {
  const solve = (s: ReturnType<typeof newHangman>) => { for (const l of hangmanWord(s)!.letters) guessLetter(s, l); };
  it('un mot trouvé sans erreur rapporte le maximum', () => { const s = newHangman(seeded(1)); solve(s); expect(s.results[0]).toBe('won'); expect(s.points).toBe(HANGMAN_BASE + HANGMAN_PER_LIFE * HANGMAN_ERRORS); });
  it('les erreurs coûtent des points puis perdent le mot', () => {
    const s = newHangman(seeded(2)); const w = hangmanWord(s)!; const wrong = [...'ZQXJKWVBYU'].filter(l => !w.letters.includes(l));
    expect(guessLetter(s, wrong[0]!)).toBe('miss'); expect(guessLetter(s, wrong[0]!)).toBe('repeat'); expect(s.errors).toBe(1);
    for (const l of wrong.slice(1, HANGMAN_ERRORS)) guessLetter(s, l); expect(s.results[0]).toBe('lost'); expect(s.points).toBe(0); expect(guessLetter(s, 'A')).toBe('over');
  });
  it('les caractères qui ne sont pas des lettres sont toujours visibles et les accents ne gênent pas', () => {
    const s = newHangman(seeded(3)); s.words[0] = { text: 'Côte d’Ivoire', letters: 'COTEDIVOIRE', hint: 'Pays' };
    const masked = hangmanMask(s); expect(masked.find(m => m.ch === ' ')!.shown).toBe(true); expect(masked.find(m => m.ch === '’')!.shown).toBe(true); expect(masked.find(m => m.ch === 'ô')!.shown).toBe(false);
    guessLetter(s, 'o'); expect(hangmanMask(s).find(m => m.ch === 'ô')!.shown).toBe(true); expect(guessLetter(s, '3')).toBe('over'); expect(hangmanFound(s)).toBe(false);
  });
  it('une partie parfaite de cinq mots donne le score maximal', () => {
    const s = newHangman(seeded(4)); for (let i = 0; i < HANGMAN_WORDS; i++) { solve(s); nextHangmanWord(s); } expect(hangmanDone(s)).toBe(true); expect(s.points).toBe(HANGMAN_MAX);
  });
});

describe('Anagrammes d’Afrique', () => {
  it('le mélange est toujours différent du mot', () => { for (const w of anagramWords) expect(scramble(w.letters, seeded(w.letters.length * 31))).not.toBe(w.letters); });
  it('le mélange garde exactement les mêmes lettres', () => { for (const w of anagramWords.slice(0, 40)) expect([...scramble(w.letters)].sort().join('')).toBe([...w.letters].sort().join('')); });
  it('une bonne réponse rapporte des points avec un bonus de série', () => {
    const s = newAnagram(seeded(5)); expect(submitAnagram(s, s.current.text, seeded(6))).toBe(true); expect(s.points).toBe(ANAGRAM_POINTS);
    expect(submitAnagram(s, s.current.text.toLowerCase(), seeded(7))).toBe(true); expect(s.points).toBe(ANAGRAM_POINTS * 2 + 10); expect(s.solved).toBe(2);
  });
  it('une mauvaise réponse ne retire rien mais brise la série ; passer aussi', () => {
    const s = newAnagram(seeded(8)); submitAnagram(s, s.current.text, seeded(9)); expect(s.streak).toBe(1); const p = s.points;
    expect(submitAnagram(s, 'zzzzz')).toBe(false); expect(s.streak).toBe(0); expect(s.points).toBe(p);
    submitAnagram(s, s.current.text, seeded(10)); skipAnagram(s, seeded(11)); expect(s.streak).toBe(0); expect(s.skipped).toBe(1);
  });
  it('accepte une autre réponse valable de la banque avec les mêmes lettres', () => {
    const a = anagramWords.find(w => anagramWords.some(o => o !== w && [...o.letters].sort().join('') === [...w.letters].sort().join('')));
    if (a) { const b = anagramWords.find(o => o !== a && [...o.letters].sort().join('') === [...a.letters].sort().join(''))!; const s = newAnagram(seeded(12)); s.current = a; expect(checkAnagram(s, b.text)).toBe(true); }
  });
  it('la partie se termine au bout de 90 secondes', () => { const s = newAnagram(seeded(13)); for (let i = 0; i < ANAGRAM_SECONDS * 3 && !s.over; i++) tickAnagram(s, 0.5); expect(s.over).toBe(true); expect(submitAnagram(s, s.current.text)).toBe(false); });
});

describe('Mémoire des cultures', () => {
  it('le plateau a 8 paires, 16 cartes toutes différentes', () => { for (let i = 1; i <= 30; i++) { const m = newMemory(seeded(i)); expect(m.cards).toHaveLength(MEMORY_PAIRS * 2); expect(new Set(m.cards.map(c => c.text)).size).toBe(16); } });
  it('retourner une paire identique la valide', () => {
    const m = newMemory(seeded(2), 'capitales'); const a = m.cards.find(c => c.side === 'left')!; const b = m.cards.find(c => c.pair === a.pair && c.side === 'right')!;
    expect(flipCard(m, a.id)).toBe('flip'); expect(flipCard(m, a.id)).toBe('ignored'); expect(flipCard(m, b.id)).toBe('match'); expect(m.matched).toEqual([a.id, b.id]); expect(m.moves).toBe(1);
  });
  it('une paire différente reste visible jusqu’à ce qu’on la cache, et on ne peut pas retourner une 3e carte', () => {
    const m = newMemory(seeded(3)); const a = m.cards[0]!; const b = m.cards.find(c => c.pair !== a.pair)!; const c = m.cards.find(x => x.id !== a.id && x.id !== b.id)!;
    flipCard(m, a.id); expect(flipCard(m, b.id)).toBe('mismatch'); expect(flipCard(m, c.id)).toBe('ignored'); hideMismatch(m); expect(m.open).toHaveLength(0); expect(flipCard(m, c.id)).toBe('flip');
  });
  it('une partie parfaite termine en 8 coups', () => {
    const m = newMemory(seeded(4)); for (let p = 0; p < MEMORY_PAIRS; p++) { const [x, y] = m.cards.filter(c => c.pair === p); flipCard(m, x!.id); flipCard(m, y!.id); }
    expect(memoryDone(m)).toBe(true); expect(m.moves).toBe(MEMORY_PAIRS); expect(memoryScore(m.moves, 0)).toBe(MEMORY_BASE); expect(memoryScore(m.moves, 30)).toBe(MEMORY_BASE - 90);
  });
  it('le score diminue avec les coups et le temps, sans passer sous le minimum', () => { expect(memoryScore(12, 20)).toBeLessThan(memoryScore(8, 20)); expect(memoryScore(8, 60)).toBeLessThan(memoryScore(8, 10)); expect(memoryScore(500, 1000)).toBe(100); });
});

describe('Calcul mental éclair', () => {
  it('toutes les questions ont la bonne réponse, jamais négative', () => {
    const rnd = seeded(7); for (let i = 0; i < 6000; i++) { const q = makeQuestion(i % 30, rnd); const clean = q.text.replace(/ /g, ''); const expr = clean.replace(/×/g, '*').replace(/−/g, '-'); expect(Function(`return ${expr}`)()).toBe(q.answer); expect(q.answer).toBeGreaterThanOrEqual(0); }
  });
  it('la difficulté monte avec les bonnes réponses', () => { expect(makeQuestion(0, seeded(1)).level).toBe(0); expect(makeQuestion(5, seeded(1)).level).toBe(1); expect(makeQuestion(40, seeded(1)).level).toBe(4); });
  it('les bonnes réponses rapportent des points avec série ; les mauvaises ou non numériques non', () => {
    const s = newCalcul(seeded(2)); expect(submitCalcul(s, String(s.q.answer), seeded(3))).toBe(true); expect(s.points).toBe(CALCUL_POINTS); expect(submitCalcul(s, String(s.q.answer), seeded(4))).toBe(true); expect(s.points).toBe(CALCUL_POINTS * 2 + 10);
    expect(submitCalcul(s, String(s.q.answer + 1))).toBe(false); expect(s.streak).toBe(0); expect(s.wrong).toBe(1); const p = s.points; expect(submitCalcul(s, 'abc')).toBe(false); expect(s.points).toBe(p);
  });
  it('la partie se termine au bout de 60 secondes', () => { const s = newCalcul(seeded(5)); for (let i = 0; i < CALCUL_SECONDS * 3 && !s.over; i++) tickCalcul(s, 0.5); expect(s.over).toBe(true); expect(submitCalcul(s, String(s.q.answer))).toBe(false); });
});
