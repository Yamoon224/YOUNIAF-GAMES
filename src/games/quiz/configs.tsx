import { QuizGame } from './QuizGame';
import { afriqueBank } from './banks/afrique';
import { businessBank } from './banks/business';
import { capitalesBank } from './banks/capitales';
import { geographieBank } from './banks/geographie';
import { fauneBank } from './banks/faune';
import { platsBank } from './banks/plats';
import { histoireBank } from './banks/histoire';
import { musiqueBank } from './banks/musique';
import { sportBank } from './banks/sport';
import { mixteBank } from './banks/mixte';
import { personnalitesBank } from './banks/personnalites';
import { inventeursBank } from './banks/inventeurs';
import { cinemaBank } from './banks/cinema';
import { drapeauxBank } from './banks/drapeaux';
import { bonjourBank } from './banks/bonjour';
import { proverbesBank } from './banks/proverbes';

// Un quiz = une banque de questions + une configuration. Pour en ajouter un : créer la banque, l'ajouter ici,
// puis l'enregistrer dans la route /jouer, dans playableSlugs et dans la migration des règles de score.
export const TuConnaisLAfrique = () => <QuizGame config={{ slug: 'tu-connais-lafrique', title: 'Tu connais l’Afrique ?', intro: 'Géographie, histoire, culture, nature : que savez-vous vraiment du continent ?', bank: afriqueBank }} />;
export const BusinessBattle = () => <QuizGame config={{ slug: 'business-battle', title: 'Business Battle', intro: 'Entrepreneuriat, finance, économie africaine : prouvez que vous avez l’esprit business.', bank: businessBank }} />;
export const CapitalesDAfrique = () => <QuizGame config={{ slug: 'capitales-dafrique', title: 'Capitales d’Afrique', intro: 'Du Caire à Windhoek : reconnaissez-vous les capitales du continent ?', bank: capitalesBank }} />;
export const FleuvesLacsEtMontagnes = () => <QuizGame config={{ slug: 'fleuves-lacs-et-montagnes', title: 'Fleuves, lacs et montagnes', intro: 'Nil, Kilimandjaro, lac Victoria… que savez-vous des paysages d’Afrique ?', bank: geographieBank }} />;
export const FauneEtFlore = () => <QuizGame config={{ slug: 'faune-et-flore', title: 'Faune et flore d’Afrique', intro: 'Animaux, plantes et arbres : testez votre connaissance de la nature africaine.', bank: fauneBank }} />;
export const LesPlatsDuContinent = () => <QuizGame config={{ slug: 'les-plats-du-continent', title: 'Les plats du continent', intro: 'Plats, boissons et épices : avez-vous le palais africain ?', bank: platsBank }} />;
export const HistoireDeLAfrique = () => <QuizGame config={{ slug: 'histoire-de-lafrique', title: 'Histoire de l’Afrique', intro: 'Empires, royaumes, indépendances : que savez-vous du passé du continent ?', bank: histoireBank }} />;
export const MusiquesEtDanses = () => <QuizGame config={{ slug: 'musiques-et-danses', title: 'Musiques et danses d’Afrique', intro: 'Instruments, genres et artistes : avez-vous l’oreille africaine ?', bank: musiqueBank }} />;
export const SportAfricain = () => <QuizGame config={{ slug: 'sport-africain', title: 'Sport africain', intro: 'Football, athlétisme, boxe : un défi pour les passionnés de sport.', bank: sportBank }} />;
export const CinemaEtLitterature = () => <QuizGame config={{ slug: 'cinema-et-litterature', title: 'Cinéma et littérature d’Afrique', intro: 'Grands auteurs, grands films, festivals et prix : à vous de jouer.', bank: cinemaBank }} />;
export const GrandQuizMixte = () => <QuizGame config={{ slug: 'grand-quiz-mixte', title: 'Le grand quiz mixte', intro: 'Géographie, histoire, culture, sport, business : toutes les thématiques réunies pour les vrais connaisseurs.', bank: mixteBank }} />;
export const QuiEstCePersonnalites = () => <QuizGame config={{ slug: 'qui-est-ce-personnalites', title: 'Qui est-ce ? Personnalités africaines', intro: 'Des indices, un nom : retrouvez les grandes figures du continent.', bank: personnalitesBank }} />;
export const InventeursAfricains = () => <QuizGame config={{ slug: 'inventeurs-africains', title: 'Inventeurs et innovateurs africains', intro: 'Inventions, écritures, architectures et découvertes : l’ingéniosité africaine à l’honneur.', bank: inventeursBank }} />;
export const DrapeauxDAfrique = () => <QuizGame config={{ slug: 'drapeaux-dafrique', title: 'Drapeaux d’Afrique', intro: 'Couleurs, symboles et étoiles : retrouvez le pays à partir de la description de son drapeau.', bank: drapeauxBank }} />;
export const DisBonjour = () => <QuizGame config={{ slug: 'dis-bonjour', title: 'Dis bonjour !', intro: 'Bonjour, merci, bienvenue : reconnaissez les salutations des langues d’Afrique.', bank: bonjourBank }} />;
export const ProverbesEtExpressions = () => <QuizGame config={{ slug: 'proverbes-et-expressions', title: 'Proverbes et expressions', intro: 'La sagesse populaire en jeu : complétez les proverbes et retrouvez leur sens.', bank: proverbesBank }} />;
