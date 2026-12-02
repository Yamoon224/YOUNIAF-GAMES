import type { RawQuestion } from '../engine';

// Banque « Inventeurs et innovateurs africains » : inventions, découvertes, architectures, écritures et innovations du continent.
// Faits établis uniquement. À faire relire avant le lancement. d : 1 = facile, 2 = moyen, 3 = difficile.
export const inventeursBank: RawQuestion[] = [
  // ---------- Faciles ----------
  { d: 1, q: 'Quel service de paiement mobile, lancé au Kenya en 2007, a révolutionné les transferts d’argent ?', a: 'M-Pesa', w: ['Flutterwave', 'Jumia', 'Ushahidi'] },
  { d: 1, q: 'Quelle civilisation africaine a inventé l’écriture hiéroglyphique ?', a: 'L’Égypte antique', w: ['Carthage', 'Le royaume d’Aksoum', 'L’empire du Mali'] },
  { d: 1, q: 'Les Égyptiens de l’Antiquité écrivaient sur un matériau fabriqué à partir d’une plante du Nil. Lequel ?', a: 'Le papyrus', w: ['Le parchemin', 'Le coton', 'L’écorce de baobab'] },
  { d: 1, q: 'À quoi servaient les pyramides de l’Égypte antique ?', a: 'De tombeaux pour les pharaons', w: ['De greniers à grains', 'De temples du soleil uniquement', 'D’observatoires'] },
  { d: 1, q: 'Dans quel pays a été découvert le célèbre squelette « Lucy », vieux de 3,2 millions d’années ?', a: 'L’Éthiopie', w: ['Le Kenya', 'La Tanzanie', 'L’Afrique du Sud'] },
  { d: 1, q: 'Quel médecin sud-africain a réalisé la première greffe du cœur humain, en 1967 ?', a: 'Christiaan Barnard', w: ['Magdi Yacoub', 'Michael DeBakey', 'Norman Shumway'] },
  { d: 1, q: 'Quel matériau sert à construire la grande mosquée de Djenné, au Mali ?', a: 'La terre crue', w: ['Le granit', 'Le bois de teck', 'Le calcaire blanc'] },
  { d: 1, q: 'Quel fleuve a permis à l’Égypte antique de développer une agriculture prospère ?', a: 'Le Nil', w: ['Le Niger', 'Le Congo', 'Le Zambèze'] },
  { d: 1, q: 'Quelle civilisation africaine est célèbre pour avoir momifié ses défunts ?', a: 'L’Égypte antique', w: ['L’empire du Ghana', 'Le royaume du Kongo', 'Le Grand Zimbabwe'] },
  { d: 1, q: 'Quelle est la plus grande pyramide de Gizeh ?', a: 'La pyramide de Khéops', w: ['La pyramide de Képhren', 'La pyramide de Mykérinos', 'La pyramide de Djoser'] },
  { d: 1, q: 'Quelle créature à tête humaine et corps de lion garde le site des pyramides de Gizeh ?', a: 'Le Sphinx', w: ['Le griffon', 'Anubis', 'La chimère'] },
  { d: 1, q: 'Quelle ville du Mali est célèbre pour ses manuscrits anciens ?', a: 'Tombouctou', w: ['Bamako', 'Ségou', 'Mopti'] },
  { d: 1, q: 'Selon la science, où est apparue notre espèce, Homo sapiens ?', a: 'En Afrique', w: ['En Asie', 'En Europe', 'En Amérique'] },

  // ---------- Moyennes ----------
  { d: 2, q: 'Quelle plateforme kényane, née en 2008, permet de cartographier des alertes envoyées par SMS ?', a: 'Ushahidi', w: ['M-Pesa', 'Jumia', 'Andela'] },
  { d: 2, q: 'Le kente est un tissu traditionnel célèbre de quel pays ?', a: 'Le Ghana', w: ['Le Mali', 'Le Sénégal', 'Le Cameroun'] },
  { d: 2, q: 'Le bogolan, tissu teint à la boue, est une spécialité de quel pays ?', a: 'Le Mali', w: ['Le Ghana', 'Le Nigeria', 'Le Bénin'] },
  { d: 2, q: 'Les célèbres bronzes du royaume du Bénin ont été réalisés par les artisans de quel peuple ?', a: 'Les Edo', w: ['Les Dogon', 'Les Ashanti', 'Les Massaï'] },
  { d: 2, q: 'Dans quel pays se trouve la gorge d’Olduvai, célèbre pour ses sites préhistoriques ?', a: 'La Tanzanie', w: ['Le Kenya', 'L’Éthiopie', 'La Zambie'] },
  { d: 2, q: 'Dans quelle ville du Maroc se trouve Al Quaraouiyine, fondée en 859 ?', a: 'Fès', w: ['Marrakech', 'Rabat', 'Casablanca'] },
  { d: 2, q: 'Que mesurait le nilomètre dans l’Égypte antique ?', a: 'La hauteur de la crue du Nil', w: ['La température de l’eau', 'La vitesse du vent', 'La longueur des jours'] },
  { d: 2, q: 'Le calendrier de 365 jours est attribué à quelle civilisation antique ?', a: 'L’Égypte antique', w: ['La Grèce antique', 'Les Mayas', 'L’empire du Mali'] },
  { d: 2, q: 'Quel matériau, sans mortier, a servi à bâtir les murailles du Grand Zimbabwe ?', a: 'La pierre sèche', w: ['La brique cuite', 'Le béton', 'Le bois'] },
  { d: 2, q: 'Quelle grande cité fondée par les Phéniciens, en Tunisie, a rivalisé avec Rome ?', a: 'Carthage', w: ['Alexandrie', 'Leptis Magna', 'Thèbes'] },
  { d: 2, q: 'Quelle ville africaine abritait l’une des plus grandes bibliothèques de l’Antiquité ?', a: 'Alexandrie', w: ['Carthage', 'Memphis', 'Tombouctou'] },
  { d: 2, q: 'Quelle université du Caire, fondée vers 970, est l’une des plus anciennes du monde ?', a: 'Al-Azhar', w: ['Al Quaraouiyine', 'Sankoré', 'Makerere'] },
  { d: 2, q: 'Comment appelle-t-on le levier utilisé dans l’Égypte antique pour puiser l’eau du Nil ?', a: 'Le shadouf', w: ['Le métier à tisser', 'La charrue', 'Le moulin à vent'] },
  { d: 2, q: 'Quel pays africain a lancé en 2016 un service de livraison de sang par drones ?', a: 'Le Rwanda', w: ['Le Nigeria', 'Le Kenya', 'La Namibie'] },
  { d: 2, q: 'Quel jeune Malawien a construit une éolienne avec des matériaux de récupération pour électrifier son village ?', a: 'William Kamkwamba', w: ['Kelvin Doe', 'Chinua Achebe', 'Mark Shuttleworth'] },
  { d: 2, q: 'Dans quel pays se trouvent les églises monolithes taillées dans la roche de Lalibela ?', a: 'L’Éthiopie', w: ['L’Égypte', 'L’Érythrée', 'Le Soudan'] },
  { d: 2, q: 'Quelle découverte de 1799 a permis de déchiffrer les hiéroglyphes ?', a: 'La pierre de Rosette', w: ['Le papyrus d’Ani', 'La stèle de Mérenptah', 'Le tombeau de Toutankhamon'] },

  // ---------- Difficiles ----------
  { d: 3, q: 'Qui a inventé en 1949 l’alphabet n’ko pour écrire les langues mandingues ?', a: 'Solomana Kanté', w: ['Amadou Hampâté Bâ', 'Cheikh Anta Diop', 'Camara Laye'] },
  { d: 3, q: 'Quel roi bamoun du Cameroun a inventé une écriture pour sa langue, vers 1895 ?', a: 'Njoya', w: ['Béhanzin', 'Chaka', 'Ménélik II'] },
  { d: 3, q: 'Quel ingénieur égyptien est l’un des inventeurs du transistor MOSFET, base de l’électronique moderne ?', a: 'Mohamed Atalla', w: ['Magdi Yacoub', 'Ahmed Zewail', 'Farouk El-Baz'] },
  { d: 3, q: 'Quel scientifique égyptien a reçu le prix Nobel de chimie en 1999 ?', a: 'Ahmed Zewail', w: ['Naguib Mahfouz', 'Mohamed ElBaradei', 'Magdi Yacoub'] },
  { d: 3, q: 'Quel physicien d’origine sud-africaine a reçu le prix Nobel de médecine en 1979 pour les bases du scanner ?', a: 'Allan Cormack', w: ['Max Theiler', 'Christiaan Barnard', 'Sydney Brenner'] },
  { d: 3, q: 'Quel scientifique d’origine sud-africaine a reçu le prix Nobel de médecine en 1951 pour un vaccin contre la fièvre jaune ?', a: 'Max Theiler', w: ['Allan Cormack', 'Christiaan Barnard', 'Sydney Brenner'] },
  { d: 3, q: 'Qui a été le premier Sud-Africain à voyager dans l’espace, en 2002 ?', a: 'Mark Shuttleworth', w: ['Elon Musk', 'Patrice Motsepe', 'Aliko Dangote'] },
  { d: 3, q: 'Quel objet, inventé en Afrique du Sud en 1991, permet de transporter de l’eau en la faisant rouler ?', a: 'Le Hippo Roller', w: ['Le Kreepy Krauly', 'Le Casspir', 'Le Dolos'] },
  { d: 3, q: 'Quels blocs de béton, inventés à East London (Afrique du Sud), protègent aujourd’hui des ports du monde entier ?', a: 'Les dolos', w: ['Les casspirs', 'Les kopjes', 'Les rondavels'] },
  { d: 3, q: 'La culture Nok, au Nigeria, est célèbre pour ses sculptures en…', a: 'Terre cuite', w: ['Bronze', 'Ivoire', 'Or'] },
  { d: 3, q: 'Les plus anciens fossiles connus de notre espèce, vieux d’environ 300 000 ans, ont été trouvés dans quel pays ?', a: 'Le Maroc', w: ['La Tanzanie', 'L’Afrique du Sud', 'La Libye'] },
  { d: 3, q: 'Quel objet d’environ 20 000 ans, trouvé en RD Congo près du lac Édouard, est l’un des plus anciens outils de calcul connus ?', a: 'L’os d’Ishango', w: ['La pierre de Rosette', 'Le bâton de Moïse', 'Le quipu'] },
  { d: 3, q: 'Quelle technique de fonte les artisans d’Ifé et du Bénin utilisaient-ils pour leurs bronzes ?', a: 'La cire perdue', w: ['Le moulage en sable', 'La fonte à froid', 'Le martelage'] },
  { d: 3, q: 'Quelle écriture, propre à l’Éthiopie, utilise des caractères syllabiques appelés fidäl ?', a: 'Le ge’ez', w: ['Le tifinagh', 'Le n’ko', 'Le vaï'] },
];
