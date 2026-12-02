import { describe, expect, it } from 'vitest';
import { GAME_SECONDS, GBAKA, HIT_ZONE, LIVES, MOTO, blockedLanes, ending, initialState, maxScore, score, steer, step, type State, type VehicleConfig } from './engine';

const seeded = (seed: number) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
const free = (lanes: number, r: State['rows'][number]) => { const b = blockedLanes(r.obstacles); return Array.from({ length: lanes }, (_, i) => i).filter(i => !b.has(i)); };

/** Joueur « parfait » : regarde la prochaine rangée et rejoint une voie libre à temps, en préférant ramasser les passagers. */
function playPerfect(cfg: VehicleConfig, seed: number) {
  const rnd = seeded(seed); const s = initialState(cfg, rnd);
  while (!s.over) {
    const next = s.rows.find(r => r.y > HIT_ZONE[1] + 0.2);
    if (next && next.y < s.speed * 0.75) {
      const ok = free(cfg.lanes, next); const wanted = next.items.find(i => ok.includes(i.lane))?.lane;
      const target = wanted ?? ok.reduce((b, l) => (Math.abs(l - s.lane) < Math.abs(b - s.lane) ? l : b), ok[0]!);
      if (target !== s.lane) steer(s, target > s.lane ? 1 : -1);
    }
    step(s, 1 / 60, rnd);
  }
  return s;
}

describe.each([{ cfg: MOTO }, { cfg: GBAKA }])('Course en voies : $cfg.name', ({ cfg }) => {
  it('chaque rangée laisse une voie libre, et depuis toute voie libre précédente une voie libre est à une case', () => {
    for (let seed = 1; seed <= 40; seed++) {
      const s = initialState(cfg, seeded(seed)); for (let i = 0; i < 1500; i++) step(s, 1 / 60, seeded(seed + i)); // fait défiler beaucoup de route
      const rows = [...s.rows].sort((a, b) => a.y - b.y);
      for (let k = 0; k < rows.length; k++) {
        const f = free(cfg.lanes, rows[k]!); expect(f.length).toBeGreaterThan(0);
        if (k > 0) { const prev = free(cfg.lanes, rows[k - 1]!); expect(prev.every(p => f.some(x => Math.abs(x - p) <= 1))).toBe(true); }
      }
    }
  });
  it('un joueur parfait traverse 90 secondes sans une seule collision', () => {
    for (let seed = 1; seed <= 12; seed++) { const s = playPerfect(cfg, seed); expect(s.over).toBe('time'); expect(s.lives).toBe(LIVES); }
  });
  it('les passagers ramassés puis déposés rapportent exactement leur tarif', () => {
    for (let seed = 1; seed <= 8; seed++) { const s = playPerfect(cfg, seed); expect(score(s)).toBe(s.delivered * cfg.fare); expect(s.delivered).toBeLessThanOrEqual(s.picked); expect(score(s)).toBeLessThanOrEqual(maxScore(cfg)); }
  });
  it('un joueur qui ne bouge jamais perd ses vies', () => {
    let crashed = 0; for (let seed = 1; seed <= 10; seed++) { const s = initialState(cfg, seeded(seed)); while (!s.over) step(s, 1 / 60, seeded(seed)); if (s.over === 'crash') crashed++; }
    expect(crashed).toBeGreaterThan(0);
  });
  it('on ne peut pas changer de voie sans délai ni sortir de la route', () => {
    const s = initialState(cfg, seeded(1)); s.lane = 0; expect(steer(s, -1)).toBe(false); expect(steer(s, 1)).toBe(true); expect(steer(s, 1)).toBe(false); // délai
    for (let i = 0; i < 20 && s.cooldown > 0; i++) step(s, 0.05, seeded(2)); expect(steer(s, 1)).toBe(true); s.lane = cfg.lanes - 1; s.cooldown = 0; expect(steer(s, 1)).toBe(false);
  });
  it('la partie s’arrête à la fin du temps et la vitesse reste bornée', () => {
    const s = initialState(cfg, seeded(3)); for (let i = 0; i < (GAME_SECONDS + 5) * 60 && !s.over; i++) { step(s, 1 / 60, seeded(i)); expect(s.speed).toBeLessThanOrEqual(cfg.maxSpeed); }
    expect(['time', 'crash']).toContain(s.over); expect(ending(s).title.length).toBeGreaterThan(3);
  });
});
