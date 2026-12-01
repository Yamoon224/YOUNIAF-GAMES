// Moteur de « Ma cité africaine » : logique pure (sans DOM), testable.
export const SIZE = 7;
export const YEARS = 12;
export const ACTIONS_PER_YEAR = 2;
export const START_MONEY = 150;
export const MAX_MONEY_SCORED = 400;

export type BuildingId = 'house' | 'market' | 'school' | 'clinic' | 'water' | 'solar' | 'factory' | 'park';
export type Building = { id: BuildingId; name: string; emoji: string; cost: number; upkeep: number; desc: string };
export const BUILDINGS: Record<BuildingId, Building> = {
  house: { id: 'house', name: 'Maisons', emoji: '🏠', cost: 15, upkeep: 0, desc: 'Logent 10 habitants si l’eau est proche (5 sinon). Ils paient des impôts.' },
  water: { id: 'water', name: 'Château d’eau', emoji: '💧', cost: 25, upkeep: 1, desc: 'Eau potable pour les maisons à 2 cases ou moins.' },
  solar: { id: 'solar', name: 'Centrale solaire', emoji: '☀️', cost: 40, upkeep: 2, desc: 'Électricité pour les maisons à 3 cases ou moins.' },
  clinic: { id: 'clinic', name: 'Clinique', emoji: '🏥', cost: 45, upkeep: 3, desc: 'Soins pour les maisons à 2 cases ou moins.' },
  school: { id: 'school', name: 'École', emoji: '🏫', cost: 40, upkeep: 2, desc: 'Éducation pour les maisons à 2 cases ou moins.' },
  market: { id: 'market', name: 'Marché', emoji: '🛒', cost: 30, upkeep: 1, desc: 'Rapporte 4 FCFA par an + 0,5 par maison à 2 cases ou moins ; plaît aux habitants.' },
  park: { id: 'park', name: 'Arbre à palabres', emoji: '🌳', cost: 15, upkeep: 1, desc: 'Place de rencontre : bien-être pour les maisons à 2 cases ou moins.' },
  factory: { id: 'factory', name: 'Atelier-usine', emoji: '🏭', cost: 55, upkeep: 3, desc: 'Rapporte 12 FCFA par an, mais nuit aux maisons à 2 cases ou moins.' },
};
export const BUILDING_ORDER: BuildingId[] = ['house', 'water', 'solar', 'clinic', 'school', 'market', 'park', 'factory'];

export type EventId = 'none' | 'drought' | 'festival' | 'boom';
export type CityEvent = { id: EventId; title: string; text: string };
export const EVENTS: Record<EventId, CityEvent> = {
  none: { id: 'none', title: 'Année tranquille', text: 'Rien de particulier cette année.' },
  drought: { id: 'drought', title: 'Sécheresse', text: 'Les maisons sans eau proche perdent 15 points de bien-être cette année.' },
  festival: { id: 'festival', title: 'Fête de la cité', text: 'L’ambiance est joyeuse : +8 points de bien-être partout cette année.' },
  boom: { id: 'boom', title: 'Boom commercial', text: 'Les marchés rapportent le double cette année.' },
};

export type YearReport = { year: number; event: EventId; income: number; taxes: number; markets: number; factories: number; upkeep: number; population: number; satisfaction: number };
export type State = {
  year: number; actionsLeft: number; money: number; population: number;
  grid: (BuildingId | null)[]; event: EventId; reports: YearReport[];
  over: 'bankrupt' | 'done' | null;
};

export const idx = (r: number, c: number) => r * SIZE + c;
const rc = (i: number) => [Math.floor(i / SIZE), i % SIZE] as const;
const dist = (a: number, b: number) => { const [ar, ac] = rc(a); const [br, bc] = rc(b); return Math.max(Math.abs(ar - br), Math.abs(ac - bc)); };
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

export function pickEvent(year: number, rnd: () => number): EventId {
  if (year === 1) return 'none';
  const r = rnd(); return r < 0.5 ? 'none' : r < 0.65 ? 'drought' : r < 0.8 ? 'festival' : 'boom';
}
export const initialState = (rnd: () => number = Math.random): State => ({
  year: 1, actionsLeft: ACTIONS_PER_YEAR, money: START_MONEY, population: 0,
  grid: Array<BuildingId | null>(SIZE * SIZE).fill(null), event: pickEvent(1, rnd), reports: [], over: null,
});

const near = (s: State, cell: number, id: BuildingId, radius: number) => s.grid.some((b, i) => b === id && dist(i, cell) <= radius);
const count = (s: State, cell: number, id: BuildingId, radius: number) => s.grid.filter((b, i) => b === id && dist(i, cell) <= radius).length;

export type HouseInfo = { cell: number; capacity: number; satisfaction: number; water: boolean; power: boolean; health: boolean; school: boolean; market: boolean; park: boolean; pollution: boolean };
/** Détail d'une maison : services à proximité, bien-être (0-100) et capacité d'accueil. */
export function houseInfo(s: State, cell: number, event: EventId = s.event): HouseInfo {
  const water = near(s, cell, 'water', 2), power = near(s, cell, 'solar', 3), health = near(s, cell, 'clinic', 2), school = near(s, cell, 'school', 2);
  const market = near(s, cell, 'market', 2), parks = count(s, cell, 'park', 2), pollution = near(s, cell, 'factory', 2);
  let sat = 25 + (water ? 25 : 0) + (power ? 20 : 0) + (health ? 15 : 0) + (school ? 10 : 0) + (market ? 10 : 0) + (parks >= 2 ? 15 : parks === 1 ? 10 : 0) - (pollution ? 20 : 0);
  if (event === 'drought' && !water) sat -= 15;
  if (event === 'festival') sat += 8;
  return { cell, capacity: water ? 10 : 5, satisfaction: clamp(sat, 0, 100), water, power, health, school, market, park: parks > 0, pollution };
}
export const houses = (s: State, event: EventId = s.event) => s.grid.flatMap((b, i) => (b === 'house' ? [houseInfo(s, i, event)] : []));

/** Bien-être moyen de la cité, pondéré par la capacité des maisons. */
export function satisfaction(s: State, event: EventId = s.event): number {
  const hs = houses(s, event); const cap = hs.reduce((t, h) => t + h.capacity, 0);
  return cap === 0 ? 0 : hs.reduce((t, h) => t + h.satisfaction * h.capacity, 0) / cap;
}
/** Population visée : chaque maison attire davantage d'habitants quand son bien-être est élevé. */
export const targetPopulation = (s: State, event: EventId = s.event) => houses(s, event).reduce((t, h) => t + h.capacity * (0.4 + 0.6 * h.satisfaction / 100), 0);

export function income(s: State, population: number, event: EventId = s.event) {
  const sat = satisfaction(s, event);
  const taxes = population * 0.22 * (0.5 + sat / 200);
  let markets = 0, factories = 0, upkeep = 0;
  s.grid.forEach((b, i) => {
    if (!b) return;
    upkeep += BUILDINGS[b].upkeep;
    if (b === 'market') markets += (4 + 0.5 * Math.min(8, count(s, i, 'house', 2))) * (event === 'boom' ? 2 : 1);
    if (b === 'factory') factories += 12;
  });
  const t = Math.round(taxes), m = Math.round(markets), f = factories;
  return { taxes: t, markets: m, factories: f, upkeep, net: t + m + f - upkeep };
}

export function place(s: State, cell: number, id: BuildingId): string | null {
  if (s.over) return 'Partie terminée.';
  if (s.actionsLeft <= 0) return 'Plus d’ouvriers disponibles cette année : terminez l’année.';
  if (!(cell >= 0 && cell < SIZE * SIZE)) return 'Case invalide.';
  if (s.grid[cell]) return 'Cette case est déjà occupée.';
  const b = BUILDINGS[id]; if (!b) return 'Bâtiment inconnu.';
  if (s.money < b.cost) return 'Pas assez d’argent.';
  s.money -= b.cost; s.grid[cell] = id; s.actionsLeft--;
  return null;
}

/** Termine l'année : la population évolue, les revenus tombent, l'année suivante commence. */
export function endYear(s: State, rnd: () => number = Math.random): YearReport {
  if (s.over) throw new Error('Partie terminée.');
  const target = targetPopulation(s);
  const delta = (target - s.population) * 0.4;
  s.population = Math.max(0, Math.round(s.population + (delta > 0 ? Math.max(1, Math.round(delta)) : delta)));
  if (s.population > Math.ceil(target)) s.population = Math.ceil(target);
  const inc = income(s, s.population);
  s.money += inc.net;
  const report: YearReport = { year: s.year, event: s.event, income: inc.net, taxes: inc.taxes, markets: inc.markets, factories: inc.factories, upkeep: inc.upkeep, population: s.population, satisfaction: Math.round(satisfaction(s)) };
  s.reports.push(report);
  if (s.money < 0) { s.over = 'bankrupt'; return report; }
  if (s.year >= YEARS) { s.over = 'done'; return report; }
  s.year++; s.actionsLeft = ACTIONS_PER_YEAR; s.event = pickEvent(s.year, rnd);
  return report;
}

/** Score : 2 par habitant, 5 par point de bien-être moyen, 0,5 par FCFA en caisse (plafonné). Faillite : seulement la population. */
export function score(s: State): number {
  const sat = satisfaction(s, 'none'); // sans événement : un coup de chance de dernière minute ne doit pas fausser le score
  if (s.over === 'bankrupt') return Math.round(s.population * 2);
  return Math.round(s.population * 2 + sat * 5 + Math.min(Math.max(s.money, 0), MAX_MONEY_SCORED) / 2);
}
/** Maximum théorique : 24 maisons × 10 habitants × 2 + 100 × 5 + 200. */
export const MAX_SCORE = ACTIONS_PER_YEAR * YEARS * 10 * 2 + 100 * 5 + MAX_MONEY_SCORED / 2;

export type Ending = { title: string; text: string };
export function ending(s: State): Ending {
  if (s.over === 'bankrupt') return { title: 'Faillite', text: 'La cité n’a plus de quoi payer ses services. Les chantiers s’arrêtent et les habitants partent.' };
  const sc = score(s);
  if (sc >= 600) return { title: 'Cité rayonnante', text: 'Une ville prospère, bien équipée et où il fait bon vivre : un modèle pour toute la région.' };
  if (sc >= 450) return { title: 'Belle cité', text: 'Votre ville grandit bien. Quelques services en plus l’auraient rendue exemplaire.' };
  if (sc >= 300) return { title: 'Cité en croissance', text: 'La ville a du potentiel, mais il manque encore des services de base ou de l’équilibre financier.' };
  return { title: 'Village en devenir', text: 'La ville peine à décoller. Pensez à loger les habitants près de l’eau, de l’électricité et des services.' };
}
