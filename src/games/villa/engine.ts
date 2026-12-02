// Moteur de « La Villa des secrets » : enquête en huis clos générée au hasard, avec solution unique prouvée.
// Logique pure (sans DOM), testable.
//
// Règle du jeu : 6 suspects, chacun seul dans une pièce différente et tenant un objet différent au moment du drame.
// La victime est retrouvée dans une pièce Y, tuée avec l'objet X : le coupable est celui qui était en Y avec X.
// Des indices (toujours vrais) permettent de déduire qui c'est. Un solveur garantit que les indices du paquet
// désignent un seul coupable possible.
import { shuffle } from '../quiz/engine';

export const N = 6;
export const SUSPECTS = [
  { name: 'Aminata', role: 'la gouvernante' }, { name: 'Kofi', role: 'le jardinier' }, { name: 'Fatou', role: 'la nièce' },
  { name: 'Yao', role: 'le médecin' }, { name: 'Mariam', role: 'l’avocate' }, { name: 'Tunde', role: 'le chauffeur' },
] as const;
export const ROOMS = [
  { name: 'Salon', def: 'le salon', loc: 'dans le salon' }, { name: 'Cuisine', def: 'la cuisine', loc: 'dans la cuisine' },
  { name: 'Bibliothèque', def: 'la bibliothèque', loc: 'dans la bibliothèque' }, { name: 'Véranda', def: 'la véranda', loc: 'dans la véranda' },
  { name: 'Cave', def: 'la cave', loc: 'dans la cave' }, { name: 'Bureau', def: 'le bureau', loc: 'dans le bureau' },
] as const;
export const OBJECTS = [
  { name: 'Chandelier', def: 'le chandelier' }, { name: 'Coupe-papier', def: 'le coupe-papier' }, { name: 'Corde', def: 'la corde' },
  { name: 'Poison', def: 'le poison' }, { name: 'Tisonnier', def: 'le tisonnier' }, { name: 'Statuette', def: 'la statuette' },
] as const;
export const VICTIM = 'Maître Okonkwo';

export const MIN_CLUES_TO_ACCUSE = 4;
export const MAX_ACCUSATIONS = 2;
export const BASE_SCORE = 1000;
export const CLUE_COST = 40;
export const WRONG_COST = 200;
export const MIN_SCORE = 200;
export const MAX_SCORE = BASE_SCORE - CLUE_COST * MIN_CLUES_TO_ACCUSE;

export type ClueKind = 'roomIs' | 'roomNot' | 'objIs' | 'objNot' | 'link' | 'linkNot' | 'roomEither' | 'objEither';
export type Clue = { kind: ClueKind; a: number; b: number; c?: number };
export type Truth = { rooms: number[]; objs: number[] };
export type Puzzle = { truth: Truth; culprit: number; crimeRoom: number; weapon: number; deck: Clue[]; solvedAt: number };

// ---------- permutations de 0..5 (720) et leurs inverses, en tables à plat pour la vitesse ----------
const PERMS: number[][] = [];
(function build(cur: number[]) { if (cur.length === N) { PERMS.push(cur); return; } for (let i = 0; i < N; i++) if (!cur.includes(i)) build([...cur, i]); })([]);
const NP = PERMS.length;
const P = new Int8Array(NP * N);   // P[p*N+s] = valeur de la permutation p en s
const IP = new Int8Array(NP * N);  // IP[p*N+v] = position de la valeur v dans la permutation p
PERMS.forEach((perm, pi) => perm.forEach((v, i) => { P[pi * N + i] = v; IP[pi * N + v] = i; }));
const permIndex = (perm: number[]) => PERMS.findIndex(q => q.every((v, i) => v === perm[i]));

type Pred = (ri: number, oi: number) => boolean;
/** Prédicat « cet indice est vrai dans le monde (ri, oi) » ; ri = permutation suspect→pièce, oi = suspect→objet. */
function predicate(c: Clue): Pred {
  const { a, b } = c; const cc = c.c ?? -1;
  switch (c.kind) {
    case 'roomIs': return ri => P[ri * N + a] === b;
    case 'roomNot': return ri => P[ri * N + a] !== b;
    case 'objIs': return (_, oi) => P[oi * N + a] === b;
    case 'objNot': return (_, oi) => P[oi * N + a] !== b;
    case 'link': return (ri, oi) => P[oi * N + IP[ri * N + a]!] === b;
    case 'linkNot': return (ri, oi) => P[oi * N + IP[ri * N + a]!] !== b;
    case 'roomEither': return ri => { const r = P[ri * N + a]; return r === b || r === cc; };
    case 'objEither': return (_, oi) => { const s = IP[oi * N + a]; return s === b || s === cc; };
  }
}
export const holds = (c: Clue, t: Truth) => predicate(c)(permIndex(t.rooms), permIndex(t.objs));

/** Tous les mondes compatibles avec le crime : la personne dans la pièce Y tient l'arme X. Encodés ri * 720 + oi. Mis en cache. */
const worldCache = new Map<number, Uint32Array>();
function crimeWorlds(Y: number, X: number): Uint32Array {
  const k = Y * N + X; const hit = worldCache.get(k); if (hit) return hit;
  const out: number[] = [];
  for (let ri = 0; ri < NP; ri++) { const person = IP[ri * N + Y]!; for (let oi = 0; oi < NP; oi++) if (P[oi * N + person] === X) out.push(ri * NP + oi); }
  const w = Uint32Array.from(out); worldCache.set(k, w); return w;
}
function filterWorlds(w: Uint32Array, c: Clue): Uint32Array {
  const f = predicate(c); const out = new Uint32Array(w.length); let n = 0;
  for (let k = 0; k < w.length; k++) { const code = w[k]!; const ri = (code / NP) | 0; if (f(ri, code - ri * NP)) out[n++] = code; }
  return out.subarray(0, n);
}
/** Masque binaire des coupables encore possibles (bit s = le suspect s peut être le coupable). */
function culpritMask(w: Uint32Array, Y: number): number {
  let m = 0; for (let k = 0; k < w.length; k++) { m |= 1 << IP[((w[k]! / NP) | 0) * N + Y]!; if (m === (1 << N) - 1) break; }
  return m;
}
const popcount = (m: number) => { let n = 0; while (m) { n += m & 1; m >>= 1; } return n; };
const bits = (m: number) => Array.from({ length: N }, (_, i) => i).filter(i => (m >> i) & 1);
const culprits = (w: Uint32Array, Y: number) => ({ size: popcount(culpritMask(w, Y)) });

/** Coupables encore possibles après une liste d'indices (le solveur du jeu). */
export function possibleCulprits(clues: Clue[], Y: number, X: number): number[] {
  let w = crimeWorlds(Y, X); for (const c of clues) w = filterWorlds(w, c);
  return bits(culpritMask(w, Y));
}

/** Retire un indice inutile (le coupable reste unique sans lui), choisi au hasard. Retourne false s'il n'y en a plus. Une seule passe sur les mondes. */
function dropOneRedundant(clues: Clue[], Y: number, X: number, rnd: () => number): Clue[] | null {
  const base = crimeWorlds(Y, X); const preds = clues.map(predicate);
  let alwaysOk = 0; const onlyBroken = new Array<number>(clues.length).fill(0);
  for (let k = 0; k < base.length; k++) {
    const code = base[k]!; const ri = (code / NP) | 0, oi = code - ri * NP;
    let failed = -1, count = 0;
    for (let j = 0; j < preds.length && count < 2; j++) if (!preds[j]!(ri, oi)) { count++; failed = j; }
    const bit = 1 << IP[ri * N + Y]!;
    if (count === 0) alwaysOk |= bit; else if (count === 1) onlyBroken[failed]! |= bit;
  }
  const removable = clues.map((_, j) => j).filter(j => popcount(alwaysOk | onlyBroken[j]!) === 1);
  if (!removable.length) return null;
  const drop = removable[pick(removable.length, rnd)]!;
  return clues.filter((_, j) => j !== drop);
}

// ---------- génération ----------
const key = (c: Clue) => `${c.kind}:${c.a}:${c.b}:${c.c ?? ''}`;
const pick = (n: number, rnd: () => number) => Math.floor(rnd() * n);
const other = (n: number, not: number[], rnd: () => number) => { let v: number; do { v = pick(n, rnd); } while (not.includes(v)); return v; };

/** Tire au hasard un indice VRAI dans la vérité. */
function randomTrueClue(t: Truth, rnd: () => number): Clue {
  const who = pick(N, rnd), roomOf = (s: number) => t.rooms[s]!, objOf = (s: number) => t.objs[s]!;
  const personIn = (room: number) => t.rooms.indexOf(room);
  switch (pick(8, rnd)) {
    case 0: return { kind: 'roomIs', a: who, b: roomOf(who) };
    case 1: return { kind: 'roomNot', a: who, b: other(N, [roomOf(who)], rnd) };
    case 2: return { kind: 'objIs', a: who, b: objOf(who) };
    case 3: return { kind: 'objNot', a: who, b: other(N, [objOf(who)], rnd) };
    case 4: { const room = pick(N, rnd); return { kind: 'link', a: room, b: objOf(personIn(room)) }; }
    case 5: { const room = pick(N, rnd); return { kind: 'linkNot', a: room, b: other(N, [objOf(personIn(room))], rnd) }; }
    case 6: { const r2 = other(N, [roomOf(who)], rnd); return rnd() < 0.5 ? { kind: 'roomEither', a: who, b: roomOf(who), c: r2 } : { kind: 'roomEither', a: who, b: r2, c: roomOf(who) }; }
    default: { const obj = pick(N, rnd); const holder = t.objs.indexOf(obj); const s2 = other(N, [holder], rnd); return rnd() < 0.5 ? { kind: 'objEither', a: obj, b: holder, c: s2 } : { kind: 'objEither', a: obj, b: s2, c: holder }; }
  }
}

/** Un indice qui désigne directement le coupable ou répète l'énoncé ne doit pas figurer dans le paquet. */
function forbidden(c: Clue, culprit: number, Y: number, X: number): boolean {
  return (c.kind === 'roomIs' && c.a === culprit && c.b === Y) || (c.kind === 'objIs' && c.a === culprit && c.b === X) || (c.kind === 'link' && c.a === Y && c.b === X);
}

export const MIN_SOLVED_AT = 7;
export const MAX_SOLVED_AT = 10;
const DECK_SIZE = 10;

/** Ordonne les indices pour retarder la résolution : les plus faibles d'abord, les décisifs à la fin. */
function delayOrder(deck: Clue[], Y: number, X: number, rnd: () => number): { order: Clue[]; solvedAt: number } {
  let worlds = crimeWorlds(Y, X); const remaining = [...deck]; const order: Clue[] = []; let solvedAt = -1;
  while (remaining.length) {
    const scored = remaining.map(c => { const w = filterWorlds(worlds, c); return { c, w, unique: popcount(culpritMask(w, Y)) === 1 }; });
    const safe = scored.filter(s => !s.unique && s.w.length < worlds.length);
    const pool = (safe.length ? safe : scored).sort((p, q) => q.w.length - p.w.length); // le plus faible d'abord
    const choice = pool[pick(Math.min(2, pool.length), rnd)]!; // un peu de hasard parmi les deux plus faibles
    order.push(choice.c); worlds = choice.w; remaining.splice(remaining.indexOf(choice.c), 1);
    if (solvedAt < 0 && choice.unique) solvedAt = order.length;
  }
  return { order, solvedAt };
}

export function generatePuzzle(rnd: () => number = Math.random): Puzzle {
  for (let attempt = 0; attempt < 300; attempt++) {
    const rooms = shuffle([0, 1, 2, 3, 4, 5], rnd), objs = shuffle([0, 1, 2, 3, 4, 5], rnd);
    const truth: Truth = { rooms, objs };
    const culprit = pick(N, rnd), Y = rooms[culprit]!, X = objs[culprit]!;
    // 1. des indices vrais et utiles jusqu'à ce que le coupable soit unique, puis on retire le superflu
    let worlds = crimeWorlds(Y, X); let chosen: Clue[] = []; const seen = new Set<string>();
    for (let guard = 0; guard < 400 && culprits(worlds, Y).size > 1; guard++) {
      const c = randomTrueClue(truth, rnd); const k = key(c);
      if (seen.has(k) || forbidden(c, culprit, Y, X)) continue; seen.add(k);
      const next = filterWorlds(worlds, c); if (next.length < worlds.length) { worlds = next; chosen.push(c); }
    }
    if (culprits(worlds, Y).size !== 1) continue;
    for (let next = dropOneRedundant(chosen, Y, X, rnd); next; next = dropOneRedundant(chosen, Y, X, rnd)) chosen = next;
    // 2. des indices vrais supplémentaires, pour qu'aucun indice ne soit à lui seul décisif, puis on ordonne le paquet
    const deck = [...chosen];
    for (let guard = 0; guard < 400 && deck.length < Math.max(DECK_SIZE, chosen.length + 1); guard++) {
      const c = randomTrueClue(truth, rnd); const k = key(c);
      if (seen.has(k) || forbidden(c, culprit, Y, X)) continue; seen.add(k); deck.push(c);
    }
    const { order, solvedAt } = delayOrder(deck, Y, X, rnd);
    if (solvedAt < MIN_SOLVED_AT || solvedAt > MAX_SOLVED_AT) continue;
    return { truth, culprit, crimeRoom: Y, weapon: X, deck: order, solvedAt };
  }
  throw new Error('Impossible de générer une affaire.');
}

// ---------- texte des indices ----------
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
export function clueText(c: Clue): string {
  const S = (i: number) => SUSPECTS[i]!.name, R = (i: number) => ROOMS[i]!, O = (i: number) => OBJECTS[i]!;
  switch (c.kind) {
    case 'roomIs': return `${S(c.a)} se trouvait ${R(c.b).loc} au moment du drame.`;
    case 'roomNot': return `${S(c.a)} n’était pas ${R(c.b).loc}.`;
    case 'objIs': return `${S(c.a)} tenait ${O(c.b).def} à la main.`;
    case 'objNot': return `${S(c.a)} ne tenait pas ${O(c.b).def}.`;
    case 'link': return `La personne qui était ${R(c.a).loc} tenait ${O(c.b).def}.`;
    case 'linkNot': return `La personne qui était ${R(c.a).loc} ne tenait pas ${O(c.b).def}.`;
    case 'roomEither': return `${S(c.a)} était soit ${R(c.b).loc}, soit ${R(c.c!).loc}.`;
    case 'objEither': return `${cap(O(c.a).def)} était tenu soit par ${S(c.b)}, soit par ${S(c.c!)}.`;
  }
}
const SOURCES = ['Témoignage de la cuisinière', 'Message trouvé dans le tiroir', 'Observation du commissaire', 'Carnet retrouvé près du piano', 'Déclaration d’un voisin', 'Note laissée sur la table', 'Photographie prise ce soir-là', 'Témoin croisé dans le couloir'];
export const clueSource = (index: number) => SOURCES[index % SOURCES.length]!;

// ---------- partie ----------
export type Game = { puzzle: Puzzle; revealed: number; wrong: number; phase: 'investigating' | 'won' | 'lost'; lastWrong: number | null };
export const newGame = (rnd: () => number = Math.random): Game => ({ puzzle: generatePuzzle(rnd), revealed: 0, wrong: 0, phase: 'investigating', lastWrong: null });
export const reveal = (g: Game): Clue | null => (g.phase === 'investigating' && g.revealed < g.puzzle.deck.length ? g.puzzle.deck[g.revealed++]! : null);
export const canAccuse = (g: Game) => g.phase === 'investigating' && g.revealed >= MIN_CLUES_TO_ACCUSE;

/** Accuse un suspect. Retourne true si c'est le bon coupable. */
export function accuse(g: Game, suspect: number): boolean {
  if (!canAccuse(g)) throw new Error('Il faut d’abord rassembler quelques indices.');
  if (suspect === g.puzzle.culprit) { g.phase = 'won'; return true; }
  g.wrong++; g.lastWrong = suspect; if (g.wrong >= MAX_ACCUSATIONS) g.phase = 'lost';
  return false;
}
/** Score : 1000 − 40 par indice consulté − 200 par fausse accusation (minimum 200) ; 0 si le coupable s'échappe. */
export function score(g: Game): number {
  if (g.phase !== 'won') return 0;
  return Math.max(MIN_SCORE, BASE_SCORE - CLUE_COST * g.revealed - WRONG_COST * g.wrong);
}
export function ending(g: Game): { title: string; text: string } {
  if (g.phase === 'lost') return { title: 'Le coupable s’échappe', text: 'Deux accusations erronées : les soupçons se sont dispersés et le véritable coupable a quitté la villa.' };
  if (g.wrong === 0 && g.revealed <= g.puzzle.solvedAt) return { title: 'Maître enquêteur', text: `Déduction parfaite : cette affaire se résolvait avec ${g.puzzle.solvedAt} indices, et vous n’avez accusé personne à tort.` };
  if (g.wrong === 0) return { title: 'Bon limier', text: `Vous avez démasqué le coupable du premier coup, avec ${g.revealed} indices. Un peu moins et c’était parfait.` };
  return { title: 'Enquêteur persévérant', text: 'L’affaire est résolue, au prix d’une fausse piste. L’important est d’avoir tenu bon !' };
}
