import { describe, expect, it } from 'vitest';
import { analyze, choose, currentScene, isEnding, meets, newStory, options, paragraphs, score, validateStory, type Story } from './engine';
import { soundiataStory } from './soundiata';
import { tombouctouStory } from './tombouctou';

const stories: { name: string; story: Story }[] = [{ name: 'Sur les traces de Soundiata', story: soundiataStory }, { name: 'Le Secret de Tombouctou', story: tombouctouStory }];
const seeded = (seed: number) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

describe.each(stories)('Récit : $name', ({ story }) => {
  it('l’histoire est valide : sans impasse, sans cycle, tout est accessible', () => { expect(validateStory(story)).toEqual([]); });
  it('toutes les fins sont atteignables en respectant les conditions', () => {
    const a = analyze(story); const endings = Object.keys(story.scenes).filter(id => story.scenes[id]!.ending);
    for (const id of endings) expect(a.endings[id]?.count ?? 0).toBeGreaterThan(0);
    expect(endings.length).toBeGreaterThanOrEqual(5);
  });
  it('la meilleure fin rapporte un meilleur score que les fins malheureuses', () => {
    const a = analyze(story); const kinds = Object.entries(story.scenes).filter(([, s]) => s.ending);
    const best = Math.max(...kinds.filter(([, s]) => s.ending!.kind === 'good').map(([id]) => a.endings[id]!.max));
    for (const [id] of kinds.filter(([, s]) => s.ending!.kind === 'bad')) expect(a.endings[id]!.max).toBeLessThan(best);
    expect(a.maxScore).toBe(best);
  });
  it('jouer au hasard mène toujours à une fin en un nombre borné de choix', () => {
    for (let seed = 1; seed <= 300; seed++) {
      const rnd = seeded(seed); const st = newStory(story); let guard = 0;
      while (!isEnding(story, st)) { const en = options(story, st).filter(o => o.enabled); expect(en.length).toBeGreaterThan(0); choose(story, st, en[Math.floor(rnd() * en.length)]!.index); expect(++guard).toBeLessThan(40); }
      expect(score(story, st)).toBeLessThanOrEqual(analyze(story).maxScore);
    }
  });
  it('un choix verrouillé ne peut pas être pris', () => {
    for (const [id, scene] of Object.entries(story.scenes)) {
      (scene.choices ?? []).forEach((c, i) => { if (!c.requires) return; const st = newStory(story); st.scene = id; if (!meets(st, c.requires)) expect(() => choose(story, st, i)).toThrow(); });
    }
  });
  it('chaque choix verrouillable explique comment le débloquer', () => {
    for (const scene of Object.values(story.scenes)) for (const c of scene.choices ?? []) if (c.requires) expect(c.hint && c.hint.length > 10).toBe(true);
  });
  it('les textes et les notes sont rédigés', () => {
    for (const scene of Object.values(story.scenes)) { expect(scene.title.length).toBeGreaterThan(3); for (const p of scene.text) expect(p.length).toBeGreaterThan(20); if (scene.note) expect(scene.note.length).toBeGreaterThan(40); }
  });
});

describe('Soundiata : conditions de déblocage', () => {
  const walkTo = (ids: number[]) => { const st = newStory(soundiataStory); for (const i of ids) choose(soundiataStory, st, i); return st; };
  it('la charte du Manden exige 3 points de sagesse', () => {
    const st = newStory(soundiataStory); st.scene = 'charte'; st.traits['sagesse'] = 2; expect(options(soundiataStory, st)[0]!.enabled).toBe(false); st.traits['sagesse'] = 3; expect(options(soundiataStory, st)[0]!.enabled).toBe(true);
  });
  it('viser Soumaoro exige d’avoir découvert son secret', () => {
    const st = newStory(soundiataStory); st.scene = 'kirina'; expect(options(soundiataStory, st).map(o => o.enabled)).toEqual([false, false, true]); st.flags.push('secret'); expect(options(soundiataStory, st)[0]!.enabled).toBe(true);
  });
  it('écouter le griot dans l’enfance débloque le conseil de Balla Fasséké', () => {
    const avecGriot = walkTo([1, 0, 0]); expect(currentScene(soundiataStory, avecGriot).title).toBe('L’ombre du palais'); expect(options(soundiataStory, avecGriot)[0]!.enabled).toBe(true);
    const avecForge = walkTo([0, 0, 0]); expect(options(soundiataStory, avecForge)[0]!.enabled).toBe(false);
  });
  it('le texte de la scène varie selon les choix précédents', () => {
    const forge = walkTo([0, 0]); const griot = walkTo([1, 0]);
    expect(paragraphs(soundiataStory, forge).join(' ')).toContain('barres de fer'); expect(paragraphs(soundiataStory, griot).join(' ')).toContain('Balla Fasséké');
  });
});

describe('Tombouctou : le temps compte', () => {
  it('le jeu démarre avec 10 jours et les erreurs en font perdre', () => {
    const st = newStory(tombouctouStory); expect(st.traits['jours']).toBe(10); st.scene = 'sankore'; choose(tombouctouStory, st, 1); expect(st.traits['jours']).toBe(8); expect(st.flags).toContain('egare');
  });
  it('copier le livre en plusieurs exemplaires exige au moins 4 jours restants', () => {
    const st = newStory(tombouctouStory); st.scene = 'manuscrit'; st.traits['jours'] = 3; expect(options(tombouctouStory, st)[0]!.enabled).toBe(false); st.traits['jours'] = 4; expect(options(tombouctouStory, st)[0]!.enabled).toBe(true);
  });
  it('la famille de confiance exige de s’être fait accepter', () => {
    const st = newStory(tombouctouStory); st.scene = 'manuscrit'; st.traits['confiance'] = 1; expect(options(tombouctouStory, st)[1]!.enabled).toBe(false); st.traits['confiance'] = 2; expect(options(tombouctouStory, st)[1]!.enabled).toBe(true);
  });
  it('la voie parfaite mène à la meilleure fin avec le score maximal', () => {
    const st = newStory(tombouctouStory); for (const i of [0, 0, 0, 0, 0, 0, 0, 0]) choose(tombouctouStory, st, i);
    expect(st.scene).toBe('fin_copies'); expect(score(tombouctouStory, st)).toBe(analyze(tombouctouStory).maxScore);
  });
});
