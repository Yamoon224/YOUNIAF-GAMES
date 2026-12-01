import { describe, expect, it } from 'vitest';
import { initialState, jump, setDuck, step, GROUND, type Obstacle } from './engine';

const run = (s: ReturnType<typeof initialState>, sec: number) => { for (let t = 0; t < sec * 60 && s.phase !== 'over'; t++) step(s, 1 / 60, () => 0.5); };

describe('Abidjan Run', () => {
  it('démarre au premier saut et fait avancer le score', () => {
    const s = initialState(); expect(s.phase).toBe('ready'); jump(s); expect(s.phase).toBe('running');
    run(s, 0.3); expect(s.distance).toBeGreaterThan(0);
  });
  it('le joueur retombe au sol', () => { const s = initialState(); jump(s); run(s, 0.2); expect(s.py).toBeLessThan(GROUND); run(s, 1.2); expect(s.py).toBe(GROUND); expect(s.onGround).toBe(true); });
  it('une collision termine la partie', () => {
    const s = initialState(); jump(s); s.onGround = true; s.py = GROUND; s.vy = 0; s.nextSpawn = 1e9;
    const o: Obstacle = { kind: 'stall', x: 100, y: GROUND - 52, w: 64, h: 52 }; s.obstacles.push(o); step(s, 1 / 60); expect(s.phase).toBe('over');
  });
  it('sauter permet de franchir un étal', () => {
    const s = initialState(); s.nextSpawn = 1e9; s.obstacles.push({ kind: 'stall', x: 420, y: GROUND - 52, w: 64, h: 52 });
    s.phase = 'running'; let cleared = false; for (let t = 0; t < 200; t++) { if (t === 35) jump(s); step(s, 1 / 60); if (s.obstacles.length === 0) { cleared = true; break; } }
    expect(s.phase).toBe('running'); expect(cleared).toBe(true);
  });
  it('se baisser évite un oiseau', () => {
    const s = initialState(); s.nextSpawn = 1e9; jump(s); s.onGround = true; s.py = GROUND; s.vy = 0; setDuck(s, true);
    s.obstacles.push({ kind: 'bird', x: 100, y: GROUND - 82, w: 46, h: 28 }); step(s, 1 / 60); expect(s.phase).toBe('running');
  });
});
