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
export const playableSlugs: string[] = ['abidjan-run', 'baccalaureat-des-langues', 'africa-food-tycoon', 'tu-connais-lafrique', 'business-battle', 'ceo-boss-ou-catastrophe', 'president-mon-pays-mes-regles', 'ma-cite-africaine', 'the-bible-labyrinth', 'la-villa-des-secrets', 'sur-les-traces-de-soundiata', 'le-secret-de-tombouctou', 'grand-quiz-mixte', 'qui-est-ce-personnalites', 'inventeurs-africains', 'mots-meles-dafrique', 'attrape-mangues', 'ministre-de-leducation', 'selectionneur-national', 'moto-taxi-rush', 'gbaka-express', 'pendu-africain', 'anagrammes-dafrique', 'calcul-mental-eclair', 'memoire-des-cultures', 'maire-de-mon-village', 'mon-exploitation-agricole', 'ma-startup-africaine', 'mon-label-musical', 'histoire-de-lafrique', 'musiques-et-danses', 'sport-africain', 'cinema-et-litterature', 'capitales-dafrique', 'fleuves-lacs-et-montagnes', 'faune-et-flore', 'les-plats-du-continent', 'drapeaux-dafrique', 'dis-bonjour', 'proverbes-et-expressions'];
const definitions: Pick<Game, 'slug' | 'name' | 'description' | 'category' | 'status' | 'image'>[] = [
  { slug: 'africa-food-tycoon', name: 'Africa Food Tycoon', description: 'La gastronomie africaine rencontre l’esprit d’entreprise. Un univers de saveurs et d’ambition à découvrir.', category: 'simulation', status: 'Disponible', image: food },
  { slug: 'ceo-boss-ou-catastrophe', name: 'CEO : Boss ou Catastrophe ?', description: 'L’ambition, les décisions et la vie d’entreprise au cœur d’une expérience de simulation.', category: 'simulation', status: 'Disponible', image: ceo },
  { slug: 'baccalaureat-des-langues', name: 'Baccalauréat des langues', description: 'Célébrez la diversité des langues et la richesse des mots. Un voyage culturel qui éveille la curiosité.', category: 'world', status: 'Disponible', image: languages },
  { slug: 'president-mon-pays-mes-regles', name: 'Président : Mon pays, mes règles.', description: 'Une autre perspective sur le pouvoir, les responsabilités et l’avenir d’un pays.', category: 'simulation', status: 'Disponible', image: ceo },
  { slug: 'ma-cite-africaine', name: 'Ma cité africaine', description: 'Laissez-vous inspirer par les villes africaines et imaginez la cité de demain.', category: 'simulation', status: 'Disponible', image: city },
  { slug: 'tu-connais-lafrique', name: 'Tu connais l’Afrique ?', description: 'Un continent, mille découvertes. La culture et la géographie africaines ont tant à partager.', category: 'challenge', status: 'Disponible', image: africa },
  { slug: 'the-bible-labyrinth', name: 'The Bible Labyrinth', description: 'Un labyrinthe à explorer, où chaque porte s’ouvre sur un récit biblique à découvrir.', category: 'adventure', status: 'Disponible', image: labyrinth },
  { slug: 'abidjan-run', name: 'Abidjan Run', description: 'L’énergie d’Abidjan vous donne rendez-vous. Une aventure au rythme d’une ville qui ne s’arrête jamais.', category: 'adventure', status: 'Disponible', image: runner },
  { slug: 'business-battle', name: 'Business Battle', description: 'L’esprit entrepreneurial mis à l’épreuve : business, finance et économie africaine, question après question.', category: 'challenge', status: 'Disponible', image: ceo },
  { slug: 'la-villa-des-secrets', name: 'La Villa des secrets', description: 'Un meurtre, une villa, des suspects… À vous de mener l’enquête et de démasquer le coupable.', category: 'adventure', status: 'Disponible', image: world },
];
const plannedGames: Pick<Game, 'slug' | 'name' | 'description' | 'category' | 'status' | 'image'>[] = [
  { slug: 'capitales-dafrique', name: 'Capitales d’Afrique', description: 'Des capitales d’Alger à Windhoek : testez votre connaissance des villes qui font battre le continent.', category: 'world', status: 'Disponible', image: null },
  { slug: 'qui-est-ce-personnalites', name: 'Qui est-ce ? Personnalités africaines', description: 'Devinez qui se cache derrière les indices : écrivains, sportifs, artistes et grandes figures du continent.', category: 'world', status: 'Disponible', image: null },
  { slug: 'les-plats-du-continent', name: 'Les plats du continent', description: 'Du thiéboudienne à l’injera, partez à la découverte des saveurs africaines.', category: 'world', status: 'Disponible', image: null },
  { slug: 'histoire-de-lafrique', name: 'Histoire de l’Afrique', description: 'Empires, royaumes, indépendances : voyagez dans le temps à travers l’histoire du continent.', category: 'world', status: 'Disponible', image: null },
  { slug: 'fleuves-lacs-et-montagnes', name: 'Fleuves, lacs et montagnes', description: 'Explorez les paysages et les géants naturels de l’Afrique, du Nil au Kilimandjaro.', category: 'world', status: 'Disponible', image: null },
  { slug: 'faune-et-flore', name: 'Faune et flore d’Afrique', description: 'De la savane à la forêt tropicale, rencontrez les animaux et les plantes du continent.', category: 'world', status: 'Disponible', image: null },
  { slug: 'musiques-et-danses', name: 'Musiques et danses d’Afrique', description: 'Instruments, rythmes et danses : laissez-vous porter par la richesse musicale africaine.', category: 'world', status: 'Disponible', image: null },
  { slug: 'dis-bonjour', name: 'Dis bonjour !', description: 'Apprenez à saluer dans de nombreuses langues africaines et devinez d’où vient chaque salutation.', category: 'world', status: 'Disponible', image: null },
  { slug: 'proverbes-et-expressions', name: 'Proverbes et expressions', description: 'La sagesse populaire en jeu : retrouvez le sens des proverbes et expressions africains.', category: 'world', status: 'Disponible', image: null },
  { slug: 'drapeaux-dafrique', name: 'Drapeaux d’Afrique', description: 'Couleurs, symboles et étoiles : reconnaîtrez-vous les drapeaux des pays africains ?', category: 'world', status: 'Disponible', image: null },
  { slug: 'sport-africain', name: 'Sport africain', description: 'Coupe d’Afrique des nations, athlétisme, légendes du sport : un défi pour les passionnés.', category: 'challenge', status: 'Disponible', image: null },
  { slug: 'cinema-et-litterature', name: 'Cinéma et littérature d’Afrique', description: 'Films, romans et grands auteurs : un défi pour les amoureux d’histoires africaines.', category: 'challenge', status: 'Disponible', image: null },
  { slug: 'inventeurs-africains', name: 'Inventeurs et innovateurs africains', description: 'Découvrez les esprits brillants qui inventent et innovent sur le continent.', category: 'challenge', status: 'Disponible', image: null },
  { slug: 'grand-quiz-mixte', name: 'Le grand quiz mixte', description: 'Toutes les thématiques réunies dans un seul défi, pour les vrais connaisseurs.', category: 'challenge', status: 'Disponible', image: null },
  { slug: 'memoire-des-cultures', name: 'Mémoire des cultures', description: 'Retournez les cartes et associez pays, capitales et plats : un jeu de mémoire culturel.', category: 'challenge', status: 'Disponible', image: null },
  { slug: 'pendu-africain', name: 'Le Pendu africain', description: 'Retrouvez le mot mystère avant de manquer d’essais : pays, villes, plats et langues du continent.', category: 'challenge', status: 'Disponible', image: null },
  { slug: 'mots-meles-dafrique', name: 'Mots mêlés d’Afrique', description: 'Repérez les mots cachés dans la grille : un classique, aux couleurs de l’Afrique.', category: 'challenge', status: 'Disponible', image: null },
  { slug: 'anagrammes-dafrique', name: 'Anagrammes d’Afrique', description: 'Remettez les lettres dans l’ordre pour retrouver pays et capitales du continent.', category: 'challenge', status: 'Disponible', image: null },
  { slug: 'calcul-mental-eclair', name: 'Calcul mental éclair', description: 'Additions, soustractions, multiplications : un sprint chronométré pour vos neurones.', category: 'challenge', status: 'Disponible', image: null },
  { slug: 'maire-de-mon-village', name: 'Maire de mon village', description: 'Gouvernez au plus près des habitants : budget, projets et choix du quotidien.', category: 'simulation', status: 'Disponible', image: null },
  { slug: 'ministre-de-leducation', name: 'Ministre de l’Éducation', description: 'Écoles, enseignants, réformes : relevez le défi d’éduquer toute une jeunesse.', category: 'simulation', status: 'Disponible', image: null },
  { slug: 'selectionneur-national', name: 'Sélectionneur national', description: 'Composez, motivez et dirigez l’équipe nationale jusqu’au grand tournoi.', category: 'simulation', status: 'Disponible', image: null },
  { slug: 'mon-exploitation-agricole', name: 'Mon exploitation agricole', description: 'Cultures, saisons, marchés : faites prospérer votre ferme.', category: 'simulation', status: 'Disponible', image: null },
  { slug: 'ma-startup-africaine', name: 'Ma startup africaine', description: 'De l’idée à la levée de fonds : lancez votre startup et faites-la grandir.', category: 'simulation', status: 'Disponible', image: null },
  { slug: 'mon-label-musical', name: 'Mon label musical', description: 'Révélez des artistes, produisez des hits et dirigez votre maison de disques.', category: 'simulation', status: 'Disponible', image: null },
  { slug: 'moto-taxi-rush', name: 'Moto-taxi Rush', description: 'Zigzaguez dans la circulation et déposez vos clients avant que le temps ne s’écoule.', category: 'adventure', status: 'Disponible', image: null },
  { slug: 'gbaka-express', name: 'Gbaka Express', description: 'Au volant d’un gbaka, tenez la route et déposez vos passagers à bon port.', category: 'adventure', status: 'Disponible', image: null },
  { slug: 'attrape-mangues', name: 'Attrape-mangues', description: 'Rattrapez les fruits qui tombent, évitez les pièges et battez votre record.', category: 'adventure', status: 'Disponible', image: null },
  { slug: 'sur-les-traces-de-soundiata', name: 'Sur les traces de Soundiata', description: 'Une aventure à choix sur les pas du fondateur de l’empire du Mali.', category: 'adventure', status: 'Disponible', image: null },
  { slug: 'le-secret-de-tombouctou', name: 'Le Secret de Tombouctou', description: 'Partez en quête des manuscrits mythiques de la cité des 333 saints.', category: 'adventure', status: 'Disponible', image: null },
];
// Fiches détaillées des jeux réellement jouables (aucune règle n'est annoncée pour les autres).
const playableDetails: Record<string, Pick<Game, 'difficulty' | 'duration' | 'players' | 'rules'>> = {
  'sur-les-traces-de-soundiata': {
    difficulty: 'Moyenne', duration: '5 à 8 minutes', players: '1 joueur',
    rules: 'Vous incarnez Soundiata Keïta, le prince qui ne marchait pas, et vous suivez les grandes étapes de l’épopée du Manden : l’enfance moquée, l’exil, l’appel du peuple, les alliances, le secret de Soumaoro, la bataille de Kirina, puis la construction de l’empire. À chaque étape, vous faites un choix. Vos décisions vous font gagner du courage, de la sagesse ou de l’honneur, et certains choix ne se débloquent que si vous avez assez de ces qualités ou fait les bons choix plus tôt. L’histoire a 7 fins différentes, des plus malheureuses (le destin oublié, la défaite) à la plus belle (la charte du Manden). Votre score additionne les points des choix et le bonus de la fin ; il va jusqu’à 505. Les scènes distinguent l’histoire établie de la légende. Rejouez pour découvrir toutes les fins.',
  },
  'le-secret-de-tombouctou': {
    difficulty: 'Moyenne', duration: '4 à 6 minutes', players: '1 joueur',
    rules: 'Tombouctou, vers 1590. Apprenti copiste, vous cherchez un manuscrit légendaire, « Le Livre des étoiles et des eaux » (un livre imaginaire, dans un décor historique). Vous disposez de 10 jours avant l’arrivée d’une armée : chaque fausse piste ou erreur en fait perdre. Suivez les indices du marché et de la bibliothèque, trouvez la bonne mosquée, gagnez la confiance de la famille du gardien, puis résolvez les trois énigmes de la malle. Vos choix déterminent comment le livre sera sauvé. L’histoire a 5 fins, de la perte du livre à sa sauvegarde en plusieurs exemplaires. Votre score additionne les points des choix et le bonus de la fin ; il va jusqu’à 405. Rejouez pour découvrir toutes les fins.',
  },
  'grand-quiz-mixte': {
    difficulty: 'Progressive', duration: '3 à 5 minutes', players: '1 joueur',
    rules: 'Dix questions de difficulté croissante (3 faciles, 4 moyennes, 3 difficiles) sur toutes les thématiques réunies : géographie, histoire, nature, cuisine, musique, sport, cinéma, littérature, personnalités, inventions et business. Les questions sont tirées au hasard dans toutes les autres banques du site. Vous avez 20 secondes par question et quatre réponses possibles (touches 1 à 4 au clavier). Une bonne réponse rapporte 100 points, plus jusqu’à 50 points de bonus de rapidité, plus 10 points par bonne réponse consécutive précédente (50 maximum). Le score maximal est de 1 850 points. Les questions sont tirées au hasard dans une banque : chaque partie est différente.',
  },
  'qui-est-ce-personnalites': {
    difficulty: 'Progressive', duration: '3 à 5 minutes', players: '1 joueur',
    rules: 'Dix questions de difficulté croissante (3 faciles, 4 moyennes, 3 difficiles) sur de grandes personnalités africaines : à partir d’indices, retrouvez qui se cache derrière chaque description. Seules des figures historiques ou disparues sont proposées. Vous avez 20 secondes par question et quatre réponses possibles (touches 1 à 4 au clavier). Une bonne réponse rapporte 100 points, plus jusqu’à 50 points de bonus de rapidité, plus 10 points par bonne réponse consécutive précédente (50 maximum). Le score maximal est de 1 850 points. Les questions sont tirées au hasard dans une banque : chaque partie est différente.',
  },
  'inventeurs-africains': {
    difficulty: 'Progressive', duration: '3 à 5 minutes', players: '1 joueur',
    rules: 'Dix questions de difficulté croissante (3 faciles, 4 moyennes, 3 difficiles) sur les inventions, écritures, architectures, découvertes et innovations venues d’Afrique. Vous avez 20 secondes par question et quatre réponses possibles (touches 1 à 4 au clavier). Une bonne réponse rapporte 100 points, plus jusqu’à 50 points de bonus de rapidité, plus 10 points par bonne réponse consécutive précédente (50 maximum). Le score maximal est de 1 850 points. Les questions sont tirées au hasard dans une banque : chaque partie est différente.',
  },
  'mots-meles-dafrique': {
    difficulty: 'Facile à moyenne', duration: '2 à 3 minutes', players: '1 joueur',
    rules: 'Une grille de 10 × 10 lettres cache 8 mots (pays, villes, langues, plats et animaux d’Afrique, de 4 à 9 lettres), en ligne, en colonne ou en diagonale, à l’endroit ou à l’envers. Touchez la première lettre d’un mot, puis sa dernière lettre. Vous avez 3 minutes. Chaque mot trouvé rapporte 100 points ; si vous les trouvez tous, vous gagnez en plus 2 points par seconde restante (1 160 points au maximum). La grille est différente à chaque partie, et aucun mot n’est contenu dans un autre.',
  },
  'attrape-mangues': {
    difficulty: 'Facile à moyenne', duration: '1 minute', players: '1 joueur',
    rules: 'Déplacez le panier (souris, doigt, flèches gauche et droite ou touches A et D) pour attraper les fruits qui tombent pendant 60 secondes : mangue 10 points, ananas 20 points, mangue dorée 50 points. Chaque fruit attrapé à la suite sans en rater rapporte un bonus (jusqu’à 10 points de plus). Évitez les pierres : trois pierres dans le panier et la partie s’arrête. La chute s’accélère peu à peu, et deux objets consécutifs sont toujours atteignables par le panier.',
  },
  'ministre-de-leducation': {
    difficulty: 'Moyenne à difficile', duration: '5 à 8 minutes', players: '1 joueur',
    rules: 'Le chef de l’État vous nomme ministre de l’Éducation d’un pays imaginaire pour 10 années scolaires. À chaque dilemme, trois choix : chacun a un coût et un bénéfice. Gardez en équilibre le budget du ministère, la qualité de l’enseignement, le moral des enseignants et l’accès à l’école : si l’une de ces jauges tombe à zéro, vous quittez le ministère. Elles s’usent toutes seules à chaque année. Ce pays est fictif : toute ressemblance avec un État, un syndicat ou une personne réels est fortuite. Chaque option améliore certains indicateurs et en dégrade d’autres ; les flèches indiquent lesquels, mais pas de combien, et certaines options sont risquées. Un tour tenu rapporte 60 points ; si vous allez au bout, chaque point de jauge rapporte 2 points, avec 100 points de bonus si aucune jauge ne passe sous 40. Seules les parties menées à terme comptent pour le record et le classement.',
  },
  'selectionneur-national': {
    difficulty: 'Moyenne à difficile', duration: '5 à 8 minutes', players: '1 joueur',
    rules: 'Vous prenez en main la sélection nationale de football d’un pays imaginaire pendant 10 matchs, des qualifications au grand tournoi. À chaque dilemme, trois choix : chacun a un coût et un bénéfice. Gardez en équilibre la forme physique, la cohésion du groupe, la confiance de la fédération et le soutien des supporters : si l’une de ces jauges tombe à zéro, c’est la fin de l’aventure. Elles s’usent vite à chaque match. L’équipe, les joueurs et les dirigeants sont imaginaires. Chaque option améliore certains indicateurs et en dégrade d’autres ; les flèches indiquent lesquels, mais pas de combien, et certaines options sont risquées. Un match tenu rapporte 60 points ; si vous allez au bout, chaque point de jauge rapporte 2 points, avec 100 points de bonus si aucune jauge ne passe sous 40. L’érosion de ce jeu est forte : les paliers de fin sont à 760 et 680 points. Seules les parties menées à terme comptent pour le record et le classement.',
  },
  'moto-taxi-rush': {
    difficulty: 'Moyenne', duration: '1 à 2 minutes', players: '1 joueur',
    rules: 'Vous conduisez un moto-taxi pendant 90 secondes, avec 3 vies, sur une route à 4 voies. Changez de voie (flèches gauche et droite, touches A et D, ou touchez la moitié gauche ou droite de l’écran, ou glissez le doigt) pour éviter voitures, taxis, camions, chèvres et nids-de-poule. Ramassez un client (🙋) en passant sur sa voie, puis déposez-le en passant sur un arrêt (🏁) : chaque passager livré rapporte 150 FCFA. Un moto-taxi ne porte qu’un client à la fois. Un choc vous fait perdre une vie, vos passagers et vous rend brièvement invincible. Chaque rangée laisse toujours un passage libre, et la vitesse augmente peu à peu. Votre score est la somme de vos gains en FCFA.',
  },
  'gbaka-express': {
    difficulty: 'Moyenne', duration: '1 à 2 minutes', players: '1 joueur',
    rules: 'Vous conduisez un gbaka (minibus) pendant 90 secondes, avec 3 vies, sur une route à 3 voies. Changez de voie (flèches gauche et droite, touches A et D, ou touchez la moitié gauche ou droite de l’écran, ou glissez le doigt) pour éviter voitures, taxis, camions, chèvres et nids-de-poule. Ramassez des passagers (🙋, jusqu’à 8) en passant sur leur voie, puis déposez-les en passant sur un arrêt (🏁) : chaque passager livré rapporte 45 FCFA. Le gbaka est lourd : il change de voie moins vite qu’une moto. Un choc vous fait perdre une vie, vos passagers et vous rend brièvement invincible. Chaque rangée laisse toujours un passage libre. Votre score est la somme de vos gains en FCFA.',
  },
  'pendu-africain': {
    difficulty: 'Facile à moyenne', duration: '3 à 5 minutes', players: '1 joueur',
    rules: 'Cinq mots à trouver, tirés au hasard parmi des pays, des villes, des langues, des plats et des animaux d’Afrique. Proposez des lettres avec votre clavier ou les boutons : vous avez 7 erreurs par mot. Un mot trouvé rapporte 100 points plus 25 points par erreur restante (jusqu’à 275 points par mot, 1 375 au maximum). Les accents, les espaces et les tirets ne comptent pas : seules les lettres A à Z sont à deviner.',
  },
  'anagrammes-dafrique': {
    difficulty: 'Moyenne', duration: '1 à 2 minutes', players: '1 joueur',
    rules: 'Les lettres d’un pays, d’une ville, d’une langue, d’un plat ou d’un animal d’Afrique sont mélangées : retrouvez le mot. Vous avez 90 secondes. Chaque mot trouvé rapporte 100 points, plus 10 points par mot trouvé juste avant sans erreur (50 maximum). Vous pouvez passer un mot sans perdre de points, mais cela brise votre série, tout comme une mauvaise réponse. Une réponse est acceptée si elle utilise exactement les mêmes lettres et désigne un mot de la collection.',
  },
  'calcul-mental-eclair': {
    difficulty: 'Moyenne', duration: '1 minute', players: '1 joueur',
    rules: 'Vous avez 60 secondes pour résoudre un maximum d’opérations. Elles se corsent peu à peu : additions, soustractions, tables de multiplication, puis opérations à trois termes. Tapez la réponse puis appuyez sur Entrée. Chaque bonne réponse rapporte 100 points, plus 10 points par bonne réponse consécutive précédente (50 maximum). Une erreur ne retire rien mais brise la série.',
  },
  'memoire-des-cultures': {
    difficulty: 'Facile à moyenne', duration: '1 à 3 minutes', players: '1 joueur',
    rules: 'Seize cartes sont cachées : huit paires à retrouver, soit un pays et sa capitale, soit un plat et son pays d’origine, tiré au hasard à chaque partie. Retournez deux cartes à la fois ; une paire correcte reste visible. Le score est de 1 000 points, moins 20 par coup au-delà de 8, moins 3 par seconde (100 points au minimum). Les paires se retrouvent avec un minimum de 8 coups.',
  },
  'maire-de-mon-village': {
    difficulty: 'Moyenne à difficile', duration: '5 à 8 minutes', players: '1 joueur',
    rules: 'Vous venez d’être élu maire d’un village imaginaire pour 10 saisons. À chaque dilemme, trois choix : chacun a un coût et un bénéfice. Gardez en équilibre le budget communal, le bien-être des habitants, leur confiance et l’harmonie entre les quartiers : si l’une de ces jauges tombe à zéro, votre mandat s’achève. Elles s’usent toutes seules à chaque saison. Ce village est fictif : toute ressemblance avec un lieu ou une personne réels est fortuite. Chaque option améliore certains indicateurs et en dégrade d’autres ; les flèches indiquent lesquels, mais pas de combien, et certaines options sont risquées. Un tour tenu rapporte 60 points ; si vous allez au bout, chaque point de jauge rapporte 2 points, avec 100 points de bonus si aucune jauge ne passe sous 40. Seules les parties menées à terme comptent pour le record et le classement.',
  },
  'mon-exploitation-agricole': {
    difficulty: 'Moyenne à difficile', duration: '5 à 8 minutes', players: '1 joueur',
    rules: 'Vous dirigez une exploitation agricole pendant 10 saisons. À chaque dilemme, trois choix : chacun a un coût et un bénéfice. Gardez en équilibre la trésorerie, les récoltes, la fertilité du sol et l’entente avec le voisinage : si l’une de ces jauges tombe à zéro, l’exploitation est perdue. Elles s’usent toutes seules à chaque saison. L’exploitation est imaginaire et sans localisation précise. Chaque option améliore certains indicateurs et en dégrade d’autres ; les flèches indiquent lesquels, mais pas de combien, et certaines options sont risquées. Un tour tenu rapporte 60 points ; si vous allez au bout, chaque point de jauge rapporte 2 points, avec 100 points de bonus si aucune jauge ne passe sous 40. Seules les parties menées à terme comptent pour le record et le classement.',
  },
  'ma-startup-africaine': {
    difficulty: 'Moyenne à difficile', duration: '5 à 8 minutes', players: '1 joueur',
    rules: 'Vous lancez une startup pendant 10 mois. À chaque dilemme, trois choix : chacun a un coût et un bénéfice. Gardez en équilibre la trésorerie, la qualité du produit, l’équipe et les utilisateurs : si l’une de ces jauges tombe à zéro, l’aventure s’arrête. Elles s’usent toutes seules à chaque mois. La startup est imaginaire, sans secteur ni pays imposé. Chaque option améliore certains indicateurs et en dégrade d’autres ; les flèches indiquent lesquels, mais pas de combien, et certaines options sont risquées. Un tour tenu rapporte 60 points ; si vous allez au bout, chaque point de jauge rapporte 2 points, avec 100 points de bonus si aucune jauge ne passe sous 40. Seules les parties menées à terme comptent pour le record et le classement.',
  },
  'mon-label-musical': {
    difficulty: 'Moyenne à difficile', duration: '5 à 8 minutes', players: '1 joueur',
    rules: 'Vous dirigez un label musical pendant 10 mois. À chaque dilemme, trois choix : chacun a un coût et un bénéfice. Gardez en équilibre la trésorerie, la notoriété, la confiance des artistes et la qualité artistique : si l’une de ces jauges tombe à zéro, le label s’effondre. Elles s’usent toutes seules à chaque mois. Le label, les artistes et les morceaux sont imaginaires. Chaque option améliore certains indicateurs et en dégrade d’autres ; les flèches indiquent lesquels, mais pas de combien, et certaines options sont risquées. Un tour tenu rapporte 60 points ; si vous allez au bout, chaque point de jauge rapporte 2 points, avec 100 points de bonus si aucune jauge ne passe sous 40. Seules les parties menées à terme comptent pour le record et le classement.',
  },
  'histoire-de-lafrique': {
    difficulty: 'Progressive', duration: '3 à 5 minutes', players: '1 joueur',
    rules: 'Dix questions de difficulté croissante (3 faciles, 4 moyennes, 3 difficiles) sur l’histoire de l’Afrique : civilisations anciennes, grands royaumes, colonisation, indépendances et grandes figures. Vous avez 20 secondes par question et quatre réponses possibles (touches 1 à 4 au clavier). Une bonne réponse rapporte 100 points, plus jusqu’à 50 points de bonus de rapidité, plus 10 points par bonne réponse consécutive précédente (50 maximum). Le score maximal est de 1 850 points. Les questions sont tirées au hasard dans une banque : chaque partie est différente.',
  },
  'musiques-et-danses': {
    difficulty: 'Progressive', duration: '3 à 5 minutes', players: '1 joueur',
    rules: 'Dix questions de difficulté croissante (3 faciles, 4 moyennes, 3 difficiles) sur les musiques et les danses d’Afrique : instruments, genres musicaux et grands artistes. Vous avez 20 secondes par question et quatre réponses possibles (touches 1 à 4 au clavier). Une bonne réponse rapporte 100 points, plus jusqu’à 50 points de bonus de rapidité, plus 10 points par bonne réponse consécutive précédente (50 maximum). Le score maximal est de 1 850 points. Les questions sont tirées au hasard dans une banque : chaque partie est différente.',
  },
  'sport-africain': {
    difficulty: 'Progressive', duration: '3 à 5 minutes', players: '1 joueur',
    rules: 'Dix questions de difficulté croissante (3 faciles, 4 moyennes, 3 difficiles) sur le sport africain : football, athlétisme, boxe, basket et rugby. Les questions portent sur des faits établis, jamais sur des résultats très récents. Vous avez 20 secondes par question et quatre réponses possibles (touches 1 à 4 au clavier). Une bonne réponse rapporte 100 points, plus jusqu’à 50 points de bonus de rapidité, plus 10 points par bonne réponse consécutive précédente (50 maximum). Le score maximal est de 1 850 points. Les questions sont tirées au hasard dans une banque : chaque partie est différente.',
  },
  'cinema-et-litterature': {
    difficulty: 'Progressive', duration: '3 à 5 minutes', players: '1 joueur',
    rules: 'Dix questions de difficulté croissante (3 faciles, 4 moyennes, 3 difficiles) sur le cinéma et la littérature d’Afrique : grands auteurs, grands films, festivals et prix. Vous avez 20 secondes par question et quatre réponses possibles (touches 1 à 4 au clavier). Une bonne réponse rapporte 100 points, plus jusqu’à 50 points de bonus de rapidité, plus 10 points par bonne réponse consécutive précédente (50 maximum). Le score maximal est de 1 850 points. Les questions sont tirées au hasard dans une banque : chaque partie est différente.',
  },
  'drapeaux-dafrique': {
    difficulty: 'Progressive', duration: '3 à 5 minutes', players: '1 joueur',
    rules: 'Dix questions de difficulté croissante (3 faciles, 4 moyennes, 3 difficiles) sur les drapeaux d’Afrique. Chaque drapeau est décrit par ses couleurs, ses motifs et sa disposition : à vous de retrouver le pays. Vous avez 20 secondes par question et quatre réponses possibles (touches 1 à 4 au clavier). Une bonne réponse rapporte 100 points, plus jusqu’à 50 points de bonus de rapidité, plus 10 points par bonne réponse consécutive précédente (50 maximum). Le score maximal est de 1 850 points. Les questions sont tirées au hasard dans une banque : chaque partie est différente.',
  },
  'dis-bonjour': {
    difficulty: 'Progressive', duration: '3 à 5 minutes', players: '1 joueur',
    rules: 'Dix questions de difficulté croissante (3 faciles, 4 moyennes, 3 difficiles) sur les salutations des langues d’Afrique : bonjour, merci, bienvenue. Il faut retrouver la langue ou le sens de chaque expression. Vous avez 20 secondes par question et quatre réponses possibles (touches 1 à 4 au clavier). Une bonne réponse rapporte 100 points, plus jusqu’à 50 points de bonus de rapidité, plus 10 points par bonne réponse consécutive précédente (50 maximum). Le score maximal est de 1 850 points. Les questions sont tirées au hasard dans une banque : chaque partie est différente.',
  },
  'proverbes-et-expressions': {
    difficulty: 'Progressive', duration: '3 à 5 minutes', players: '1 joueur',
    rules: 'Dix questions de difficulté croissante (3 faciles, 4 moyennes, 3 difficiles) sur les proverbes et expressions d’Afrique : compléter un proverbe, en comprendre le sens, retrouver son origine. Vous avez 20 secondes par question et quatre réponses possibles (touches 1 à 4 au clavier). Une bonne réponse rapporte 100 points, plus jusqu’à 50 points de bonus de rapidité, plus 10 points par bonne réponse consécutive précédente (50 maximum). Le score maximal est de 1 850 points. Les questions sont tirées au hasard dans une banque : chaque partie est différente.',
  },
  'capitales-dafrique': {
    difficulty: 'Progressive', duration: '3 à 5 minutes', players: '1 joueur',
    rules: 'Dix questions de difficulté croissante (3 faciles, 4 moyennes, 3 difficiles) sur les capitales des pays d’Afrique. Certaines questions demandent la capitale d’un pays, d’autres le pays d’une capitale. Vous avez 20 secondes par question et quatre réponses possibles (touches 1 à 4 au clavier). Une bonne réponse rapporte 100 points, plus jusqu’à 50 points de bonus de rapidité, plus 10 points par bonne réponse consécutive précédente (50 maximum). Le score maximal est de 1 850 points. Les questions sont tirées au hasard dans une banque : chaque partie est différente.',
  },
  'fleuves-lacs-et-montagnes': {
    difficulty: 'Progressive', duration: '3 à 5 minutes', players: '1 joueur',
    rules: 'Dix questions de difficulté croissante (3 faciles, 4 moyennes, 3 difficiles) sur la géographie physique de l’Afrique : fleuves, lacs, montagnes, déserts, mers et points extrêmes. Vous avez 20 secondes par question et quatre réponses possibles (touches 1 à 4 au clavier). Une bonne réponse rapporte 100 points, plus jusqu’à 50 points de bonus de rapidité, plus 10 points par bonne réponse consécutive précédente (50 maximum). Le score maximal est de 1 850 points. Les questions sont tirées au hasard dans une banque : chaque partie est différente.',
  },
  'faune-et-flore': {
    difficulty: 'Progressive', duration: '3 à 5 minutes', players: '1 joueur',
    rules: 'Dix questions de difficulté croissante (3 faciles, 4 moyennes, 3 difficiles) sur la faune et la flore d’Afrique : animaux, plantes et arbres emblématiques. Vous avez 20 secondes par question et quatre réponses possibles (touches 1 à 4 au clavier). Une bonne réponse rapporte 100 points, plus jusqu’à 50 points de bonus de rapidité, plus 10 points par bonne réponse consécutive précédente (50 maximum). Le score maximal est de 1 850 points. Les questions sont tirées au hasard dans une banque : chaque partie est différente.',
  },
  'les-plats-du-continent': {
    difficulty: 'Progressive', duration: '3 à 5 minutes', players: '1 joueur',
    rules: 'Dix questions de difficulté croissante (3 faciles, 4 moyennes, 3 difficiles) sur la gastronomie africaine : plats, boissons, épices et ingrédients. Vous avez 20 secondes par question et quatre réponses possibles (touches 1 à 4 au clavier). Une bonne réponse rapporte 100 points, plus jusqu’à 50 points de bonus de rapidité, plus 10 points par bonne réponse consécutive précédente (50 maximum). Le score maximal est de 1 850 points. Les questions sont tirées au hasard dans une banque : chaque partie est différente.',
  },
  'la-villa-des-secrets': {
    difficulty: 'Difficile', duration: '5 à 10 minutes', players: '1 joueur',
    rules: 'Un meurtre a eu lieu dans une villa. Six suspects étaient chacun seul dans une pièce différente et tenaient un objet différent. Le dossier vous indique la pièce du crime et l’arme : le coupable est celui qui se trouvait dans cette pièce avec cette arme. Cherchez des indices un par un (40 points chacun) : tous sont vrais, et chaque affaire est générée au hasard avec une seule solution logique, vérifiée par un solveur. Aucune devinette n’est nécessaire : tout se déduit. Utilisez le carnet de notes pour croiser vos déductions, puis accusez un suspect (au moins 4 indices sont nécessaires). Vous avez 2 accusations : une erreur coûte 200 points, deux erreurs et le coupable s’échappe. Score (enquête résolue) : 1 000 points moins 40 par indice consulté, moins 200 par fausse accusation (200 points au minimum). Seules les enquêtes résolues comptent pour le record et le classement. Les noms, la villa et l’affaire sont imaginaires.',
  },
  'the-bible-labyrinth': {
    difficulty: 'Moyenne', duration: '3 à 5 minutes', players: '1 joueur',
    rules: 'Vous avez 3 minutes pour traverser un labyrinthe généré au hasard : il est différent à chaque partie. Vous ne voyez que les salles proches de vous. 4 portes barrent le chemin de la sortie : chacune ne s’ouvre qu’en répondant correctement à une question sur un récit biblique très connu (Genèse, Exode, récits de David et des prophètes, Évangiles). Une mauvaise réponse coûte 15 secondes et vous pose une nouvelle question ; vous pouvez aussi reculer et explorer ailleurs. 6 lumières sont cachées dans les salles à l’écart du chemin principal. Score (si vous atteignez la sortie) : 300 points pour la sortie, 100 par porte ouverte, 50 par lumière ramassée, plus 1 point pour 2 secondes restantes. Le maximum est de 1 090 points. Seules les sorties réussies comptent pour le record et le classement. Les questions portent sur ce que racontent les récits, sans interprétation doctrinale ; elles s’adressent aux jeunes et aux familles.',
  },
  'tu-connais-lafrique': {
    difficulty: 'Progressive', duration: '3 à 5 minutes', players: '1 joueur',
    rules: 'Dix questions de difficulté croissante (3 faciles, 4 moyennes, 3 difficiles) sur la géographie, l’histoire, la culture et la nature de l’Afrique. Vous avez 20 secondes par question et quatre réponses possibles (touches 1 à 4 au clavier). Une bonne réponse rapporte 100 points, plus jusqu’à 50 points de bonus de rapidité, plus 10 points par bonne réponse consécutive précédente (50 maximum). Le score maximal est de 1 850 points. Les questions sont tirées au hasard dans une banque : chaque partie est différente.',
  },
  'business-battle': {
    difficulty: 'Progressive', duration: '3 à 5 minutes', players: '1 joueur',
    rules: 'Dix questions de difficulté croissante (3 faciles, 4 moyennes, 3 difficiles) sur l’entrepreneuriat, la finance et l’économie africaine : notions de gestion, financement, grandes entreprises et institutions du continent. Vous avez 20 secondes par question et quatre réponses possibles (touches 1 à 4 au clavier). Une bonne réponse rapporte 100 points, plus jusqu’à 50 points de bonus de rapidité, plus 10 points par bonne réponse consécutive précédente (50 maximum). Le score maximal est de 1 850 points.',
  },
  'ceo-boss-ou-catastrophe': {
    difficulty: 'Moyenne à difficile', duration: '5 à 8 minutes', players: '1 joueur',
    rules: 'Vous dirigez une entreprise pendant 10 trimestres. À chaque trimestre, un dilemme (finances, équipes, produit, crise, éthique, stratégie…) vous propose trois options. Chaque option améliore certains indicateurs et en dégrade d’autres ; les flèches indiquent lesquels, mais pas de combien, et certaines options sont risquées. Quatre jauges comptent : trésorerie, réputation, moral des équipes et clients. Elles s’usent aussi d’elles-mêmes à chaque trimestre. Si l’une tombe à zéro, l’entreprise s’effondre (faillite, scandale, démission collective ou désertion des clients). Un trimestre tenu rapporte 60 points ; si vous allez au bout, chaque point de jauge rapporte 2 points, avec 100 points de bonus si aucune jauge ne passe sous 40. Seules les parties menées à terme comptent pour le record et le classement.',
  },
  'president-mon-pays-mes-regles': {
    difficulty: 'Moyenne à difficile', duration: '5 à 8 minutes', players: '1 joueur',
    rules: 'Vous gouvernez un pays imaginaire pendant un mandat de 5 ans, soit 10 semestres. À chaque semestre, un dilemme (budget, santé, éducation, infrastructures, justice, sécurité, environnement…) vous propose trois options. Chaque option améliore certains indicateurs et en dégrade d’autres ; les flèches indiquent lesquels, mais pas de combien, et certaines options sont risquées. Quatre jauges comptent : économie, social, popularité et stabilité. Elles s’usent aussi d’elles-mêmes à chaque semestre. Si l’une tombe à zéro, votre mandat s’effondre (banqueroute, effondrement social, rejet populaire ou chaos institutionnel). Un semestre tenu rapporte 60 points ; si vous allez au bout, chaque point de jauge rapporte 2 points, avec 100 points de bonus si aucune jauge ne passe sous 40. Seules les parties menées à terme comptent pour le record et le classement. Le pays est fictif : toute ressemblance avec un État ou un dirigeant réel est fortuite.',
  },
  'ma-cite-africaine': {
    difficulty: 'Moyenne à difficile', duration: '8 à 12 minutes', players: '1 joueur',
    rules: 'Vous avez 12 ans et 150 FCFA pour faire grandir une cité sur une grille de 7 × 7 cases. Chaque année, vos 2 équipes d’ouvriers posent chacune un bâtiment : maisons, château d’eau, centrale solaire, clinique, école, marché, arbre à palabres ou atelier-usine. Les maisons accueillent 10 habitants si l’eau est proche (5 sinon) ; leur bien-être dépend des services à proximité (eau, électricité, santé, école, marché, lieu de rencontre) et baisse près d’une usine. Plus une maison est agréable, plus elle attire d’habitants, progressivement d’année en année. Les habitants paient des impôts, les marchés et les usines rapportent de l’argent, mais chaque bâtiment a un coût d’entretien. Des événements (sécheresse, fête, boom commercial) modifient certaines années. Si la trésorerie devient négative, la cité fait faillite. Score : 2 points par habitant, 5 points par point de bien-être, 1 point pour 2 FCFA en caisse (400 FCFA au maximum). Seules les cités menées à terme comptent pour le record et le classement.',
  },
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
  ...plannedGames.map((game, index): Game => ({ ...game, id: index + 11, difficulty: null, duration: null, players: null, rules: null, ...playableDetails[game.slug] })),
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
