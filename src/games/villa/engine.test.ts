import { describe, expect, it } from 'vitest';
import { BASE_SCORE, CLUE_COST, MAX_ACCUSATIONS, MAX_SCORE, MAX_SOLVED_AT, MIN_CLUES_TO_ACCUSE, MIN_SCORE, MIN_SOLVED_AT, N, WRONG_COST, accuse, canAccuse, clueText, generatePuzzle, holds, newGame, possibleCulprits, reveal, score, type Clue } from './engine';

const seeded = (seed: number) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

// ---------- solveur indépendant (force brute, sans réutiliser le code du moteur) ----------
function allPerms(n: number): number[][] {
  const out: number[][] = []; const a = Array.from({ length: n }, (_, i) => i);
  const rec = (k: number) => { if (k === n) { out.push([...a]); return; } for (let i = k; i < n; i++) { [a[k], a[i]] = [a[i]!, a[k]!]; rec(k + 1); [a[k], a[i]] = [a[i]!, a[k]!]; } };
  rec(0); return out;
}
const PERMS = allPerms(N);
function ok(c: Clue, rooms: number[], objs: number[]): boolean {
  if (c.kind === 'roomIs') return rooms[c.a] === c.b;
  if (c.kind === 'roomNot') return rooms[c.a] !== c.b;
  if (c.kind === 'objIs') return objs[c.a] === c.b;
  if (c.kind === 'objNot') return objs[c.a] !== c.b;
  if (c.kind === 'link') return objs[rooms.indexOf(c.a)] === c.b;
  if (c.kind === 'linkNot') return objs[rooms.indexOf(c.a)] !== c.b;
  if (c.kind === 'roomEither') return rooms[c.a] === c.b || rooms[c.a] === c.c;
  return objs.indexOf(c.a) === c.b || objs.indexOf(c.a) === c.c;
}
/** Tous les coupables compatibles avec les indices, par énumération complète des 518 400 situations. */
function bruteForceCulprits(clues: Clue[], Y: number, X: number): number[] {
  const found = new Set<number>();
  for (const rooms of PERMS) { const p = rooms.indexOf(Y); for (const objs of PERMS) { if (objs[p] !== X) continue; if (clues.every(c => ok(c, rooms, objs))) found.add(p); } }
  return [...found].sort((a, b) => a - b);
}

describe('La Villa des secrets', () => {
  it('génère des affaires dont tous les indices sont vrais', () => {
    for (let seed = 1; seed <= 20; seed++) { const p = generatePuzzle(seeded(seed)); for (const c of p.deck) expect(holds(c, p.truth)).toBe(true); }
  });
  it('chaque affaire désigne un seul coupable, vérifié par un solveur indépendant', () => {
    for (let seed = 1; seed <= 12; seed++) {
      const p = generatePuzzle(seeded(seed * 7));
      expect(bruteForceCulprits(p.deck, p.crimeRoom, p.weapon)).toEqual([p.culprit]);
      expect(possibleCulprits(p.deck, p.crimeRoom, p.weapon)).toEqual([p.culprit]);
    }
  });
  it('le solveur du jeu et le solveur indépendant sont d’accord sur des paquets partiels', () => {
    const p = generatePuzzle(seeded(99));
    for (const k of [0, 2, 4, 6]) expect(possibleCulprits(p.deck.slice(0, k), p.crimeRoom, p.weapon)).toEqual(bruteForceCulprits(p.deck.slice(0, k), p.crimeRoom, p.weapon));
  });
  it('aucun indice du paquet ne désigne directement le coupable', () => {
    for (let seed = 1; seed <= 25; seed++) { const p = generatePuzzle(seeded(seed)); for (const c of p.deck) { expect(c.kind === 'roomIs' && c.a === p.culprit && c.b === p.crimeRoom).toBe(false); expect(c.kind === 'objIs' && c.a === p.culprit && c.b === p.weapon).toBe(false); } }
  });
  it('l’affaire n’est pas résoluble trop tôt et l’est avec tout le paquet', () => {
    for (let seed = 1; seed <= 25; seed++) {
      const p = generatePuzzle(seeded(seed)); expect(p.solvedAt).toBeGreaterThanOrEqual(MIN_SOLVED_AT); expect(p.solvedAt).toBeLessThanOrEqual(MAX_SOLVED_AT); expect(p.solvedAt).toBeLessThanOrEqual(p.deck.length);
      expect(possibleCulprits(p.deck.slice(0, p.solvedAt), p.crimeRoom, p.weapon)).toEqual([p.culprit]);
      expect(possibleCulprits(p.deck.slice(0, p.solvedAt - 1), p.crimeRoom, p.weapon).length).toBeGreaterThan(1);
    }
  });
  it('le paquet a une taille raisonnable et sans doublon', () => {
    for (let seed = 1; seed <= 20; seed++) { const p = generatePuzzle(seeded(seed)); expect(p.deck.length).toBeGreaterThanOrEqual(10); expect(p.deck.length).toBeLessThanOrEqual(13); expect(new Set(p.deck.map(c => JSON.stringify(c))).size).toBe(p.deck.length); }
  });
  it('génère une affaire en moins d’une demi-seconde', () => {
    const t = Date.now(); for (let seed = 1; seed <= 10; seed++) generatePuzzle(seeded(seed + 500)); expect((Date.now() - t) / 10).toBeLessThan(500);
  });
  it('rédige chaque indice en français non vide', () => {
    const p = generatePuzzle(seeded(5)); for (const c of p.deck) { const t = clueText(c); expect(t.length).toBeGreaterThan(15); expect(t.endsWith('.')).toBe(true); expect(t).not.toMatch(/undefined|NaN/); }
  });
  it('on ne peut accuser qu’après quelques indices, et deux erreurs perdent la partie', () => {
    const g = newGame(seeded(21)); expect(canAccuse(g)).toBe(false); expect(() => accuse(g, 0)).toThrow();
    for (let i = 0; i < MIN_CLUES_TO_ACCUSE; i++) reveal(g); expect(canAccuse(g)).toBe(true);
    const wrong1 = (g.puzzle.culprit + 1) % N, wrong2 = (g.puzzle.culprit + 2) % N;
    expect(accuse(g, wrong1)).toBe(false); expect(g.phase).toBe('investigating'); expect(g.wrong).toBe(1);
    expect(accuse(g, wrong2)).toBe(false); expect(g.wrong).toBe(MAX_ACCUSATIONS); expect(g.phase).toBe('lost'); expect(score(g)).toBe(0);
  });
  it('calcule le score : indices consultés et fausses accusations', () => {
    const g = newGame(seeded(33)); for (let i = 0; i < 7; i++) reveal(g);
    accuse(g, g.puzzle.culprit); expect(g.phase).toBe('won'); expect(score(g)).toBe(BASE_SCORE - CLUE_COST * 7);
    const h = newGame(seeded(34)); for (let i = 0; i < 7; i++) reveal(h);
    accuse(h, (h.puzzle.culprit + 1) % N); accuse(h, h.puzzle.culprit); expect(score(h)).toBe(BASE_SCORE - CLUE_COST * 7 - WRONG_COST);
    const k = newGame(seeded(35)); for (let i = 0; i < k.puzzle.deck.length; i++) reveal(k); accuse(k, (k.puzzle.culprit + 1) % N); accuse(k, k.puzzle.culprit);
    expect(score(k)).toBeGreaterThanOrEqual(MIN_SCORE); expect(score(g)).toBeLessThanOrEqual(MAX_SCORE);
  });
  it('un joueur logique, qui accuse dès que le coupable est unique, gagne à chaque fois', () => {
    for (let seed = 1; seed <= 30; seed++) {
      const g = newGame(seeded(seed)); const seen: Clue[] = [];
      for (;;) { const c = reveal(g); if (!c) break; seen.push(c); const poss = possibleCulprits(seen, g.puzzle.crimeRoom, g.puzzle.weapon); if (poss.length === 1 && canAccuse(g)) { expect(accuse(g, poss[0]!)).toBe(true); break; } }
      expect(g.phase).toBe('won'); expect(g.wrong).toBe(0);
    }
  });
});
