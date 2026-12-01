// Moteur d'Africa Food Tycoon : logique pure (sans DOM), testable.
export const DAYS = 14;
export const START_MONEY = 60000;
export const TARGET = 400000;
export const RENT = 9000;
export const COOK_SALARY = 3000;
export const AD_COST = 5000;

export type Dish = { id: string; name: string; cost: number; ref: number; appeal: number; unlockRep: number };
export const dishes: Dish[] = [
  { id: 'garba', name: 'Garba', cost: 550, ref: 1000, appeal: 1.4, unlockRep: 0 },
  { id: 'alloco', name: 'Alloco-poulet', cost: 1000, ref: 1800, appeal: 1.1, unlockRep: 0 },
  { id: 'attieke', name: 'Attiéké-poisson braisé', cost: 1200, ref: 2000, appeal: 1.0, unlockRep: 35 },
  { id: 'kedjenou', name: 'Kedjenou de poulet', cost: 1500, ref: 2800, appeal: 0.8, unlockRep: 45 },
  { id: 'foutou', name: 'Foutou sauce graine', cost: 1400, ref: 2300, appeal: 0.7, unlockRep: 55 },
];

export type Upgrade = { id: 'cook' | 'terrace'; name: string; cost: number; max: number; desc: string };
export const upgrades: Upgrade[] = [
  { id: 'cook', name: 'Cuisinier supplémentaire', cost: 30000, max: 2, desc: `+25 portions par jour · salaire ${COOK_SALARY} FCFA/jour` },
  { id: 'terrace', name: 'Terrasse', cost: 25000, max: 1, desc: '+10 portions par jour · +10 % de clients' },
];

export type EventId = 'none' | 'rain' | 'party' | 'cheap' | 'gas';
export type GameEvent = { id: EventId; title: string; text: string; demand: number; cost: number; capacity: number };
export const events: GameEvent[] = [
  { id: 'none', title: 'Journée normale', text: 'Rien de particulier aujourd’hui.', demand: 1, cost: 1, capacity: 1 },
  { id: 'rain', title: 'Grosse pluie', text: 'Moins de passants dans la rue : −30 % de clients.', demand: 0.7, cost: 1, capacity: 1 },
  { id: 'party', title: 'Fête du quartier', text: 'La foule est là : +40 % de clients.', demand: 1.4, cost: 1, capacity: 1 },
  { id: 'cheap', title: 'Marché bien approvisionné', text: 'Les ingrédients coûtent 20 % moins cher.', demand: 1, cost: 0.8, capacity: 1 },
  { id: 'gas', title: 'Pénurie de gaz', text: 'La cuisine tourne au ralenti : −30 % de portions possibles.', demand: 1, cost: 1, capacity: 0.7 },
];

export type State = {
  day: number; money: number; rep: number;
  cooks: number; terrace: number;
  event: GameEvent; reports: DayReport[];
};
export type Plan = { portions: Record<string, number>; prices: Record<string, number>; ad: boolean };
export type DayReport = {
  day: number; event: EventId; demand: number; served: number; lost: number; refused: number;
  sold: Record<string, number>; wasted: number;
  revenue: number; ingredients: number; fixed: number; ad: number; profit: number; repDelta: number;
  unlocked: string[];
};

export const pickEvent = (rnd: () => number): GameEvent => {
  const r = rnd();
  const id: EventId = r < 0.4 ? 'none' : r < 0.55 ? 'rain' : r < 0.72 ? 'party' : r < 0.87 ? 'cheap' : 'gas';
  return events.find(e => e.id === id)!;
};

export function initialState(rnd: () => number = Math.random): State {
  const e = pickEvent(rnd);
  return { day: 1, money: START_MONEY, rep: 30, cooks: 1, terrace: 0, event: e.id === 'rain' ? events[0]! : e, reports: [] }; // pas de pluie le premier jour
}

export const isUnlocked = (d: Dish, s: State) => s.rep >= d.unlockRep || s.reports.some(r => r.unlocked.includes(d.id));
export const capacity = (s: State) => Math.round((30 + (s.cooks - 1) * 25 + s.terrace * 10) * s.event.capacity);
export const dailyFixed = (s: State) => RENT + (s.cooks - 1) * COOK_SALARY;
export const unitCost = (d: Dish, s: State) => Math.round(d.cost * s.event.cost);
export const planCost = (plan: Plan, s: State) => dishes.reduce((t, d) => t + (plan.portions[d.id] ?? 0) * unitCost(d, s), 0);
export const planPortions = (plan: Plan) => Object.values(plan.portions).reduce((a, b) => a + b, 0);

export function validatePlan(plan: Plan, s: State): string | null {
  for (const d of dishes) {
    const n = plan.portions[d.id] ?? 0;
    if (n < 0 || !Number.isInteger(n)) return 'Nombre de portions invalide.';
    if (n > 0 && !isUnlocked(d, s)) return `${d.name} n’est pas encore débloqué.`;
    if (n > 0 && (plan.prices[d.id] ?? 0) <= 0) return `Fixez un prix pour ${d.name}.`;
  }
  if (planPortions(plan) === 0) return 'Préparez au moins une portion.';
  if (planPortions(plan) > capacity(s)) return `Votre cuisine ne peut pas préparer plus de ${capacity(s)} portions.`;
  if (planCost(plan, s) + (plan.ad ? AD_COST : 0) > s.money) return 'Pas assez d’argent pour ces ingrédients.';
  return null;
}

export function buyUpgrade(s: State, id: Upgrade['id']): string | null {
  const u = upgrades.find(x => x.id === id)!;
  const have = id === 'cook' ? s.cooks - 1 : s.terrace;
  if (have >= u.max) return 'Amélioration déjà au maximum.';
  if (s.money < u.cost) return 'Pas assez d’argent.';
  s.money -= u.cost; if (id === 'cook') s.cooks++; else s.terrace++;
  return null;
}

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

/** Simule la journée de service. Modifie `s` (argent, réputation, jour, nouvel événement). */
export function runDay(s: State, plan: Plan, rnd: () => number = Math.random): DayReport {
  const err = validatePlan(plan, s); if (err) throw new Error(err);
  const stock = { ...plan.portions };
  const ingredients = planCost(plan, s);
  const adCost = plan.ad ? AD_COST : 0;
  const base = (15 + s.rep * 0.4) * s.event.demand * (plan.ad ? 1.25 : 1) * (1 + s.terrace * 0.1);
  const demand = Math.round(base * (0.85 + 0.3 * rnd()));
  const sold: Record<string, number> = {}; let revenue = 0, refused = 0, lost = 0, happy = 0, unhappy = 0, served = 0;
  const cap = capacity(s);

  for (let i = 0; i < demand; i++) {
    const open = dishes.filter(d => (stock[d.id] ?? 0) > 0);
    if (open.length === 0 || served >= cap) { lost++; continue; }
    // les clients regardent les prix : trop cher = ils partent
    const weights = open.map(d => (plan.prices[d.id]! > d.ref * 1.5 ? 0 : d.appeal * Math.pow(d.ref / plan.prices[d.id]!, 2)));
    const total = weights.reduce((a, b) => a + b, 0);
    if (total === 0) { refused++; continue; }
    let r = rnd() * total, pick = open[0]!;
    for (let k = 0; k < open.length; k++) { r -= weights[k]!; if (r <= 0) { pick = open[k]!; break; } }
    const price = plan.prices[pick.id]!;
    stock[pick.id]!--; served++; sold[pick.id] = (sold[pick.id] ?? 0) + 1; revenue += price;
    const ratio = price / pick.ref;
    if (ratio <= 1.15) happy++; else if (ratio > 1.35) unhappy++;
  }
  const wasted = Object.values(stock).reduce((a, b) => a + b, 0);
  const fixed = dailyFixed(s);
  const profit = revenue - ingredients - fixed - adCost;
  const repDelta = clamp(((happy - unhappy - (lost + refused) * 0.5) / Math.max(1, demand)) * 4, -4, 4);

  const before = s.rep;
  s.money += profit; s.rep = clamp(s.rep + repDelta, 0, 100);
  const unlocked = dishes.filter(d => before < d.unlockRep && s.rep >= d.unlockRep).map(d => d.id);
  const report: DayReport = { day: s.day, event: s.event.id, demand, served, lost, refused, sold, wasted, revenue, ingredients, fixed, ad: adCost, profit, repDelta, unlocked };
  s.reports.push(report); s.day++; s.event = pickEvent(rnd);
  return report;
}

export const isOver = (s: State) => s.day > DAYS || s.money < RENT;
export const finalScore = (s: State) => Math.max(0, Math.round(s.money + s.rep * 500));
export const won = (s: State) => s.money >= TARGET;
