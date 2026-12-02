import type { RawQuestion } from '../engine';

// Banque « Sport africain » : football, athlétisme, boxe, basket, rugby. Faits anciens et établis : aucun résultat récent n'est utilisé.
// À faire relire avant le lancement. d : 1 = facile, 2 = moyen, 3 = difficile.
export const sportBank: RawQuestion[] = [
  // ---------- Faciles ----------
  { d: 1, q: 'Quelle équipe africaine a atteint les demi-finales de la Coupe du monde de football en 2022 ?', a: 'Le Maroc', w: ['Le Sénégal', 'Le Ghana', 'Le Cameroun'] },
  { d: 1, q: 'Quel joueur camerounais a marqué les esprits en dansant à chaque but à la Coupe du monde 1990 ?', a: 'Roger Milla', w: ['Samuel Eto’o', 'Rigobert Song', 'Thomas N’Kono'] },
  { d: 1, q: 'Didier Drogba, légende du football, a joué pour quelle sélection nationale ?', a: 'La Côte d’Ivoire', w: ['Le Ghana', 'Le Nigeria', 'Le Cameroun'] },
  { d: 1, q: 'Mohamed Salah, attaquant de Liverpool, joue pour quelle sélection ?', a: 'L’Égypte', w: ['Le Maroc', 'L’Algérie', 'La Tunisie'] },
  { d: 1, q: 'Sadio Mané a joué pour quelle sélection nationale ?', a: 'Le Sénégal', w: ['Le Mali', 'La Guinée', 'Le Cap-Vert'] },
  { d: 1, q: 'Haile Gebrselassie est un champion de quelle discipline ?', a: 'La course de fond', w: ['Le sprint', 'Le saut en hauteur', 'Le lancer du poids'] },
  { d: 1, q: 'Eliud Kipchoge, célèbre marathonien, est originaire de quel pays ?', a: 'Le Kenya', w: ['L’Éthiopie', 'L’Ouganda', 'La Tanzanie'] },
  { d: 1, q: 'Quelle compétition réunit les meilleures sélections nationales de football du continent ?', a: 'La Coupe d’Afrique des nations', w: ['La Coupe du monde', 'La Ligue des champions', 'Les Jeux africains'] },
  { d: 1, q: 'Quelle équipe a remporté la Coupe d’Afrique des nations 2019, organisée en Égypte ?', a: 'L’Algérie', w: ['Le Sénégal', 'Le Nigeria', 'L’Égypte'] },
  { d: 1, q: 'Quelle équipe a remporté la Coupe d’Afrique des nations 2021, jouée début 2022 ?', a: 'Le Sénégal', w: ['L’Égypte', 'Le Cameroun', 'L’Algérie'] },
  { d: 1, q: 'Quelle sélection est surnommée les « Lions indomptables » ?', a: 'Le Cameroun', w: ['Le Sénégal', 'Le Maroc', 'Le Gabon'] },
  { d: 1, q: 'Quelle sélection est surnommée les « Éléphants » ?', a: 'La Côte d’Ivoire', w: ['Le Ghana', 'La Zambie', 'Le Mali'] },
  { d: 1, q: 'Quelle équipe est la plus titrée de l’histoire de la Coupe d’Afrique des nations ?', a: 'L’Égypte', w: ['Le Cameroun', 'Le Ghana', 'Le Nigeria'] },

  // ---------- Moyennes ----------
  { d: 2, q: 'Dans quelle ville s’est déroulé en 1974 le combat de boxe « Rumble in the Jungle » ?', a: 'Kinshasa', w: ['Lagos', 'Johannesburg', 'Accra'] },
  { d: 2, q: 'Quel footballeur africain a remporté le Ballon d’or en 1995 ?', a: 'George Weah', w: ['Didier Drogba', 'Samuel Eto’o', 'Roger Milla'] },
  { d: 2, q: 'En quelle année l’Afrique du Sud a-t-elle accueilli la Coupe du monde de football ?', a: '2010', w: ['2002', '2006', '2014'] },
  { d: 2, q: 'Quel coureur éthiopien a gagné le marathon des Jeux olympiques de Rome en 1960 en courant pieds nus ?', a: 'Abebe Bikila', w: ['Haile Gebrselassie', 'Kenenisa Bekele', 'Eliud Kipchoge'] },
  { d: 2, q: 'Abedi Pelé, trois fois joueur africain de l’année, est une légende de quel pays ?', a: 'Le Ghana', w: ['Le Nigeria', 'Le Cameroun', 'Le Mali'] },
  { d: 2, q: 'Quelle équipe est devenue en 1990 la première équipe africaine à atteindre les quarts de finale d’une Coupe du monde ?', a: 'Le Cameroun', w: ['Le Nigeria', 'Le Maroc', 'Le Sénégal'] },
  { d: 2, q: 'Quel pays africain a remporté le tournoi olympique de football en 1996 ?', a: 'Le Nigeria', w: ['Le Ghana', 'L’Égypte', 'Le Maroc'] },
  { d: 2, q: 'Quel sport pratiquent les « Springboks », champions du monde en 1995 en Afrique du Sud ?', a: 'Le rugby', w: ['Le football', 'Le cricket', 'Le basket-ball'] },
  { d: 2, q: 'Quel joueur algérien a été champion d’Angleterre avec Leicester en 2016 ?', a: 'Riyad Mahrez', w: ['Sadio Mané', 'Mohamed Salah', 'Achraf Hakimi'] },
  { d: 2, q: 'Quel club égyptien est le plus titré d’Afrique ?', a: 'Al Ahly', w: ['Zamalek', 'Espérance de Tunis', 'TP Mazembe'] },
  { d: 2, q: 'Le TP Mazembe est un grand club de football de quel pays ?', a: 'La RD Congo', w: ['La Zambie', 'Le Cameroun', 'Le Nigeria'] },
  { d: 2, q: 'Qui est le meilleur buteur de l’histoire de la sélection ivoirienne de football ?', a: 'Didier Drogba', w: ['Salomon Kalou', 'Yaya Touré', 'Gervinho'] },
  { d: 2, q: 'Quel pays a remporté la toute première Coupe d’Afrique des nations, en 1957 ?', a: 'L’Égypte', w: ['Le Ghana', 'Le Soudan', 'L’Éthiopie'] },
  { d: 2, q: 'Quelle sélection est surnommée les « Lions de l’Atlas » ?', a: 'Le Maroc', w: ['L’Algérie', 'La Tunisie', 'La Libye'] },
  { d: 2, q: 'Quelle sélection est surnommée les « Super Eagles » ?', a: 'Le Nigeria', w: ['Le Ghana', 'Le Cameroun', 'L’Égypte'] },
  { d: 2, q: 'Quelle sélection est surnommée les « Black Stars » ?', a: 'Le Ghana', w: ['Le Nigeria', 'Le Mali', 'Le Togo'] },
  { d: 2, q: 'Quels deux pays dominent les médailles olympiques africaines en courses de fond ?', a: 'Le Kenya et l’Éthiopie', w: ['Le Nigeria et le Ghana', 'Le Maroc et l’Algérie', 'L’Afrique du Sud et le Botswana'] },

  // ---------- Difficiles ----------
  { d: 3, q: 'Qui est le meilleur buteur de l’histoire de la Coupe d’Afrique des nations ?', a: 'Samuel Eto’o', w: ['Didier Drogba', 'Laurent Pokou', 'Rashidi Yekini'] },
  { d: 3, q: 'Hakeem Olajuwon, légende de la NBA, est né dans quel pays ?', a: 'Le Nigeria', w: ['Le Ghana', 'Le Cameroun', 'Le Sénégal'] },
  { d: 3, q: 'Dikembe Mutombo, célèbre pivot de la NBA, est originaire de quel pays ?', a: 'La RD Congo', w: ['Le Nigeria', 'Le Mali', 'L’Angola'] },
  { d: 3, q: 'Caster Semenya a brillé sur quelle distance en athlétisme ?', a: 'Le 800 mètres', w: ['Le 100 mètres', 'Le marathon', 'Le 400 mètres haies'] },
  { d: 3, q: 'Quel pays a accueilli la toute première Coupe d’Afrique des nations, en 1957 ?', a: 'Le Soudan', w: ['L’Égypte', 'L’Éthiopie', 'Le Ghana'] },
  { d: 3, q: 'Quel continent n’a jamais accueilli les Jeux olympiques d’été ?', a: 'L’Afrique', w: ['L’Asie', 'L’Océanie', 'L’Amérique du Sud'] },
  { d: 3, q: 'Dans quel stade s’est jouée la finale de la Coupe du monde 2010, à Johannesburg ?', a: 'Soccer City', w: ['Ellis Park', 'Moses Mabhida', 'Loftus Versfeld'] },
  { d: 3, q: 'Roger Milla est le plus vieux buteur de l’histoire de la Coupe du monde. Quel âge avait-il lors de son but en 1994 ?', a: '42 ans', w: ['35 ans', '38 ans', '45 ans'] },
  { d: 3, q: 'Quel joueur a stoppé du bras un tir sur la ligne et empêché le Ghana d’atteindre les demi-finales en 2010 ?', a: 'Luis Suárez', w: ['Diego Forlán', 'Edinson Cavani', 'Lionel Messi'] },
  { d: 3, q: 'Quelle sélection est surnommée les « Chipolopolo » (les balles de cuivre) ?', a: 'La Zambie', w: ['Le Zimbabwe', 'Le Malawi', 'Le Botswana'] },
  { d: 3, q: 'Quelle sélection est surnommée les « Aigles de Carthage » ?', a: 'La Tunisie', w: ['L’Algérie', 'La Libye', 'L’Égypte'] },
  { d: 3, q: 'Quelle sélection est surnommée les « Requins bleus » ?', a: 'Le Cap-Vert', w: ['Les Comores', 'Maurice', 'Madagascar'] },
];
