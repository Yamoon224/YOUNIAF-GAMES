// Moteur d'Abidjan Run : logique pure (sans DOM), testable.
export const W = 800;
export const H = 400;
export const GROUND = 330;
const GRAVITY = 2600;
const JUMP_V = -900;
const START_SPEED = 330;
const MAX_SPEED = 780;

export type ObstacleKind = 'pothole' | 'stall' | 'gbaka' | 'bird';
export type Obstacle = { kind: ObstacleKind; x: number; y: number; w: number; h: number };
export type Coin = { x: number; y: number; taken: boolean };
export type State = {
  phase: 'ready' | 'running' | 'over';
  time: number; distance: number; speed: number; coins: number; score: number;
  py: number; vy: number; ducking: boolean; onGround: boolean;
  obstacles: Obstacle[]; coinList: Coin[]; nextSpawn: number;
};
export const PLAYER = { x: 90, w: 34, h: 58, duckH: 30 };

export const initialState = (): State => ({
  phase: 'ready', time: 0, distance: 0, speed: START_SPEED, coins: 0, score: 0,
  py: GROUND, vy: 0, ducking: false, onGround: true,
  obstacles: [], coinList: [], nextSpawn: 600,
});

export function jump(s: State) {
  if (s.phase === 'over') return;
  if (s.phase === 'ready') s.phase = 'running';
  if (s.onGround) { s.vy = JUMP_V; s.onGround = false; s.ducking = false; }
}
export function setDuck(s: State, on: boolean) {
  if (s.phase === 'ready' && on) s.phase = 'running';
  s.ducking = on && s.onGround;
  if (on && !s.onGround) s.vy = Math.max(s.vy, 600); // plongeon rapide
}

function spawn(s: State, rnd: () => number) {
  const x = W + 40;
  const level = Math.min(1, s.distance / 6000);
  const roll = rnd();
  let kind: ObstacleKind;
  if (roll < 0.28) kind = 'pothole';
  else if (roll < 0.52) kind = 'stall';
  else if (roll < 0.52 + 0.2 * (0.4 + level)) kind = 'gbaka';
  else kind = 'bird';
  const dims: Record<ObstacleKind, [number, number, number]> = {
    pothole: [64, 14, GROUND - 4],
    stall: [64, 52, GROUND - 52],
    gbaka: [132, 74, GROUND - 74],
    bird: [46, 28, GROUND - 82],
  };
  const [w, h, y] = dims[kind];
  s.obstacles.push({ kind, x, y, w, h });
  if (rnd() < 0.7) { // pièces au-dessus de l'obstacle ou sur la piste
    const n = 3 + Math.floor(rnd() * 3);
    const high = kind !== 'bird' && rnd() < 0.6;
    for (let i = 0; i < n; i++) s.coinList.push({ x: x + i * 34 - (n * 34 - w) / 2, y: high ? GROUND - 150 + Math.abs(i - n / 2) * 8 : GROUND - 30, taken: false });
  }
  // distance minimale franchissable à la vitesse courante
  s.nextSpawn = s.distance + s.speed * (0.9 + rnd() * 0.9) + w;
}

const hit = (a: { x: number; y: number; w: number; h: number }, b: { x: number; y: number; w: number; h: number }) =>
  a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;

export function playerBox(s: State) {
  const h = s.ducking ? PLAYER.duckH : PLAYER.h;
  return { x: PLAYER.x + 5, y: s.py - h + 4, w: PLAYER.w - 10, h: h - 6 };
}

export function step(s: State, dt: number, rnd: () => number = Math.random) {
  if (s.phase !== 'running') return;
  dt = Math.min(dt, 0.033);
  s.time += dt;
  s.speed = Math.min(MAX_SPEED, START_SPEED + s.distance * 0.045);
  const dx = s.speed * dt;
  s.distance += dx;
  // physique du joueur
  if (!s.onGround) {
    s.vy += GRAVITY * dt; s.py += s.vy * dt;
    if (s.py >= GROUND) { s.py = GROUND; s.vy = 0; s.onGround = true; }
  }
  if (s.distance >= s.nextSpawn) spawn(s, rnd);
  for (const o of s.obstacles) o.x -= dx;
  for (const c of s.coinList) c.x -= dx;
  s.obstacles = s.obstacles.filter(o => o.x + o.w > -20);
  s.coinList = s.coinList.filter(c => c.x > -20 && !c.taken);
  const box = playerBox(s);
  for (const c of s.coinList) if (hit(box, { x: c.x - 10, y: c.y - 10, w: 20, h: 20 })) { c.taken = true; s.coins++; }
  for (const o of s.obstacles) {
    const hb = o.kind === 'pothole' ? { ...o, y: o.y + 2, h: 10, x: o.x + 6, w: o.w - 12 } : { ...o, x: o.x + 4, w: o.w - 8, y: o.y + 3, h: o.h - 3 };
    if (hit(box, hb)) { s.phase = 'over'; break; }
  }
  s.score = Math.floor(s.distance / 10) + s.coins * 25;
}
