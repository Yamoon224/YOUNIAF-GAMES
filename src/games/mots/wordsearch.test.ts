import { describe, expect, it } from 'vitest';
import { GRID, MAX_SCORE, SECONDS, WORD_COUNT, WORD_POINTS, complete, generate, line, newGame, score, select, tick } from './wordsearch';

const seeded = (seed: number) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

describe('Mots mêlés d’Afrique', () => {
  it('génère une grille 10 × 10 contenant 8 mots, chacun lisible à sa place', () => {
    for (let seed = 1; seed <= 150; seed++) {
      const g = generate(seeded(seed)); expect(g.grid).toHaveLength(GRID * GRID); expect(g.placements).toHaveLength(WORD_COUNT);
      for (const p of g.placements) { expect(p.cells.map(c => g.grid[c]).join('')).toBe(p.word.letters); const l = line(p.cells[0]!, p.cells[p.cells.length - 1]!); expect(l).toEqual(p.cells); }
      expect(g.grid.every(ch => /^[A-Z]$/.test(ch))).toBe(true);
    }
  });
  it('aucun mot n’est contenu dans un autre mot de la grille', () => {
    for (let seed = 1; seed <= 60; seed++) { const ws = generate(seeded(seed)).placements.map(p => p.word.letters); for (const a of ws) for (const b of ws) if (a !== b) expect(b.includes(a)).toBe(false); }
  });
  it('line() ne retourne que des lignes droites', () => {
    expect(line(0, 0)).toBeNull(); expect(line(0, 11)).toEqual([0, 11]); expect(line(0, 3)).toEqual([0, 1, 2, 3]); expect(line(0, 30)).toEqual([0, 10, 20, 30]); expect(line(0, 12)).toBeNull(); expect(line(95, 59)).toEqual([95, 86, 77, 68, 59]);
  });
  it('trouver un mot dans les deux sens le valide, une seule fois', () => {
    const s = newGame(seeded(3)); const p = s.placements[0]!; const first = p.cells[0]!, last = p.cells[p.cells.length - 1]!;
    expect(select(s, last, first)).toBe(0); expect(s.found).toEqual([0]); expect(select(s, first, last)).toBeNull();
    const q = s.placements[1]!; expect(select(s, q.cells[0]!, q.cells[q.cells.length - 1]!)).toBe(1);
  });
  it('une sélection fausse ne valide rien', () => { const s = newGame(seeded(4)); expect(select(s, 0, 1)).toBeNull(); expect(select(s, 0, 12)).toBeNull(); expect(s.found).toHaveLength(0); });
  it('tout trouver termine la partie et ajoute le bonus de temps', () => {
    const s = newGame(seeded(5)); for (const p of s.placements) select(s, p.cells[0]!, p.cells[p.cells.length - 1]!);
    expect(complete(s)).toBe(true); expect(s.over).toBe(true); expect(score(s)).toBe(WORD_COUNT * WORD_POINTS + SECONDS * 2); expect(score(s)).toBe(MAX_SCORE);
  });
  it('si le temps est écoulé, seuls les mots trouvés comptent', () => {
    const s = newGame(seeded(6)); const p = s.placements[2]!; select(s, p.cells[0]!, p.cells[p.cells.length - 1]!); for (let i = 0; i < SECONDS * 3 && !s.over; i++) tick(s, 0.5);
    expect(s.over).toBe(true); expect(complete(s)).toBe(false); expect(score(s)).toBe(WORD_POINTS);
  });
});
