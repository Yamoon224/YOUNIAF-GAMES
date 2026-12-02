// Moteur des Mots mêlés d'Afrique : génération de la grille et vérification des mots trouvés. Logique pure, testable.
import { shuffle } from '../quiz/engine';
import { hangmanWords, lettersOf, type Word } from './wordbank';

export const GRID = 10;
export const WORD_COUNT = 8;
export const SECONDS = 180;
export const WORD_POINTS = 100;
export const TIME_BONUS_PER_SECOND = 2;
export const MAX_SCORE = WORD_COUNT * WORD_POINTS + SECONDS * TIME_BONUS_PER_SECOND;
export const DIRECTIONS: [number, number][] = [[0, 1], [1, 0], [1, 1], [-1, 1], [0, -1], [-1, 0], [-1, -1], [1, -1]];

export type Placement = { word: Word; cells: number[] };
export type State = { grid: string[]; placements: Placement[]; found: number[]; timeLeft: number; over: boolean };

const idx = (r: number, c: number) => r * GRID + c;
const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const pick = (n: number, rnd: () => number) => Math.floor(rnd() * n);

/** Mots utilisables : 4 à 9 lettres, et aucun mot n'est contenu dans un autre (sinon on le trouverait « gratuitement »). */
const candidates = hangmanWords.filter(w => w.letters.length >= 4 && w.letters.length <= 9);

export function generate(rnd: () => number = Math.random): { grid: string[]; placements: Placement[] } {
  for (let attempt = 0; attempt < 50; attempt++) {
    const chosen: Word[] = [];
    for (const w of shuffle(candidates, rnd)) {
      if (chosen.some(o => o.letters.includes(w.letters) || w.letters.includes(o.letters))) continue;
      chosen.push(w); if (chosen.length === WORD_COUNT) break;
    }
    if (chosen.length < WORD_COUNT) continue;
    const grid: (string | null)[] = Array(GRID * GRID).fill(null); const placements: Placement[] = []; let ok = true;
    for (const word of [...chosen].sort((a, b) => b.letters.length - a.letters.length)) { // les plus longs d'abord
      let placed = false;
      for (let t = 0; t < 300 && !placed; t++) {
        const [dr, dc] = DIRECTIONS[pick(DIRECTIONS.length, rnd)]!; const r0 = pick(GRID, rnd), c0 = pick(GRID, rnd);
        const cells: number[] = []; let fits = true;
        for (let k = 0; k < word.letters.length; k++) {
          const r = r0 + dr * k, c = c0 + dc * k;
          if (r < 0 || r >= GRID || c < 0 || c >= GRID) { fits = false; break; }
          const cur = grid[idx(r, c)]; if (cur !== null && cur !== word.letters[k]) { fits = false; break; }
          cells.push(idx(r, c));
        }
        if (!fits) continue;
        cells.forEach((cell, k) => { grid[cell] = word.letters[k]!; }); placements.push({ word, cells }); placed = true;
      }
      if (!placed) { ok = false; break; }
    }
    if (!ok) continue;
    return { grid: grid.map(g => g ?? ALPHABET[pick(26, rnd)]!), placements };
  }
  throw new Error('Impossible de générer la grille.');
}

export const newGame = (rnd: () => number = Math.random): State => ({ ...generate(rnd), found: [], timeLeft: SECONDS, over: false });

/** Cases d'une ligne droite (horizontale, verticale ou diagonale) entre deux cases, ou null si ce n'est pas une ligne droite. */
export function line(a: number, b: number): number[] | null {
  const ar = Math.floor(a / GRID), ac = a % GRID, br = Math.floor(b / GRID), bc = b % GRID; const dr = br - ar, dc = bc - ac;
  if (a === b || !(dr === 0 || dc === 0 || Math.abs(dr) === Math.abs(dc))) return null;
  const n = Math.max(Math.abs(dr), Math.abs(dc)); const sr = Math.sign(dr), sc = Math.sign(dc);
  return Array.from({ length: n + 1 }, (_, k) => idx(ar + sr * k, ac + sc * k));
}

/** Teste la sélection entre deux cases. Retourne l'indice du mot trouvé, ou null. */
export function select(s: State, a: number, b: number): number | null {
  if (s.over) return null; const cells = line(a, b); if (!cells) return null;
  const text = cells.map(i => s.grid[i]).join(''); const rev = [...text].reverse().join('');
  const i = s.placements.findIndex((p, k) => !s.found.includes(k) && (p.word.letters === text || p.word.letters === rev));
  if (i === -1) return null; s.found.push(i); if (s.found.length === s.placements.length) s.over = true; return i;
}
export function tick(s: State, dt: number) { if (s.over) return; s.timeLeft = Math.max(0, s.timeLeft - Math.min(dt, 0.5)); if (s.timeLeft <= 0) s.over = true; }
export const complete = (s: State) => s.found.length === s.placements.length;
/** 100 points par mot ; si tous sont trouvés, 2 points par seconde restante. */
export const score = (s: State) => s.found.length * WORD_POINTS + (complete(s) ? Math.floor(s.timeLeft) * TIME_BONUS_PER_SECOND : 0);
export const lettersFor = lettersOf;
