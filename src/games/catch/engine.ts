// Moteur d'Attrape-mangues : un panier en bas, des fruits (et des pierres) qui tombent. Logique pure, testable.
// Toutes les positions sont en proportion de l'écran : x de 0 (gauche) à 1 (droite), y de 0 (haut) à 1 (bas).
export const SECONDS = 60;
export const LIVES = 3;
export const BASKET_Y = 0.92;
export const BASKET_HALF = 0.09;
export const BASKET_SPEED = 1.8;     // largeurs d'écran par seconde
export const FALL_START = 0.55;      // hauteurs d'écran par seconde
export const FALL_MAX = 1.15;
export const MIN_INTERVAL = 0.36;    // temps minimal entre deux objets : tout reste atteignable
export const MAX_STEP_X = 0.58;      // écart maximal entre deux objets consécutifs (< BASKET_SPEED × MIN_INTERVAL)
export const COMBO_BONUS_MAX = 10;

export type Kind = 'mango' | 'pineapple' | 'gold' | 'stone';
export const VALUE: Record<Exclude<Kind, 'stone'>, number> = { mango: 10, pineapple: 20, gold: 50 };
export type Item = { x: number; y: number; kind: Kind; done: boolean };
export type State = { elapsed: number; timeLeft: number; lives: number; points: number; basketX: number; target: number; items: Item[]; nextSpawn: number; lastX: number; combo: number; caught: number; missed: number; over: boolean; event: 'fruit' | 'gold' | 'hit' | 'miss' | null };

export const initialState = (): State => ({ elapsed: 0, timeLeft: SECONDS, lives: LIVES, points: 0, basketX: 0.5, target: 0.5, items: [], nextSpawn: 0.6, lastX: 0.5, combo: 0, caught: 0, missed: 0, over: false, event: null });
export const setTarget = (s: State, x: number) => { s.target = Math.min(1 - BASKET_HALF, Math.max(BASKET_HALF, x)); };
export const fallSpeed = (elapsed: number) => Math.min(FALL_MAX, FALL_START + elapsed * 0.011);
export const spawnInterval = (elapsed: number) => Math.max(MIN_INTERVAL, 0.62 - elapsed * 0.0045);
const stoneChance = (elapsed: number) => Math.min(0.3, 0.16 + elapsed * 0.0025);

function spawn(s: State, rnd: () => number) {
  const x = Math.min(0.94, Math.max(0.06, s.lastX + (rnd() * 2 - 1) * MAX_STEP_X));
  const r = rnd(); const stone = r < stoneChance(s.elapsed);
  const kind: Kind = stone ? 'stone' : rnd() < 0.07 ? 'gold' : rnd() < 0.25 ? 'pineapple' : 'mango';
  s.items.push({ x, y: -0.05, kind, done: false }); s.lastX = x;
}

export function step(s: State, dt: number, rnd: () => number = Math.random) {
  if (s.over) return; dt = Math.min(dt, 0.05); s.event = null;
  s.elapsed += dt; s.timeLeft -= dt;
  const d = s.target - s.basketX; const move = Math.min(Math.abs(d), BASKET_SPEED * dt); s.basketX += Math.sign(d) * move;
  s.nextSpawn -= dt; while (s.nextSpawn <= 0) { spawn(s, rnd); s.nextSpawn += spawnInterval(s.elapsed); }
  const v = fallSpeed(s.elapsed);
  for (const it of s.items) {
    if (it.done) continue; const prev = it.y; it.y += v * dt;
    if (prev < BASKET_Y && it.y >= BASKET_Y) {
      const inBasket = Math.abs(it.x - s.basketX) <= BASKET_HALF + 0.02; it.done = true;
      if (it.kind === 'stone') { if (inBasket) { s.lives--; s.combo = 0; s.event = 'hit'; if (s.lives <= 0) { s.over = true; return; } } }
      else if (inBasket) { s.points += VALUE[it.kind] + Math.min(COMBO_BONUS_MAX, s.combo); s.combo++; s.caught++; s.event = it.kind === 'gold' ? 'gold' : 'fruit'; }
      else { s.combo = 0; s.missed++; s.event = 'miss'; }
    }
  }
  s.items = s.items.filter(i => i.y < 1.1);
  if (s.timeLeft <= 0) { s.timeLeft = 0; s.over = true; }
}

export const score = (s: State) => s.points;
export function ending(s: State): { title: string; text: string } {
  if (s.lives <= 0) return { title: 'Aïe, trop de pierres !', text: `Trois pierres dans le panier : la récolte s’arrête. Vous avez tout de même attrapé ${s.caught} fruit${s.caught > 1 ? 's' : ''}.` };
  if (s.points >= 2000) return { title: 'Maître cueilleur !', text: `Une récolte exceptionnelle : ${s.caught} fruits dans le panier.` };
  if (s.points >= 1000) return { title: 'Bon cueilleur', text: 'Une belle récolte. Visez les ananas et les mangues dorées pour aller plus haut.' };
  return { title: 'Récolte terminée', text: 'Enchaînez les fruits sans en rater pour gagner des points bonus, et évitez les pierres 🪨.' };
}
