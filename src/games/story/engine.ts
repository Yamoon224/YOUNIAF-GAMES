// Moteur de récits à choix (Sur les traces de Soundiata, Le Secret de Tombouctou). Logique pure (sans DOM), testable.
// Une histoire est un graphe orienté sans cycle de scènes. Chaque choix peut donner des points, modifier des qualités,
// poser des drapeaux, et certains choix ne se débloquent qu'à certaines conditions (qualité suffisante, drapeau présent).
export type TraitDef = { id: string; label: string; start?: number };
export type Requirement = { trait?: [string, number]; flag?: string; noFlag?: string };
export type Choice = {
  label: string; to: string; points?: number; traits?: Record<string, number>; flags?: string[];
  requires?: Requirement; /** Texte expliquant comment débloquer ce choix. */ hint?: string;
};
export type EndingKind = 'good' | 'neutral' | 'bad';
export type Ending = { kind: EndingKind; title: string; bonus: number };
export type Scene = {
  title: string; text: string[]; /** Paragraphes ajoutés si le drapeau est posé. */ variants?: { flag: string; text: string }[];
  /** Éclairage historique affiché sous la scène. */ note?: string; choices?: Choice[]; ending?: Ending;
};
export type Story = { slug: string; title: string; intro: string; first: string; traits: TraitDef[]; scenes: Record<string, Scene> };
export type State = { scene: string; traits: Record<string, number>; flags: string[]; points: number; path: string[] };

export const newStory = (s: Story): State => ({ scene: s.first, traits: Object.fromEntries(s.traits.map(t => [t.id, t.start ?? 0])), flags: [], points: 0, path: [s.first] });

export function meets(st: State, r?: Requirement): boolean {
  if (!r) return true;
  if (r.trait && (st.traits[r.trait[0]] ?? 0) < r.trait[1]) return false;
  if (r.flag && !st.flags.includes(r.flag)) return false;
  if (r.noFlag && st.flags.includes(r.noFlag)) return false;
  return true;
}
export const currentScene = (s: Story, st: State) => s.scenes[st.scene]!;
export const isEnding = (s: Story, st: State) => !!currentScene(s, st).ending;
/** Choix de la scène, avec leur disponibilité. Les choix verrouillés restent visibles pour inciter à rejouer. */
export const options = (s: Story, st: State) => (currentScene(s, st).choices ?? []).map((c, index) => ({ choice: c, index, enabled: meets(st, c.requires) }));
export const paragraphs = (s: Story, st: State) => { const sc = currentScene(s, st); return [...sc.text, ...(sc.variants ?? []).filter(v => st.flags.includes(v.flag)).map(v => v.text)]; };

/** Applique un choix et passe à la scène suivante. Modifie `st`. */
export function choose(s: Story, st: State, index: number): void {
  const c = (currentScene(s, st).choices ?? [])[index];
  if (!c) throw new Error('Choix inconnu.');
  if (!meets(st, c.requires)) throw new Error('Ce choix n’est pas débloqué.');
  st.points += c.points ?? 0;
  for (const [k, v] of Object.entries(c.traits ?? {})) st.traits[k] = (st.traits[k] ?? 0) + v;
  for (const f of c.flags ?? []) if (!st.flags.includes(f)) st.flags.push(f);
  if (!s.scenes[c.to]) throw new Error(`Scène inconnue : ${c.to}`);
  st.scene = c.to; st.path.push(c.to);
}
export const score = (s: Story, st: State) => st.points + (currentScene(s, st).ending?.bonus ?? 0);

/** Parcourt toutes les parties possibles (en respectant les conditions) : fins atteignables, scores extrêmes, longueur des parties. */
export type Analysis = { endings: Record<string, { min: number; max: number; count: number }>; maxScore: number; minScore: number; plays: number; maxSteps: number; minSteps: number };
export function analyze(s: Story, limit = 2_000_000): Analysis {
  const endings: Analysis['endings'] = {}; let plays = 0, maxScore = -Infinity, minScore = Infinity, maxSteps = 0, minSteps = Infinity;
  const walk = (st: State) => {
    if (plays > limit) throw new Error('Histoire trop ramifiée pour être analysée.');
    const sc = s.scenes[st.scene]!;
    if (sc.ending) {
      const total = st.points + sc.ending.bonus; plays++; const e = (endings[st.scene] ??= { min: Infinity, max: -Infinity, count: 0 });
      e.min = Math.min(e.min, total); e.max = Math.max(e.max, total); e.count++;
      maxScore = Math.max(maxScore, total); minScore = Math.min(minScore, total); maxSteps = Math.max(maxSteps, st.path.length - 1); minSteps = Math.min(minSteps, st.path.length - 1); return;
    }
    (sc.choices ?? []).forEach((c, i) => { if (!meets(st, c.requires)) return; const next: State = { ...st, traits: { ...st.traits }, flags: [...st.flags], path: [...st.path] }; choose(s, next, i); walk(next); });
  };
  walk(newStory(s));
  return { endings, maxScore, minScore, plays, maxSteps, minSteps };
}

/** Contrôle qualité d'une histoire : retourne la liste des problèmes (vide si tout va bien). */
export function validateStory(s: Story): string[] {
  const problems: string[] = []; const ids = Object.keys(s.scenes);
  if (!s.scenes[s.first]) return [`Scène de départ inconnue : ${s.first}`];
  const traitIds = new Set(s.traits.map(t => t.id));
  for (const id of ids) {
    const sc = s.scenes[id]!;
    if (!sc.title || sc.text.length === 0 || sc.text.some(t => !t.trim())) problems.push(`${id} : titre ou texte manquant`);
    if (sc.ending && sc.choices?.length) problems.push(`${id} : une fin ne peut pas avoir de choix`);
    if (!sc.ending) {
      const cs = sc.choices ?? [];
      if (cs.length === 0) problems.push(`${id} : aucune suite ni fin`);
      if (!cs.some(c => !c.requires)) problems.push(`${id} : au moins un choix doit toujours être disponible`);
      for (const [i, c] of cs.entries()) {
        const tag = `${id}#${i + 1}`;
        if (!c.label.trim()) problems.push(`${tag} : libellé vide`);
        if (!s.scenes[c.to]) problems.push(`${tag} : destination inconnue « ${c.to} »`);
        if (c.requires && !c.hint) problems.push(`${tag} : un choix verrouillable doit expliquer comment le débloquer (hint)`);
        for (const k of Object.keys(c.traits ?? {})) if (!traitIds.has(k)) problems.push(`${tag} : qualité inconnue « ${k} »`);
        if (c.requires?.trait && !traitIds.has(c.requires.trait[0])) problems.push(`${tag} : qualité inconnue dans la condition`);
      }
    }
  }
  // accessibilité, absence de cycle, fins atteignables depuis toute scène
  const reach = new Set<string>(); const stack = [s.first];
  while (stack.length) { const id = stack.pop()!; if (reach.has(id)) continue; reach.add(id); for (const c of s.scenes[id]?.choices ?? []) stack.push(c.to); }
  for (const id of ids) if (!reach.has(id)) problems.push(`${id} : scène inaccessible`);
  const color = new Map<string, number>(); // 1 = en cours, 2 = terminé
  const dfs = (id: string): boolean => { color.set(id, 1); for (const c of s.scenes[id]?.choices ?? []) { const k = color.get(c.to); if (k === 1) return true; if (!k && s.scenes[c.to] && dfs(c.to)) return true; } color.set(id, 2); return false; };
  if (dfs(s.first)) problems.push('L’histoire contient un cycle');
  return problems;
}
