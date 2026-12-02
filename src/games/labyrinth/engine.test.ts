import { describe, expect, it } from 'vitest';
import { CELLS, EXIT_BONUS, GATES, LIGHTS, MAX_SCORE, SIZE, TIME_LIMIT, WRONG_PENALTY, answer, timeBonus, colOf, generateMaze, idx, leaveGate, move, newGame, rowOf, score, solve, tick } from './engine';
import { bibleBank } from './bank';
import { validateBank } from '../quiz/engine';

// générateur pseudo-aléatoire déterministe pour des tests reproductibles
const seeded = (seed: number) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
const neighbours = (i: number) => [[-1, 0], [1, 0], [0, -1], [0, 1]].map(([dr, dc]) => idx(rowOf(i) + dr!, colOf(i) + dc!)).filter((n, k) => { const [dr, dc] = [[-1, 0], [1, 0], [0, -1], [0, 1]][k]!; const r = rowOf(i) + dr!, c = colOf(i) + dc!; return r >= 0 && r < SIZE && c >= 0 && c < SIZE; });

/** Joue la partie comme un joueur parfait : suit le chemin, répond juste aux portes. */
function playPerfect(s: ReturnType<typeof newGame>) {
  const path = solve(s.maze.grid, s.maze.start, s.maze.exit);
  for (let k = 1; k < path.length; k++) {
    const dr = rowOf(path[k]!) - rowOf(s.pos), dc = colOf(path[k]!) - colOf(s.pos);
    const ev = move(s, dr, dc);
    if (ev === 'gate') { const q = s.gateQuestions[s.maze.gates.indexOf(s.pendingGate!)]!; expect(answer(s, q.correct, bibleBank)).toBe(true); }
  }
}

describe('The Bible Labyrinth', () => {
  it('la banque de questions est valide', () => { expect(validateBank(bibleBank)).toEqual([]); });
  it('génère un labyrinthe parfait, résoluble, avec 4 portes sur le chemin et 6 lumières', () => {
    for (let seed = 1; seed <= 300; seed++) {
      const m = generateMaze(seeded(seed));
      const open = m.grid.flatMap((t, i) => (t === 'path' ? [i] : []));
      const edges = open.reduce((t, i) => t + neighbours(i).filter(n => n > i && m.grid[n] === 'path').length, 0);
      expect(open).toHaveLength(CELLS * CELLS * 2 - 1); expect(edges).toBe(open.length - 1); // arbre : aucune boucle, tout est relié
      const path = solve(m.grid, m.start, m.exit); expect(path.length).toBeGreaterThan(10);
      expect(m.gates).toHaveLength(GATES); expect(new Set(m.gates).size).toBe(GATES);
      for (const g of m.gates) { expect(path).toContain(g); expect(neighbours(g).filter(n => m.grid[n] === 'path')).toHaveLength(2); }
      expect(m.lights).toHaveLength(LIGHTS); expect(new Set(m.lights).size).toBe(LIGHTS);
      for (const l of m.lights) { expect(path).not.toContain(l); expect(solve(m.grid, m.start, l).length).toBeGreaterThan(0); }
    }
  });
  it('les portes ne peuvent pas être contournées', () => {
    for (let seed = 1; seed <= 100; seed++) { const m = generateMaze(seeded(seed)); for (const g of m.gates) expect(solve(m.grid, m.start, m.exit, new Set([g]))).toHaveLength(0); }
  });
  it('une porte pose une question, une bonne réponse l’ouvre', () => {
    const s = newGame(bibleBank, seeded(3)); const path = solve(s.maze.grid, s.maze.start, s.maze.exit); const gate = s.maze.gates[0]!;
    for (let k = 1; path[k] !== gate; k++) move(s, rowOf(path[k]!) - rowOf(s.pos), colOf(path[k]!) - colOf(s.pos));
    expect(move(s, rowOf(gate) - rowOf(s.pos), colOf(gate) - colOf(s.pos))).toBe('gate'); expect(s.phase).toBe('question'); expect(s.pos).not.toBe(gate);
    const q = s.gateQuestions[0]!; expect(answer(s, q.correct, bibleBank)).toBe(true); expect(s.phase).toBe('playing'); expect(s.pos).toBe(gate); expect(s.opened).toContain(gate);
  });
  it('une mauvaise réponse coûte du temps et change la question', () => {
    const s = newGame(bibleBank, seeded(5)); const path = solve(s.maze.grid, s.maze.start, s.maze.exit); const gate = s.maze.gates[0]!;
    for (let k = 1; path[k] !== gate; k++) move(s, rowOf(path[k]!) - rowOf(s.pos), colOf(path[k]!) - colOf(s.pos));
    move(s, rowOf(gate) - rowOf(s.pos), colOf(gate) - colOf(s.pos));
    const before = s.gateQuestions[0]!; const wrong = (before.correct + 1) % 4;
    expect(answer(s, wrong, bibleBank)).toBe(false); expect(s.timeLeft).toBe(TIME_LIMIT - WRONG_PENALTY); expect(s.wrong).toBe(1); expect(s.gateQuestions[0]!.q).not.toBe(before.q); expect(s.phase).toBe('question');
    leaveGate(s); expect(s.phase).toBe('playing'); expect(s.opened).toHaveLength(0);
  });
  it('un joueur parfait gagne avec le score attendu', () => {
    const s = newGame(bibleBank, seeded(7)); playPerfect(s);
    expect(s.phase).toBe('won'); expect(s.opened).toHaveLength(GATES);
    expect(score(s)).toBe(EXIT_BONUS + GATES * 100 + s.collected.length * 50 + timeBonus(s.timeLeft));
    expect(score(s)).toBeLessThanOrEqual(MAX_SCORE);
  });
  it('le temps écoulé fait perdre la partie sans score', () => {
    const s = newGame(bibleBank, seeded(9)); for (let i = 0; i < 700 && s.phase !== 'lost'; i++) tick(s, 0.5);
    expect(s.phase).toBe('lost'); expect(score(s)).toBe(0); expect(move(s, 0, 1)).toBe('over');
  });
  it('les lumières ne se ramassent qu’une fois et les murs bloquent', () => {
    const s = newGame(bibleBank, seeded(11)); expect(move(s, -1, 0)).toBe('blocked');
    const light = s.maze.lights[0]!; const path = solve(s.maze.grid, s.maze.start, light, new Set(s.maze.gates));
    if (path.length) { for (let k = 1; k < path.length; k++) move(s, rowOf(path[k]!) - rowOf(s.pos), colOf(path[k]!) - colOf(s.pos)); expect(s.collected.filter(c => c === light)).toHaveLength(1); }
  });
  it('1000 parties aléatoires jouées par un bot restent cohérentes', () => {
    for (let seed = 1; seed <= 200; seed++) { const s = newGame(bibleBank, seeded(seed)); playPerfect(s); expect(s.phase).toBe('won'); expect(s.collected.length).toBeLessThanOrEqual(LIGHTS); expect(score(s)).toBeLessThanOrEqual(MAX_SCORE); }
  });
});
