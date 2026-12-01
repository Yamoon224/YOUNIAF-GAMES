import { describe, expect, it } from 'vitest';
import { filterGames, games, getGame, universes } from '@/data/games';
describe('Collection YOUNIAF GAMES', () => {
  it('contient exactement 40 emplacements', () => { expect(games).toHaveLength(40); });
  it('réserve 30 emplacements sans inventer de nom ni de règles', () => {
    const reserved = games.filter(game => game.name === null);
    expect(reserved).toHaveLength(30);
    expect(reserved.every(game => game.rules === null && game.category === null && game.image === null)).toBe(true);
  });
  it('conserve les dix noms fournis', () => {
    expect(games.filter(game => game.name).map(game => game.name)).toEqual(['Africa Food Tycoon', 'CEO : Boss ou Catastrophe ?', 'Baccalauréat des langues', 'Président : Mon pays, mes règles.', 'Ma cité africaine', 'Tu connais l’Afrique ?', 'The Bible Labyrinth', 'Abidjan Run', 'Business Battle', 'La Villa des secrets']);
  });
  it('ne présente comme disponible que les jeux réellement jouables', () => { expect(games.filter(game => game.status === 'Disponible').map(game => game.slug)).toEqual(['africa-food-tycoon', 'ceo-boss-ou-catastrophe', 'baccalaureat-des-langues', 'president-mon-pays-mes-regles', 'ma-cite-africaine', 'tu-connais-lafrique', 'abidjan-run', 'business-battle']); });
  it('livre les trois jeux de la phase 2 comme jouables', () => { expect(games.filter(game => game.status === 'En développement')).toEqual([]); });
  it('propose les quatre univers demandés', () => { expect(universes.map(u => u.name)).toEqual(['Simulation', 'Challenge', 'Adventure', 'World']); });
  it('recherche un nom sans tenir compte des accents ou de la casse', () => { expect(filterGames(games, {query:'BACCALAUREAT'}).map(game => game.slug)).toEqual(['baccalaureat-des-langues']); });
  it('combine recherche, univers et statut', () => { expect(filterGames(games, {query:'Africa Food', category:'simulation',status:'Disponible'}).map(game => game.id)).toEqual([1]); expect(filterGames(games, {query:'Africa Food',category:'challenge'})).toEqual([]); });
  it('trie les jeux par nom sans modifier la collection', () => { const sorted = filterGames(games,{sort:'az'}); expect(sorted[0]?.name).toBe('Abidjan Run'); expect(games[0]?.name).toBe('Africa Food Tycoon'); });
  it('n’ouvre pas de fiche fictive pour les emplacements non définis', () => {expect(getGame('a-definir-11')).toBeUndefined(); expect(getGame('africa-food-tycoon')?.id).toBe(1);});
});
