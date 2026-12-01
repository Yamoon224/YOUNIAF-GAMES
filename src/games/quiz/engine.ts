// Moteur de quiz générique : un jeu = une banque de questions + une configuration.
export type Difficulty = 1 | 2 | 3;
/** Question telle qu'écrite dans une banque : `a` est la bonne réponse, `w` les trois mauvaises. */
export type RawQuestion = { q: string; a: string; w: [string, string, string]; d: Difficulty; e?: string };
/** Question prête à jouer : choix mélangés, index de la bonne réponse. */
export type Question = { q: string; choices: string[]; correct: number; d: Difficulty; e?: string | undefined };

export const QUESTIONS_PER_GAME = 10;
export const SECONDS_PER_QUESTION = 20;
export const BASE_POINTS = 100;
export const MAX_TIME_BONUS = 50;
export const STREAK_STEP = 10;
export const MAX_STREAK_BONUS = 50;
/** Progression : 3 faciles, 4 moyennes, 3 difficiles. */
export const PROFILE: Difficulty[] = [1, 1, 1, 2, 2, 2, 2, 3, 3, 3];
/** Score maximal théorique d'une partie (sert à régler les limites anti-triche côté serveur). */
export const MAX_SCORE = QUESTIONS_PER_GAME * (BASE_POINTS + MAX_TIME_BONUS)
  + Array.from({ length: QUESTIONS_PER_GAME }, (_, i) => Math.min(MAX_STREAK_BONUS, STREAK_STEP * i)).reduce((a, b) => a + b, 0);

export function shuffle<T>(items: T[], rnd: () => number = Math.random): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j]!, a[i]!]; }
  return a;
}

/** Tire les questions de la partie selon le profil de difficulté, sans doublon, avec des choix mélangés. */
export function buildQuiz(bank: RawQuestion[], rnd: () => number = Math.random): Question[] {
  const pools: Record<Difficulty, RawQuestion[]> = { 1: shuffle(bank.filter(b => b.d === 1), rnd), 2: shuffle(bank.filter(b => b.d === 2), rnd), 3: shuffle(bank.filter(b => b.d === 3), rnd) };
  const taken = new Set<RawQuestion>();
  return PROFILE.map(level => {
    // si un niveau manque de questions, on pioche dans les niveaux voisins
    const raw = [pools[level], pools[2], pools[1], pools[3]].flatMap(p => p).find(r => !taken.has(r));
    if (!raw) throw new Error('Banque de questions insuffisante.');
    taken.add(raw);
    const choices = shuffle([raw.a, ...raw.w], rnd);
    return { q: raw.q, choices, correct: choices.indexOf(raw.a), d: raw.d, e: raw.e };
  });
}

/** Points d'une réponse : base + bonus de rapidité + bonus de série (réponses justes consécutives avant celle-ci). */
export function points(correct: boolean, secondsLeft: number, streakBefore: number): number {
  if (!correct) return 0;
  const time = Math.round(MAX_TIME_BONUS * Math.min(1, Math.max(0, secondsLeft) / SECONDS_PER_QUESTION));
  return BASE_POINTS + time + Math.min(MAX_STREAK_BONUS, STREAK_STEP * streakBefore);
}

/** Contrôle qualité d'une banque : retourne la liste des problèmes (vide si tout va bien). */
export function validateBank(bank: RawQuestion[]): string[] {
  const problems: string[] = [];
  const seen = new Set<string>();
  const norm = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('fr').replace(/\s+/g, ' ').trim(); // les symboles (+ − ÷) restent significatifs
  bank.forEach((r, i) => {
    const id = `#${i + 1} « ${r.q.slice(0, 40)} »`;
    const answers = [r.a, ...r.w];
    if (answers.some(x => !x || !x.trim())) problems.push(`${id} : réponse vide`);
    if (new Set(answers.map(norm)).size !== 4) problems.push(`${id} : les 4 réponses doivent être distinctes`);
    if (![1, 2, 3].includes(r.d)) problems.push(`${id} : difficulté invalide`);
    if (seen.has(norm(r.q))) problems.push(`${id} : question en double`);
    seen.add(norm(r.q));
  });
  for (const level of [1, 2, 3] as const) {
    const need = PROFILE.filter(p => p === level).length * 4; // au moins 4 parties différentes de variété
    if (bank.filter(b => b.d === level).length < need) problems.push(`Niveau ${level} : au moins ${need} questions conseillées`);
  }
  return problems;
}
