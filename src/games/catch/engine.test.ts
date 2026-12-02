import { describe, expect, it } from 'vitest';
import { BASKET_HALF, BASKET_SPEED, BASKET_Y, LIVES, MAX_STEP_X, MIN_INTERVAL, SECONDS, VALUE, fallSpeed, initialState, score, setTarget, spawnInterval, step, type State } from './engine';

const seeded = (seed: number) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

/** Joueur parfait : vise le fruit le plus proche dans le temps qu'il peut atteindre sans croiser une pierre, sinon esquive. */
export function chooseTarget(s: State): number {
  const v = fallSpeed(s.elapsed); const arrivals = s.items.filter(i => !i.done && i.y < BASKET_Y).map(i => ({ ...i, t: (BASKET_Y - i.y) / v })).sort((a, b) => a.t - b.t);
  const posAt = (x: number, t: number) => { const d = x - s.basketX; return s.basketX + Math.sign(d) * Math.min(Math.abs(d), BASKET_SPEED * t); };
  const safe = (x: number, until: number) => arrivals.filter(i => i.kind === 'stone' && i.t <= until + 0.05).every(h => Math.abs(posAt(x, h.t) - h.x) > BASKET_HALF + 0.05);
  for (const f of arrivals.filter(i => i.kind !== 'stone')) {
    const reachable = Math.abs(f.x - s.basketX) <= BASKET_SPEED * f.t; if (reachable && safe(f.x, f.t)) return f.x;
  }
  const candidates = [s.basketX, 0.15, 0.3, 0.5, 0.7, 0.85, s.basketX - 0.25, s.basketX + 0.25].map(x => Math.min(0.9, Math.max(0.1, x)));
  return candidates.find(x => safe(x, 1.2)) ?? s.basketX;
}
function playPerfect(seed: number) {
  const rnd = seeded(seed); const s = initialState();
  while (!s.over) { setTarget(s, chooseTarget(s)); step(s, 1 / 60, rnd); }
  return s;
}

describe('Attrape-mangues', () => {
  it('deux objets consécutifs sont toujours atteignables par le panier', () => {
    expect(MAX_STEP_X).toBeLessThan(BASKET_SPEED * MIN_INTERVAL);
    for (let seed = 1; seed <= 30; seed++) {
      const rnd = seeded(seed); const s = initialState(); let last: number | null = null; let lastT = 0; const seen: { x: number; t: number }[] = [];
      for (let i = 0; i < 60 * 60; i++) { const before = s.items.length; step(s, 1 / 60, rnd); if (s.items.length > before) seen.push({ x: s.items[s.items.length - 1]!.x, t: s.elapsed }); }
      for (const o of seen) { if (last !== null) { expect(Math.abs(o.x - last)).toBeLessThanOrEqual(MAX_STEP_X + 1e-9); expect(o.t - lastT).toBeGreaterThanOrEqual(MIN_INTERVAL - 0.02); } last = o.x; lastT = o.t; }
    }
  });
  it('la vitesse et le rythme évoluent dans des bornes', () => { expect(fallSpeed(0)).toBeCloseTo(0.55); expect(fallSpeed(1000)).toBeLessThanOrEqual(1.15); expect(spawnInterval(1000)).toBe(MIN_INTERVAL); });
  it('un joueur parfait ne perd aucune vie sur 60 secondes', () => {
    for (let seed = 1; seed <= 25; seed++) { const s = playPerfect(seed); expect(s.lives).toBe(LIVES); expect(s.over).toBe(true); expect(s.timeLeft).toBe(0); expect(s.caught).toBeGreaterThan(20); }
  });
  it('le score est la somme des valeurs des fruits plus le bonus d’enchaînement, et reste sous le maximum théorique', () => {
    for (let seed = 1; seed <= 10; seed++) { const s = playPerfect(seed); expect(score(s)).toBeGreaterThanOrEqual(s.caught * VALUE.mango); expect(score(s)).toBeLessThanOrEqual(s.caught * (VALUE.gold + 10)); }
  });
  it('un joueur immobile attrape peu et finit par perdre des vies ou par épuiser le temps', () => {
    let hits = 0; for (let seed = 1; seed <= 10; seed++) { const rnd = seeded(seed); const s = initialState(); while (!s.over) step(s, 1 / 60, rnd); if (s.lives < LIVES) hits++; }
    expect(hits).toBeGreaterThan(0);
  });
  it('trois pierres dans le panier terminent la partie', () => {
    const s = initialState(); for (let i = 0; i < 3; i++) s.items.push({ x: s.basketX, y: BASKET_Y - 0.001, kind: 'stone', done: false }); step(s, 0.05, seeded(1)); expect(s.lives).toBe(0); expect(s.over).toBe(true);
  });
  it('un fruit manqué casse l’enchaînement, un fruit attrapé le prolonge', () => {
    const s = initialState(); s.items.push({ x: s.basketX, y: BASKET_Y - 0.001, kind: 'mango', done: false }); step(s, 0.05, seeded(1)); expect(s.combo).toBe(1); expect(s.points).toBe(10);
    s.items.push({ x: 0.95, y: BASKET_Y - 0.001, kind: 'mango', done: false }); s.basketX = 0.1; s.target = 0.1; step(s, 0.05, seeded(1)); expect(s.combo).toBe(0); expect(s.missed).toBe(1);
  });
});
