import food from '@/assets/food-tycoon.webp';
import runner from '@/assets/abidjan-run.webp';
import languages from '@/assets/languages.webp';
import ceo from '@/assets/ceo.webp';
import city from '@/assets/city.webp';
import africa from '@/assets/africa.webp';
import labyrinth from '@/assets/labyrinth.webp';
import world from '@/assets/african-world.webp';

export const heroImage = world;
export const universes = [
  { slug: 'simulation', name: 'Simulation', label: 'Bâtissez votre vision.', description: 'Gestion, construction, stratégie et entrepreneuriat. Les grandes idées commencent ici.', icon: 'building', image: city, theme: 'simulation' },
  { slug: 'challenge', name: 'Challenge', label: 'Révélez votre potentiel.', description: 'Quiz, défis, compétitions et énigmes. La curiosité est votre meilleur atout.', icon: 'zap', image: africa, theme: 'challenge' },
  { slug: 'adventure', name: 'Adventure', label: 'Osez l’inattendu.', description: 'Exploration, missions et aventures interactives. Une nouvelle histoire vous attend.', icon: 'compass', image: runner, theme: 'adventure' },
  { slug: 'world', name: 'World', label: 'Explorez vos racines.', description: 'Cultures, histoire, langues et géographie. Toute la richesse de l’Afrique à découvrir.', icon: 'globe', image: languages, theme: 'world' },
] as const;
export type UniverseSlug = typeof universes[number]['slug'];
export type GameStatus = 'En développement' | 'Bientôt disponible' | 'Disponible';
export type Game = {
  id: number; slug: string; name: string | null; description: string;
  category: UniverseSlug | null; status: GameStatus; image: string | null;
  difficulty: string | null; duration: string | null; players: string | null; rules: string | null;
  /** Renseigné par la fusion avec les réglages admin : false = jeu désactivé (masqué du public). */
  active?: boolean;
};
/** Jeux dont le code de jeu existe réellement : seuls ceux-ci peuvent être « Disponible ». À compléter à chaque nouveau jeu livré. */
export const playableSlugs: string[] = ['abidjan-run', 'baccalaureat-des-langues', 'africa-food-tycoon'];
const definitions: Pick<Game, 'slug' | 'name' | 'description' | 'category' | 'status' | 'image'>[] = [
  { slug: 'africa-food-tycoon', name: 'Africa Food Tycoon', description: 'La gastronomie africaine rencontre l’esprit d’entreprise. Un univers de saveurs et d’ambition à découvrir.', category: 'simulation', status: 'Disponible', image: food },
  { slug: 'ceo-boss-ou-catastrophe', name: 'CEO : Boss ou Catastrophe ?', description: 'L’ambition, les décisions et la vie d’entreprise au cœur d’une expérience de simulation.', category: 'simulation', status: 'Bientôt disponible', image: ceo },
  { slug: 'baccalaureat-des-langues', name: 'Baccalauréat des langues', description: 'Célébrez la diversité des langues et la richesse des mots. Un voyage culturel qui éveille la curiosité.', category: 'world', status: 'Disponible', image: languages },
  { slug: 'president-mon-pays-mes-regles', name: 'Président : Mon pays, mes règles.', description: 'Une autre perspective sur le pouvoir, les responsabilités et l’avenir d’un pays.', category: 'simulation', status: 'Bientôt disponible', image: ceo },
  { slug: 'ma-cite-africaine', name: 'Ma cité africaine', description: 'Laissez-vous inspirer par les villes africaines et imaginez la cité de demain.', category: 'simulation', status: 'Bientôt disponible', image: city },
  { slug: 'tu-connais-lafrique', name: 'Tu connais l’Afrique ?', description: 'Un continent, mille découvertes. La culture et la géographie africaines ont tant à partager.', category: 'challenge', status: 'Bientôt disponible', image: africa },
  { slug: 'the-bible-labyrinth', name: 'The Bible Labyrinth', description: 'Un projet d’aventure et d’exploration inspiré de l’univers biblique.', category: 'adventure', status: 'Bientôt disponible', image: labyrinth },
  { slug: 'abidjan-run', name: 'Abidjan Run', description: 'L’énergie d’Abidjan vous donne rendez-vous. Une aventure au rythme d’une ville qui ne s’arrête jamais.', category: 'adventure', status: 'Disponible', image: runner },
  { slug: 'business-battle', name: 'Business Battle', description: 'L’esprit entrepreneurial au cœur d’un nouveau projet de jeu stratégique.', category: 'simulation', status: 'Bientôt disponible', image: ceo },
  { slug: 'la-villa-des-secrets', name: 'La Villa des secrets', description: 'Un nouveau projet d’aventure, entre mystère et découverte.', category: 'adventure', status: 'Bientôt disponible', image: world },
];
// Fiches détaillées des jeux réellement jouables (aucune règle n'est annoncée pour les autres).
const playableDetails: Record<string, Pick<Game, 'difficulty' | 'duration' | 'players' | 'rules'>> = {
  'africa-food-tycoon': {
    difficulty: 'Moyenne', duration: '10 à 15 minutes', players: '1 joueur',
    rules: 'Dirigez un maquis pendant 14 jours avec 60 000 FCFA et visez 400 000 FCFA de trésorerie. Chaque matin, choisissez les plats à cuisiner, le nombre de portions et leurs prix, en tenant compte de l’événement du jour (pluie, fête, pénurie de gaz…). Les portions invendues sont perdues. Des prix trop élevés font fuir les clients ; un manque de plats ou de capacité abîme votre réputation. Une bonne réputation débloque de nouveaux plats (attiéké-poisson, kedjenou, foutou) et attire plus de clients. Investissez dans un cuisinier ou une terrasse pour servir davantage, sans oublier le loyer et les salaires. Attention : une trésorerie inférieure au loyer signifie la faillite.',
  },
  'baccalaureat-des-langues': {
    difficulty: 'Moyenne', duration: '3 à 5 minutes', players: '1 joueur',
    rules: 'Trois manches de 60 secondes. À chaque manche, une lettre est tirée au sort : trouvez un mot africain commençant par cette lettre pour chacune des cinq catégories (pays, ville, langue, plat ou boisson, animal). Chaque bonne réponse rapporte 10 points ; si les cinq catégories sont justes, chaque seconde restante vous rapporte 1 point de plus. La correction montre des exemples. Les réponses sont comparées à une liste : un mot juste mais absent de la liste peut ne pas être reconnu.',
  },
  'abidjan-run': {
    difficulty: 'Progressive', duration: '1 à 3 minutes', players: '1 joueur',
    rules: 'Traversez Abidjan en courant sans vous arrêter. Sautez (Espace, flèche haut ou toucher l’écran) par-dessus les nids-de-poule, les étals de marché et les gbakas. Baissez-vous (flèche bas ou bouton) pour passer sous les oiseaux. Ramassez les pièces pour gagner des points bonus : la vitesse augmente à chaque mètre. Une collision met fin à la partie ; votre meilleur score est conservé sur cet appareil.',
  },
};
export const games: Game[] = [
  ...definitions.map((game, index) => ({ ...game, id: index + 1, difficulty: null, duration: null, players: null, rules: null, ...playableDetails[game.slug] })),
  ...Array.from({ length: 30 }, (_, index): Game => ({ id: index + 11, slug: `a-definir-${index + 11}`, name: null, description: 'Un futur jeu de la collection. Son nom et son univers seront dévoilés prochainement.', category: null, status: 'Bientôt disponible', image: null, difficulty: null, duration: null, players: null, rules: null })),
];
export const featuredGames = [games[0], games[7], games[2], games[1]].filter((game): game is Game => Boolean(game));
export const getUniverse = (slug: string) => universes.find((universe) => universe.slug === slug);
export const getGame = (slug: string) => games.find((game) => game.slug === slug && game.name !== null);
export type GameFilters = { query?: string; category?: string; status?: string; sort?: string };
export function filterGames(source: Game[], filters: GameFilters) {
  const normalize = (text: string) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('fr');
  const query = normalize(filters.query?.trim() ?? '');
  const result = source.filter((game) =>
    (!query || normalize(`${game.name ?? ''} ${game.description}`).includes(query)) &&
    (!filters.category || game.category === filters.category) &&
    (!filters.status || game.status === filters.status),
  );
  if (filters.sort === 'az') result.sort((a, b) => (a.name ?? 'zzzz').localeCompare(b.name ?? 'zzzz', 'fr'));
  if (filters.sort === 'development') result.sort((a, b) => Number(b.status === 'En développement') - Number(a.status === 'En développement'));
  return result;
}
