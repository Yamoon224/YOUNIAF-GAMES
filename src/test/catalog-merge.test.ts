import { describe, expect, it } from 'vitest';
import { games } from '@/data/games';
import { findGame, mergeCatalog, visibleGames, type GameOverride } from '@/lib/catalog';

const ov = (slug: string, p: Partial<GameOverride> = {}): GameOverride => ({ slug, name: null, description: null, category: null, status: null, difficulty: null, duration: null, players: null, rules: null, cover_url: null, is_active: true, ...p });

describe('Fusion du catalogue et des réglages admin', () => {
  it('sans réglage, rien ne change', () => {
    const m = mergeCatalog(games, []);
    expect(m).toHaveLength(40); expect(m.map(g => g.name)).toEqual(games.map(g => g.name));
  });
  it('un emplacement réservé devient un jeu visible une fois nommé', () => {
    expect(findGame(mergeCatalog(games, []), 'a-definir-11')).toBeUndefined();
    const m = mergeCatalog(games, [ov('a-definir-11', { name: 'Quiz Savane', category: 'challenge', description: 'Un quiz.' })]);
    const g = findGame(m, 'a-definir-11'); expect(g?.name).toBe('Quiz Savane'); expect(g?.category).toBe('challenge'); expect(g?.status).toBe('Bientôt disponible');
  });
  it('un jeu non jouable ne peut jamais s’afficher « Disponible »', () => {
    const m = mergeCatalog(games, [ov('a-definir-11', { name: 'Faux jeu', status: 'Disponible' }), ov('the-bible-labyrinth', { status: 'Disponible' })]);
    expect(m.find(g => g.slug === 'a-definir-11')?.status).toBe('Bientôt disponible');
    expect(m.find(g => g.slug === 'the-bible-labyrinth')?.status).toBe('Bientôt disponible');
  });
  it('un jeu désactivé disparaît du public et de sa fiche', () => {
    const m = mergeCatalog(games, [ov('abidjan-run', { is_active: false })]);
    expect(visibleGames(m).some(g => g.slug === 'abidjan-run')).toBe(false); expect(findGame(m, 'abidjan-run')).toBeUndefined();
    expect(visibleGames(m)).toHaveLength(39);
  });
  it('les champs vides suivent le code, les champs remplis le remplacent', () => {
    const base = games.find(g => g.slug === 'abidjan-run')!;
    const g = mergeCatalog(games, [ov('abidjan-run', { description: 'Nouveau texte', cover_url: 'https://x.org/c.webp' })]).find(x => x.slug === 'abidjan-run')!;
    expect(g.description).toBe('Nouveau texte'); expect(g.image).toBe('https://x.org/c.webp'); expect(g.rules).toBe(base.rules); expect(g.status).toBe('Disponible');
  });
});
