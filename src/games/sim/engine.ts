// Moteur générique de simulation par décisions : une configuration (jauges, érosion, fins) + une banque de dilemmes.
// Utilisé par « CEO : Boss ou Catastrophe ? » et « Président : Mon pays, mes règles ».
export type Effects = Record<string, number>;
export type Choice = {
  label: string; effects: Effects; outcome: string;
  /** Avec la probabilité p, le choix tourne mal : ces effets remplacent les effets normaux. */
  risk?: { p: number; effects: Effects; outcome: string };
};
export type Scenario = { id: string; theme: string; title: string; text: string; choices: [Choice, Choice, Choice] };
export type Ending = { title: string; text: string };

export type SimConfig = {
  slug: string;
  rounds: number;
  /** Identifiants des jauges, dans l'ordre d'affichage. */
  gauges: string[];
  labels: Record<string, string>;
  start: number;
  /** Variation automatique de chaque jauge à chaque tour (charges, usure, concurrence…). */
  drift: Record<string, number>;
  pointsPerRound: number;
  /** Points par point de jauge en fin de partie réussie. */
  gaugePoints: number;
  /** Bonus si toutes les jauges restent à au moins `balanceFloor`. */
  balanceFloor: number;
  balanceBonus: number;
  /** Fin quand une jauge tombe à zéro. */
  fails: Record<string, Ending>;
  /** Fins de partie réussie, du meilleur seuil au plus bas ; `fallback` si aucun seuil n'est atteint. */
  endings: { min: number; ending: Ending }[];
  fallback: Ending;
};

export type State = { round: number; gauges: Record<string, number>; deck: Scenario[]; over: string | null };
export type Resolution = { effects: Record<string, number>; outcome: string; risky: boolean; over: string | null };

export const clamp = (v: number) => Math.min(100, Math.max(0, v));
export const maxScore = (c: SimConfig) => c.rounds * c.pointsPerRound + c.gauges.length * 100 * c.gaugePoints + c.balanceBonus;

export function shuffle<T>(items: T[], rnd: () => number = Math.random): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j]!, a[i]!]; }
  return a;
}

/** Tire les dilemmes de la partie : jamais deux fois de suite le même thème quand c'est possible. */
export function drawDeck(bank: Scenario[], n: number, rnd: () => number = Math.random): Scenario[] {
  const pool = shuffle(bank, rnd); const deck: Scenario[] = [];
  while (deck.length < n && pool.length) {
    const prev = deck[deck.length - 1]?.theme;
    const i = pool.findIndex(s => s.theme !== prev);
    deck.push(pool.splice(i === -1 ? 0 : i, 1)[0]!);
  }
  return deck;
}

export function initialState(c: SimConfig, bank: Scenario[], rnd: () => number = Math.random): State {
  return { round: 0, gauges: Object.fromEntries(c.gauges.map(g => [g, c.start])), deck: drawDeck(bank, c.rounds, rnd), over: null };
}
export const current = (s: State) => s.deck[s.round];

/** Applique un choix. Modifie `s`. `rnd` sert au risque et à une petite variation (±2) des effets concernés. */
export function resolve(c: SimConfig, s: State, choiceIndex: number, rnd: () => number = Math.random): Resolution {
  const scenario = current(s); if (!scenario || s.over) throw new Error('Partie terminée.');
  const choice = scenario.choices[choiceIndex]; if (!choice) throw new Error('Choix invalide.');
  const risky = !!choice.risk && rnd() < choice.risk.p;
  const base = risky ? choice.risk!.effects : choice.effects;
  const total: Record<string, number> = {};
  for (const g of c.gauges) {
    const jitter = base[g] ? Math.round((rnd() - 0.5) * 4) : 0;
    total[g] = (base[g] ?? 0) + jitter + (c.drift[g] ?? 0);
  }
  for (const g of c.gauges) s.gauges[g] = clamp(s.gauges[g]! + total[g]!);
  s.round++;
  s.over = c.gauges.find(g => s.gauges[g]! <= 0) ?? null;
  return { effects: total, outcome: risky ? choice.risk!.outcome : choice.outcome, risky, over: s.over };
}

export const finished = (c: SimConfig, s: State) => s.over !== null || s.round >= c.rounds;
export const survived = (c: SimConfig, s: State) => s.over === null && s.round >= c.rounds;
export const gaugeSum = (c: SimConfig, s: State) => c.gauges.reduce((t, g) => t + s.gauges[g]!, 0);

export function finalScore(c: SimConfig, s: State): number {
  const base = s.round * c.pointsPerRound;
  if (!survived(c, s)) return base;
  return base + gaugeSum(c, s) * c.gaugePoints + (c.gauges.every(g => s.gauges[g]! >= c.balanceFloor) ? c.balanceBonus : 0);
}

export function ending(c: SimConfig, s: State): Ending {
  if (s.over) return c.fails[s.over]!;
  const score = finalScore(c, s);
  return c.endings.find(e => score >= e.min)?.ending ?? c.fallback;
}

/** Contrôle qualité : retourne la liste des problèmes (vide si tout va bien). */
export function validateBank(c: SimConfig, bank: Scenario[]): string[] {
  const problems: string[] = []; const ids = new Set<string>();
  if (bank.length < c.rounds * 2) problems.push(`Au moins ${c.rounds * 2} dilemmes conseillés pour varier les parties`);
  for (const g of c.gauges) { if (!c.labels[g]) problems.push(`Jauge ${g} : libellé manquant`); if (!c.fails[g]) problems.push(`Jauge ${g} : fin manquante`); }
  for (const s of bank) {
    if (ids.has(s.id)) problems.push(`${s.id} : identifiant en double`); ids.add(s.id);
    if (s.choices.length !== 3) problems.push(`${s.id} : 3 choix attendus`);
    for (const [i, ch] of s.choices.entries()) {
      const tag = `${s.id}#${i + 1}`;
      if (!ch.label || !ch.outcome) problems.push(`${tag} : texte manquant`);
      if (Object.keys(ch.effects).length === 0) problems.push(`${tag} : aucun effet`);
      if (ch.risk && (ch.risk.p <= 0 || ch.risk.p >= 1)) problems.push(`${tag} : probabilité de risque invalide`);
      for (const e of [ch.effects, ...(ch.risk ? [ch.risk.effects] : [])]) for (const [k, v] of Object.entries(e)) {
        if (!c.gauges.includes(k)) problems.push(`${tag} : jauge inconnue « ${k} »`);
        if (Math.abs(v) > 25) problems.push(`${tag} : effet trop fort (${v})`);
      }
    }
  }
  return problems;
}
