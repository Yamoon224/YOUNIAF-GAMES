// Moteur de labyrinthe-quiz (The Bible Labyrinth) : logique pure (sans DOM), testable.
import { shuffle, type RawQuestion, type Question } from '../quiz/engine';

export const CELLS = 6;            // le labyrinthe compte 6 × 6 salles
export const SIZE = 2 * CELLS + 1; // …soit 13 × 13 cases avec les murs
export const GATES = 4;
export const LIGHTS = 6;
export const TIME_LIMIT = 180;     // secondes
export const WRONG_PENALTY = 15;   // secondes perdues par mauvaise réponse
export const EXIT_BONUS = 300;
export const GATE_POINTS = 100;
export const LIGHT_POINTS = 50;
export const GATE_LEVELS: (1 | 2 | 3)[] = [1, 2, 2, 3];
/** Chaque tranche de 2 secondes restantes vaut 1 point. */
export const timeBonus = (timeLeft: number) => Math.floor(timeLeft / 2);
/** Maximum théorique : sortie + 4 portes + 6 lumières + bonus de temps maximal. */
export const MAX_SCORE = EXIT_BONUS + GATES * GATE_POINTS + LIGHTS * LIGHT_POINTS + timeBonus(TIME_LIMIT);

export type Tile = 'wall' | 'path';
export type Maze = { grid: Tile[]; start: number; exit: number; gates: number[]; lights: number[] };
export type Phase = 'playing' | 'question' | 'won' | 'lost';
export type State = {
  maze: Maze; pos: number; phase: Phase; timeLeft: number;
  opened: number[]; collected: number[]; seen: number[]; wrong: number;
  gateQuestions: Question[]; pendingGate: number | null; usedQuestions: string[];
};

export const idx = (r: number, c: number) => r * SIZE + c;
export const rowOf = (i: number) => Math.floor(i / SIZE);
export const colOf = (i: number) => i % SIZE;
const DIRS = [[-1, 0], [1, 0], [0, -1], [0, 1]] as const;
const inside = (r: number, c: number) => r >= 0 && r < SIZE && c >= 0 && c < SIZE;

/** Labyrinthe « parfait » (un seul chemin entre deux points) par parcours en profondeur.
 *  On regénère tant que le chemin principal laisse trop peu de salles à explorer (il faut de la place pour les lumières). */
export function generateMaze(rnd: () => number = Math.random): Maze {
  let maze = buildMaze(rnd);
  for (let tries = 0; tries < 200 && maze.lights.length < LIGHTS; tries++) maze = buildMaze(rnd);
  return maze;
}

function buildMaze(rnd: () => number): Maze {
  const grid: Tile[] = Array(SIZE * SIZE).fill('wall');
  const seen = new Set<number>();
  const stack: [number, number][] = [[0, 0]];
  seen.add(0); grid[idx(1, 1)] = 'path';
  while (stack.length) {
    const [cr, cc] = stack[stack.length - 1]!;
    const next = shuffle([...DIRS], rnd).map(([dr, dc]) => [cr + dr, cc + dc] as const).filter(([r, c]) => r >= 0 && r < CELLS && c >= 0 && c < CELLS && !seen.has(r * CELLS + c));
    if (!next.length) { stack.pop(); continue; }
    const [nr, nc] = next[0]!;
    grid[idx(2 * cr + 1 + (nr - cr), 2 * cc + 1 + (nc - cc))] = 'path'; // on abat le mur entre les deux salles
    grid[idx(2 * nr + 1, 2 * nc + 1)] = 'path';
    seen.add(nr * CELLS + nc); stack.push([nr, nc]);
  }
  const start = idx(1, 1), exit = idx(SIZE - 2, SIZE - 2);
  const path = solve(grid, start, exit);
  const openNeighbours = (i: number) => DIRS.filter(([dr, dc]) => inside(rowOf(i) + dr, colOf(i) + dc) && grid[idx(rowOf(i) + dr, colOf(i) + dc)] === 'path').length;
  // portes réparties le long du chemin, sur des cases de couloir (exactement deux voisins ouverts)
  const gates: number[] = [];
  for (let g = 1; g <= GATES; g++) {
    const target = Math.round((path.length * g) / (GATES + 1));
    for (let d = 0; d < path.length; d++) {
      const cand = [target + d, target - d].map(k => path[k]).find(cell => cell !== undefined && cell !== start && cell !== exit && !gates.includes(cell) && openNeighbours(cell) === 2 && gates.every(o => Math.abs(path.indexOf(o) - path.indexOf(cell)) >= 3));
      if (cand !== undefined) { gates.push(cand); break; }
    }
  }
  // lumières : salles hors du chemin principal (bouts de couloir et embranchements), donc à explorer
  const onPath = new Set(path);
  const rooms: number[] = [];
  for (let r = 0; r < CELLS; r++) for (let c = 0; c < CELLS; c++) { const i = idx(2 * r + 1, 2 * c + 1); if (!onPath.has(i)) rooms.push(i); }
  const lights = shuffle(rooms, rnd).slice(0, LIGHTS);
  return { grid, start, exit, gates: gates.sort((a, b) => path.indexOf(a) - path.indexOf(b)), lights };
}

/** Plus court chemin (liste de cases) entre deux cases ouvertes, ou [] s'il n'existe pas. */
export function solve(grid: Tile[], from: number, to: number, blocked: Set<number> = new Set()): number[] {
  const prev = new Map<number, number>([[from, -1]]); const queue = [from];
  while (queue.length) {
    const cur = queue.shift()!;
    if (cur === to) { const out: number[] = []; for (let k = cur; k !== -1; k = prev.get(k)!) out.push(k); return out.reverse(); }
    for (const [dr, dc] of DIRS) { const r = rowOf(cur) + dr, c = colOf(cur) + dc; if (!inside(r, c)) continue; const n = idx(r, c); if (grid[n] === 'path' && !prev.has(n) && !blocked.has(n)) { prev.set(n, cur); queue.push(n); } }
  }
  return [];
}

export const visible = (s: State) => { const out = new Set<number>(); for (let dr = -2; dr <= 2; dr++) for (let dc = -2; dc <= 2; dc++) { const r = rowOf(s.pos) + dr, c = colOf(s.pos) + dc; if (inside(r, c)) out.add(idx(r, c)); } return out; };
const reveal = (s: State) => { for (const i of visible(s)) if (!s.seen.includes(i)) s.seen.push(i); };

/** Tire une question non encore utilisée du niveau demandé (ou la plus proche), avec choix mélangés. */
export function drawQuestion(bank: RawQuestion[], level: 1 | 2 | 3, used: string[], rnd: () => number = Math.random): Question {
  const pool = [bank.filter(b => b.d === level), bank.filter(b => b.d === 2), bank.filter(b => b.d === 1), bank.filter(b => b.d === 3)].flatMap(p => shuffle(p, rnd));
  const raw = pool.find(b => !used.includes(b.q)) ?? pool[0]!;
  used.push(raw.q);
  const choices = shuffle([raw.a, ...raw.w], rnd);
  return { q: raw.q, choices, correct: choices.indexOf(raw.a), d: raw.d, e: raw.e };
}

export function newGame(bank: RawQuestion[], rnd: () => number = Math.random): State {
  const maze = generateMaze(rnd); const used: string[] = [];
  const s: State = { maze, pos: maze.start, phase: 'playing', timeLeft: TIME_LIMIT, opened: [], collected: [], seen: [], wrong: 0, gateQuestions: maze.gates.map((_, i) => drawQuestion(bank, GATE_LEVELS[i] ?? 2, used, rnd)), pendingGate: null, usedQuestions: used };
  reveal(s); return s;
}

/** Déplacement d'une case. Retourne le type d'événement pour l'interface. */
export type MoveEvent = 'blocked' | 'moved' | 'light' | 'gate' | 'exit' | 'over';
export function move(s: State, dr: number, dc: number): MoveEvent {
  if (s.phase !== 'playing') return 'over';
  const r = rowOf(s.pos) + dr, c = colOf(s.pos) + dc;
  if (!inside(r, c) || s.maze.grid[idx(r, c)] !== 'path') return 'blocked';
  const to = idx(r, c);
  if (s.maze.gates.includes(to) && !s.opened.includes(to)) { s.pendingGate = to; s.phase = 'question'; return 'gate'; }
  s.pos = to; reveal(s);
  if (to === s.maze.exit) { s.phase = 'won'; return 'exit'; }
  if (s.maze.lights.includes(to) && !s.collected.includes(to)) { s.collected.push(to); return 'light'; }
  return 'moved';
}

/** Répond à la question d'une porte. Bonne réponse : la porte s'ouvre. Mauvaise : le temps file et une nouvelle question est posée. */
export function answer(s: State, choice: number, bank: RawQuestion[], rnd: () => number = Math.random): boolean {
  if (s.phase !== 'question' || s.pendingGate === null) throw new Error('Aucune question en cours.');
  const gi = s.maze.gates.indexOf(s.pendingGate); const q = s.gateQuestions[gi]!;
  if (choice === q.correct) { s.opened.push(s.pendingGate); s.pos = s.pendingGate; s.pendingGate = null; s.phase = 'playing'; reveal(s); return true; }
  s.wrong++; s.timeLeft = Math.max(0, s.timeLeft - WRONG_PENALTY);
  s.gateQuestions[gi] = drawQuestion(bank, GATE_LEVELS[gi] ?? 2, s.usedQuestions, rnd);
  if (s.timeLeft <= 0) s.phase = 'lost';
  return false;
}
/** Recule d'une porte sans répondre. */
export function leaveGate(s: State) { if (s.phase === 'question') { s.pendingGate = null; s.phase = 'playing'; } }

export function tick(s: State, dt: number) {
  if (s.phase !== 'playing' && s.phase !== 'question') return;
  s.timeLeft = Math.max(0, s.timeLeft - Math.min(dt, 0.5));
  if (s.timeLeft <= 0) s.phase = 'lost';
}

/** Score d'une partie réussie : sortie + portes + lumières + secondes restantes. Une partie perdue ne rapporte rien. */
export function score(s: State): number {
  if (s.phase !== 'won') return 0;
  return EXIT_BONUS + s.opened.length * GATE_POINTS + s.collected.length * LIGHT_POINTS + timeBonus(s.timeLeft);
}

export type Ending = { title: string; text: string };
export function ending(s: State): Ending {
  if (s.phase === 'lost') return { title: 'Le temps est écoulé', text: 'La lumière s’éteint avant la sortie. Retentez votre chance : le labyrinthe est différent à chaque partie.' };
  const sc = score(s);
  if (sc >= 950) return { title: 'Lumière retrouvée !', text: 'Vous avez traversé le labyrinthe avec sagesse et rapidité. Beau parcours !' };
  if (sc >= 800) return { title: 'Sortie atteinte', text: 'Bravo, vous voilà sorti du labyrinthe. Il restait des lumières à découvrir.' };
  return { title: 'Sauvé de justesse', text: 'Vous avez trouvé la sortie, de peu. Un peu plus d’exploration et de rapidité feraient la différence.' };
}
