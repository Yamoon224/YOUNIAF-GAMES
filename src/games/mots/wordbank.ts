// Banque de mots des jeux Pendu et Anagrammes, réutilisée depuis le Baccalauréat des langues (pays, villes, langues, plats, animaux).
import { categories, normalize } from '../baccalaureat/data';

export type Word = { text: string; letters: string; hint: string };

/** Lettres A-Z sans accents ni ponctuation : « Côte d’Ivoire » devient COTEDIVOIRE. */
export const lettersOf = (text: string) => normalize(text).toUpperCase();

const seen = new Set<string>();
export const allWords: Word[] = categories.flatMap(c => c.answers.map(a => ({ text: a, letters: lettersOf(a), hint: c.label }))).filter(w => { if (seen.has(w.letters)) return false; seen.add(w.letters); return true; });

/** Mots pour le Pendu : 4 à 11 lettres. */
export const hangmanWords = allWords.filter(w => w.letters.length >= 4 && w.letters.length <= 11);
/** Mots pour les Anagrammes : un seul mot (ni espace, ni tiret, ni apostrophe), 5 à 9 lettres. */
export const anagramWords = allWords.filter(w => /^[A-Za-zÀ-ÿ]+$/.test(w.text) && w.letters.length >= 5 && w.letters.length <= 9);

/** Paires de la Mémoire des cultures : chaque texte n'apparaît qu'une fois dans une liste (aucune carte en double sur un plateau). */
export type Pair = [string, string];
export const capitalePairs: Pair[] = [
  ['Algérie', 'Alger'], ['Angola', 'Luanda'], ['Botswana', 'Gaborone'], ['Burkina Faso', 'Ouagadougou'], ['Cameroun', 'Yaoundé'],
  ['Côte d’Ivoire', 'Yamoussoukro'], ['Égypte', 'Le Caire'], ['Éthiopie', 'Addis-Abeba'], ['Gabon', 'Libreville'], ['Ghana', 'Accra'],
  ['Guinée', 'Conakry'], ['Kenya', 'Nairobi'], ['Madagascar', 'Antananarivo'], ['Mali', 'Bamako'], ['Maroc', 'Rabat'],
  ['Mozambique', 'Maputo'], ['Niger', 'Niamey'], ['Nigeria', 'Abuja'], ['Ouganda', 'Kampala'], ['Rwanda', 'Kigali'],
  ['Sénégal', 'Dakar'], ['Tchad', 'N’Djamena'], ['Togo', 'Lomé'], ['Tunisie', 'Tunis'], ['Zambie', 'Lusaka'],
  ['Zimbabwe', 'Harare'], ['Namibie', 'Windhoek'], ['Mauritanie', 'Nouakchott'], ['RD Congo', 'Kinshasa'], ['Congo', 'Brazzaville'],
];
export const platPairs: Pair[] = [
  ['Thiéboudienne', 'Sénégal'], ['Kedjenou', 'Côte d’Ivoire'], ['Injera', 'Éthiopie'], ['Tajine', 'Maroc'], ['Koshari', 'Égypte'],
  ['Ndolé', 'Cameroun'], ['Moambe', 'RD Congo'], ['Cachupa', 'Cap-Vert'], ['Sadza', 'Zimbabwe'], ['Matoke', 'Ouganda'],
  ['Waakye', 'Ghana'], ['Bobotie', 'Afrique du Sud'], ['Brik', 'Tunisie'], ['Suya', 'Nigeria'], ['Muamba de galinha', 'Angola'],
];
export const memoryKinds = [
  { id: 'capitales', title: 'Pays et capitales', pairs: capitalePairs, left: 'Pays', right: 'Capitale' },
  { id: 'plats', title: 'Plats et pays', pairs: platPairs, left: 'Plat', right: 'Pays' },
] as const;
