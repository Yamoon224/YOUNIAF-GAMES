// Moteur de course en voies (Moto-taxi Rush, Gbaka Express) : logique pure (sans DOM), testable.
// Vue du dessus : le véhicule reste en bas, la route défile. On change de voie pour éviter les obstacles,
// ramasser des passagers et les déposer aux arrêts (drapeaux). Chaque rangée laisse toujours un passage atteignable.
export type VehicleConfig = {
  id: 'moto' | 'gbaka'; name: string; emoji: string; lanes: number; capacity: number; fare: number;
  laneCooldown: number; baseSpeed: number; maxSpeed: number; accel: number;
  /** Probabilité qu'une rangée porte un passager, et nombre de rangées entre deux arrêts. */
  passengerChance: number; stopEvery: number;
  /** Probabilité qu'un obstacle occupe deux voies (camion). */
  truckChance: number;
};
export const MOTO: VehicleConfig = { id: 'moto', name: 'Moto-taxi Rush', emoji: '🏍️', lanes: 4, capacity: 1, fare: 150, laneCooldown: 0.09, baseSpeed: 16, maxSpeed: 30, accel: 0.16, passengerChance: 0.45, stopEvery: 8, truckChance: 0.12 };
export const GBAKA: VehicleConfig = { id: 'gbaka', name: 'Gbaka Express', emoji: '🚐', lanes: 3, capacity: 8, fare: 45, laneCooldown: 0.2, baseSpeed: 13, maxSpeed: 24, accel: 0.12, passengerChance: 0.55, stopEvery: 10, truckChance: 0.18 };

export const GAME_SECONDS = 90;
export const LIVES = 3;
export const INVINCIBLE_SECONDS = 1.6;
export const SPAWN_HORIZON = 110;   // mètres d'avance sur lesquels on génère la route
export const HIT_ZONE: [number, number] = [-1.2, 1.8];
/** Temps de réaction minimal laissé entre deux rangées. */
const MIN_ROW_SECONDS = 0.8;

export type ObstacleKind = 'car' | 'taxi' | 'goat' | 'pothole' | 'truck';
export type Obstacle = { lane: number; span: 1 | 2; kind: ObstacleKind };
export type Item = { lane: number; kind: 'passenger' | 'stop' };
export type Row = { y: number; obstacles: Obstacle[]; items: Item[]; done: boolean };
export type Over = 'time' | 'crash' | null;
export type State = {
  cfg: VehicleConfig; elapsed: number; timeLeft: number; lane: number; cooldown: number; lives: number; invincible: number;
  distance: number; speed: number; money: number; onboard: number; delivered: number; picked: number;
  rows: Row[]; rowsSpawned: number; over: Over; lastEvent: string | null;
};

const pick = (n: number, rnd: () => number) => Math.floor(rnd() * n);
const KINDS: ObstacleKind[] = ['car', 'taxi', 'goat', 'pothole'];

export const initialState = (cfg: VehicleConfig, rnd: () => number = Math.random): State => {
  const s: State = { cfg, elapsed: 0, timeLeft: GAME_SECONDS, lane: Math.floor((cfg.lanes - 1) / 2), cooldown: 0, lives: LIVES, invincible: 0, distance: 0, speed: cfg.baseSpeed, money: 0, onboard: 0, delivered: 0, picked: 0, rows: [], rowsSpawned: 0, over: null, lastEvent: null };
  spawnRows(s, rnd); return s;
};

/** Voies bloquées par une rangée d'obstacles. */
export const blockedLanes = (obstacles: Obstacle[]): Set<number> => { const b = new Set<number>(); for (const o of obstacles) for (let k = 0; k < o.span; k++) b.add(o.lane + k); return b; };
const freeLanes = (lanes: number, obstacles: Obstacle[]) => { const b = blockedLanes(obstacles); return Array.from({ length: lanes }, (_, i) => i).filter(i => !b.has(i)); };

/** Génère une rangée telle que, depuis chaque voie libre de la précédente, une voie libre est à une case au plus : le joueur peut toujours s'en sortir. */
function makeRow(cfg: VehicleConfig, y: number, prevFree: number[], index: number, rnd: () => number): Row {
  for (let attempt = 0; attempt < 50; attempt++) {
    const obstacles: Obstacle[] = []; const taken = new Set<number>();
    const wanted = pick(cfg.lanes, rnd); // 0 à lanes-1 obstacles
    for (let k = 0; k < wanted; k++) {
      const lane = pick(cfg.lanes, rnd); const truck = rnd() < cfg.truckChance && lane < cfg.lanes - 1;
      const span: 1 | 2 = truck ? 2 : 1;
      if (taken.has(lane) || (span === 2 && taken.has(lane + 1))) continue;
      for (let j = 0; j < span; j++) taken.add(lane + j);
      obstacles.push({ lane, span, kind: span === 2 ? 'truck' : KINDS[pick(KINDS.length, rnd)]! });
    }
    const free = freeLanes(cfg.lanes, obstacles);
    if (!free.length) continue;
    if (!prevFree.every(p => free.some(f => Math.abs(f - p) <= 1))) continue; // depuis n'importe quelle voie libre, une voie libre est à une case au plus
    const items: Item[] = [];
    if (index > 0 && index % cfg.stopEvery === 0) items.push({ lane: free[pick(free.length, rnd)]!, kind: 'stop' });
    else if (rnd() < cfg.passengerChance) items.push({ lane: free[pick(free.length, rnd)]!, kind: 'passenger' });
    return { y, obstacles, items, done: false };
  }
  return { y, obstacles: [], items: [], done: false }; // secours : rangée vide
}

function spawnRows(s: State, rnd: () => number) {
  while ((s.rows.length ? s.rows[s.rows.length - 1]!.y : 0) < SPAWN_HORIZON) {
    const last = s.rows[s.rows.length - 1]; const gap = Math.max(18, s.speed * MIN_ROW_SECONDS) + rnd() * 6;
    const y = last ? last.y + gap : 40;
    const prevFree = last ? freeLanes(s.cfg.lanes, last.obstacles) : [];
    s.rows.push(makeRow(s.cfg, y, prevFree, ++s.rowsSpawned, rnd));
  }
}

/** Change de voie (dir = -1 gauche, +1 droite). Retourne false si bloqué par le délai ou le bord. */
export function steer(s: State, dir: -1 | 1): boolean {
  if (s.over || s.cooldown > 0) return false;
  const next = s.lane + dir; if (next < 0 || next >= s.cfg.lanes) return false;
  s.lane = next; s.cooldown = s.cfg.laneCooldown; return true;
}

export function step(s: State, dt: number, rnd: () => number = Math.random) {
  if (s.over) return; dt = Math.min(dt, 0.05); s.lastEvent = null;
  s.elapsed += dt; s.timeLeft -= dt; s.cooldown = Math.max(0, s.cooldown - dt); s.invincible = Math.max(0, s.invincible - dt);
  s.speed = Math.min(s.cfg.maxSpeed, s.cfg.baseSpeed + s.cfg.accel * s.elapsed);
  const move = s.speed * dt; s.distance += move;
  for (const r of s.rows) r.y -= move;
  for (const r of s.rows) {
    if (r.done || r.y < HIT_ZONE[0] || r.y > HIT_ZONE[1]) continue;
    for (const it of r.items) if (it.lane === s.lane) {
      if (it.kind === 'passenger' && s.onboard < s.cfg.capacity) { s.onboard++; s.picked++; it.lane = -99; s.lastEvent = 'pickup'; }
      else if (it.kind === 'stop' && s.onboard > 0) { s.money += s.onboard * s.cfg.fare; s.delivered += s.onboard; s.onboard = 0; it.lane = -99; s.lastEvent = 'deliver'; }
    }
    if (s.invincible <= 0 && blockedLanes(r.obstacles).has(s.lane)) {
      s.lives--; s.invincible = INVINCIBLE_SECONDS; s.onboard = 0; s.lastEvent = 'crash'; r.done = true;
      if (s.lives <= 0) { s.over = 'crash'; return; }
    }
  }
  s.rows = s.rows.filter(r => r.y > -10);
  spawnRows(s, rnd);
  if (s.timeLeft <= 0) { s.timeLeft = 0; s.over = 'time'; }
}

export const score = (s: State) => s.money;
/** Score maximal théorique, large : une livraison par arrêt, véhicule toujours plein. */
export const maxScore = (cfg: VehicleConfig) => Math.ceil((GAME_SECONDS * cfg.maxSpeed) / (cfg.stopEvery * 18)) * cfg.capacity * cfg.fare;

export function ending(s: State): { title: string; text: string } {
  const sc = score(s);
  const rank = s.cfg.id === 'moto' ? [1200, 600] : [1400, 700];
  if (s.over === 'crash') return { title: 'Plus de vies !', text: `Trop de chocs : la course s’arrête là. Vous avez livré ${s.delivered} passager${s.delivered > 1 ? 's' : ''}.` };
  if (sc >= rank[0]!) return { title: 'Roi de la route !', text: `${s.delivered} passagers livrés à bon port. Les clients vous réclament.` };
  if (sc >= rank[1]!) return { title: 'Chauffeur apprécié', text: 'Une belle course. Un peu plus de passagers à chaque arrêt et vous deveniez le roi de la route.' };
  return { title: 'Course terminée', text: 'Ramassez des passagers (🙋) et déposez-les aux arrêts (🏁) : c’est là que se gagne l’argent.' };
}
