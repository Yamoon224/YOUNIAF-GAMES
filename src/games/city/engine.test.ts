import { describe, expect, it } from 'vitest';
import { ACTIONS_PER_YEAR, MAX_SCORE, SIZE, START_MONEY, YEARS, endYear, houseInfo, idx, initialState, place, score, satisfaction, targetPopulation } from './engine';

const calm = () => 0.1; // événements neutres

describe('Ma cité africaine', () => {
  it('démarre sans bâtiment ni habitant', () => {
    const s = initialState(calm); expect(s.money).toBe(START_MONEY); expect(s.population).toBe(0);
    expect(s.grid.every(c => c === null)).toBe(true); expect(s.event).toBe('none');
  });
  it('refuse les poses invalides', () => {
    const s = initialState(calm); expect(place(s, 0, 'house')).toBeNull(); expect(place(s, 0, 'house')).toMatch(/occupée/);
    expect(place(s, 1, 'house')).toBeNull(); expect(place(s, 2, 'house')).toMatch(/ouvriers/);
    const p = initialState(calm); p.money = 10; expect(place(p, 0, 'clinic')).toMatch(/argent/);
  });
  it('une maison proche de tous les services est plus heureuse et plus grande qu’une maison isolée', () => {
    const s = initialState(calm); const h = idx(3, 3); s.grid[h] = 'house';
    const alone = houseInfo(s, h); expect(alone.capacity).toBe(5);
    s.grid[idx(3, 4)] = 'water'; s.grid[idx(2, 3)] = 'solar'; s.grid[idx(4, 3)] = 'clinic'; s.grid[idx(3, 2)] = 'school'; s.grid[idx(2, 2)] = 'market'; s.grid[idx(4, 4)] = 'park';
    const full = houseInfo(s, h); expect(full.capacity).toBe(10); expect(full.satisfaction).toBeGreaterThan(alone.satisfaction); expect(full.satisfaction).toBe(100);
  });
  it('l’usine pollue les maisons proches', () => {
    const s = initialState(calm); s.grid[idx(3, 3)] = 'house'; const before = houseInfo(s, idx(3, 3)).satisfaction;
    s.grid[idx(3, 4)] = 'factory'; expect(houseInfo(s, idx(3, 3)).satisfaction).toBe(before - 20);
  });
  it('la population croît progressivement vers sa cible, sans la dépasser', () => {
    const s = initialState(calm); s.grid[idx(3, 3)] = 'house'; s.grid[idx(3, 4)] = 'water'; const target = targetPopulation(s);
    endYear(s, calm); expect(s.population).toBeGreaterThan(0); expect(s.population).toBeLessThanOrEqual(Math.ceil(target));
    for (let i = 0; i < 6 && !s.over; i++) endYear(s, calm);
    expect(s.population).toBeLessThanOrEqual(Math.ceil(target));
  });
  it('la partie dure 12 ans puis se termine', () => {
    const s = initialState(calm); for (let y = 0; y < YEARS; y++) endYear(s, calm);
    expect(s.over).toBe('done'); expect(() => endYear(s, calm)).toThrow(); expect(place(s, 0, 'house')).toMatch(/terminée/);
  });
  it('une cité qui ne paie plus son entretien fait faillite', () => {
    const s = initialState(calm); s.money = 0; for (const [r, c] of [[0, 0], [0, 6], [6, 0], [6, 6], [3, 3], [1, 1]] as const) s.grid[idx(r, c)] = 'clinic';
    endYear(s, calm); expect(s.over).toBe('bankrupt'); expect(score(s)).toBe(Math.round(s.population * 2));
  });
  it('le score reste sous le maximum théorique', () => {
    const s = initialState(calm); for (let i = 0; i < SIZE * SIZE; i++) s.grid[i] = i % 2 ? 'house' : 'water'; s.population = 240; s.money = 10_000;
    expect(score(s)).toBeLessThanOrEqual(MAX_SCORE); expect(MAX_SCORE).toBe(ACTIONS_PER_YEAR * YEARS * 20 + 500 + 200); expect(satisfaction(s)).toBeLessThanOrEqual(100);
  });
});
