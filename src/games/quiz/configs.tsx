import { QuizGame } from './QuizGame';
import { afriqueBank } from './banks/afrique';
import { businessBank } from './banks/business';

// Un quiz = une banque de questions + une configuration. Pour en ajouter un : créer la banque, l'ajouter ici,
// puis l'enregistrer dans la route /jouer, dans playableSlugs et dans la migration des règles de score.
export const TuConnaisLAfrique = () => <QuizGame config={{ slug: 'tu-connais-lafrique', title: 'Tu connais l’Afrique ?', intro: 'Géographie, histoire, culture, nature : que savez-vous vraiment du continent ?', bank: afriqueBank }} />;
export const BusinessBattle = () => <QuizGame config={{ slug: 'business-battle', title: 'Business Battle', intro: 'Entrepreneuriat, finance, économie africaine : prouvez que vous avez l’esprit business.', bank: businessBank }} />;
