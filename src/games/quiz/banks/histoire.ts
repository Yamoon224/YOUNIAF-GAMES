import type { RawQuestion } from '../engine';

// Banque « Histoire de l'Afrique » : civilisations anciennes, royaumes, colonisation, indépendances, figures majeures.
// Volontairement sans questions sur les violences de masse. À faire relire avant le lancement. d : 1 = facile, 2 = moyen, 3 = difficile.
export const histoireBank: RawQuestion[] = [
  // ---------- Faciles ----------
  { d: 1, q: 'En quelle année la Côte d’Ivoire est-elle devenue indépendante ?', a: '1960', w: ['1957', '1963', '1975'] },
  { d: 1, q: 'Qui fut le premier président du Ghana indépendant ?', a: 'Kwame Nkrumah', w: ['Jomo Kenyatta', 'Julius Nyerere', 'Léopold Sédar Senghor'] },
  { d: 1, q: 'Qui est devenu en 1994 le premier président de l’Afrique du Sud démocratique ?', a: 'Nelson Mandela', w: ['Desmond Tutu', 'Thabo Mbeki', 'Steve Biko'] },
  { d: 1, q: 'Quelle civilisation a bâti les pyramides de Gizeh ?', a: 'L’Égypte antique', w: ['La Grèce antique', 'L’Empire romain', 'Carthage'] },
  { d: 1, q: 'Quel pharaon est célèbre pour son tombeau découvert presque intact en 1922 ?', a: 'Toutankhamon', w: ['Ramsès II', 'Khéops', 'Akhenaton'] },
  { d: 1, q: 'Quelle célèbre reine d’Égypte a été l’alliée de Jules César puis de Marc Antoine ?', a: 'Cléopâtre', w: ['Néfertiti', 'Hatchepsout', 'Isis'] },
  { d: 1, q: 'Quel empire ouest-africain est célèbre pour Mansa Moussa et la ville de Tombouctou ?', a: 'L’empire du Mali', w: ['L’empire ashanti', 'Le royaume du Kongo', 'L’empire de Carthage'] },
  { d: 1, q: 'Comment s’appelait le système de ségrégation raciale en vigueur en Afrique du Sud jusqu’en 1994 ?', a: 'L’apartheid', w: ['Le colonat', 'Le panafricanisme', 'La négritude'] },
  { d: 1, q: 'Quelle conférence de 1884-1885 a organisé le partage de l’Afrique entre puissances européennes ?', a: 'La conférence de Berlin', w: ['La conférence de Paris', 'La conférence de Vienne', 'La conférence de Yalta'] },
  { d: 1, q: 'Qui fut le premier Premier ministre du Congo indépendant, en 1960 ?', a: 'Patrice Lumumba', w: ['Mobutu Sese Seko', 'Joseph Kasa-Vubu', 'Laurent-Désiré Kabila'] },
  { d: 1, q: 'Pourquoi 1960 est-elle surnommée « l’année de l’Afrique » ?', a: 'De nombreux pays africains deviennent indépendants', w: ['L’esclavage est aboli en Afrique', 'L’Afrique est partagée à Berlin', 'La première Coupe d’Afrique des nations a lieu'] },
  { d: 1, q: 'Quel royaume africain était réputé pour ses guerrières, surnommées les « amazones » ?', a: 'Le Dahomey', w: ['Le royaume ashanti', 'Le royaume zoulou', 'Le Buganda'] },
  { d: 1, q: 'Quelle ville du Mali fut un grand centre de savoir et de manuscrits au Moyen Âge ?', a: 'Tombouctou', w: ['Lagos', 'Nairobi', 'Kinshasa'] },

  // ---------- Moyennes ----------
  { d: 2, q: 'Quel chef a bâti le puissant royaume zoulou au début du XIXe siècle ?', a: 'Chaka', w: ['Cetshwayo', 'Dingane', 'Mzilikazi'] },
  { d: 2, q: 'Quelle bataille de 1879 voit les Zoulous vaincre une armée britannique ?', a: 'Isandlwana', w: ['Adwa', 'Omdurman', 'Kirina'] },
  { d: 2, q: 'En 1896, quelle armée africaine bat l’Italie à la bataille d’Adwa ?', a: 'L’armée éthiopienne', w: ['L’armée zouloue', 'L’armée ashanti', 'L’armée mahdiste'] },
  { d: 2, q: 'Quel empereur d’Éthiopie a régné de 1930 à 1974 ?', a: 'Haïlé Sélassié', w: ['Ménélik II', 'Théodoros II', 'Yohannès IV'] },
  { d: 2, q: 'Quel mouvement prône l’unité et la solidarité des peuples africains ?', a: 'Le panafricanisme', w: ['Le colonialisme', 'L’apartheid', 'Le nationalisme ethnique'] },
  { d: 2, q: 'En quelle année l’Organisation de l’unité africaine (OUA) a-t-elle été créée ?', a: '1963', w: ['1945', '1957', '1975'] },
  { d: 2, q: 'Quelle organisation a remplacé l’OUA en 2002 ?', a: 'L’Union africaine', w: ['La CEDEAO', 'L’ONU', 'La SADC'] },
  { d: 2, q: 'Dans quelle ville se trouve le siège de l’Union africaine ?', a: 'Addis-Abeba', w: ['Nairobi', 'Le Caire', 'Dakar'] },
  { d: 2, q: 'Qui fut le premier président de la Tanzanie, surnommé « Mwalimu » (l’enseignant) ?', a: 'Julius Nyerere', w: ['Kenneth Kaunda', 'Jomo Kenyatta', 'Samora Machel'] },
  { d: 2, q: 'Qui fut le premier président du Kenya indépendant ?', a: 'Jomo Kenyatta', w: ['Daniel arap Moi', 'Mwai Kibaki', 'Tom Mboya'] },
  { d: 2, q: 'Quel capitaine burkinabè, surnommé « le Che africain », a dirigé son pays de 1983 à 1987 ?', a: 'Thomas Sankara', w: ['Blaise Compaoré', 'Maurice Yaméogo', 'Sangoulé Lamizana'] },
  { d: 2, q: 'Quel grand royaume d’Afrique de l’Ouest avait Kumasi pour capitale ?', a: 'Le royaume ashanti', w: ['Le Dahomey', 'L’empire du Mali', 'Le royaume du Kongo'] },
  { d: 2, q: 'Les ruines du Grand Zimbabwe témoignent d’une cité de quelle époque ?', a: 'Médiévale', w: ['Préhistorique', 'Coloniale', 'Romaine'] },
  { d: 2, q: 'Quel empire ancien d’Afrique de l’Ouest était célèbre pour son or et précédait celui du Mali ?', a: 'L’empire du Ghana', w: ['L’empire songhaï', 'L’empire ashanti', 'Le royaume du Kongo'] },
  { d: 2, q: 'Qui a mené une longue résistance contre la France en Afrique de l’Ouest et fondé l’empire du Wassoulou ?', a: 'Samory Touré', w: ['Soundiata Keïta', 'Chaka', 'Béhanzin'] },
  { d: 2, q: 'Quel pays d’Afrique de l’Ouest a été fondé en 1847 par d’anciens esclaves affranchis venus d’Amérique ?', a: 'Le Liberia', w: ['La Sierra Leone', 'Le Ghana', 'La Gambie'] },
  { d: 2, q: 'Quelle île du Sénégal est un lieu de mémoire de la traite des esclaves ?', a: 'Gorée', w: ['Saint-Louis', 'Carabane', 'Ngor'] },
  { d: 2, q: 'Combien d’années Nelson Mandela a-t-il passé en prison ?', a: '27 ans', w: ['7 ans', '18 ans', '40 ans'] },

  // ---------- Difficiles ----------
  { d: 3, q: 'Quel roi du Dahomey a résisté à la conquête française à la fin du XIXe siècle ?', a: 'Béhanzin', w: ['Ghézo', 'Samory Touré', 'Chaka'] },
  { d: 3, q: 'Quelle bataille de 1898, au Soudan, oppose les Britanniques aux mahdistes ?', a: 'Omdurman', w: ['Adwa', 'Isandlwana', 'Kirina'] },
  { d: 3, q: 'Quel roi belge a possédé à titre personnel l’État indépendant du Congo ?', a: 'Léopold II', w: ['Albert Ier', 'Baudouin', 'Léopold Ier'] },
  { d: 3, q: 'En quelle année Nelson Mandela a-t-il été libéré de prison ?', a: '1990', w: ['1985', '1994', '1980'] },
  { d: 3, q: 'Que contestaient les écoliers lors du soulèvement de Soweto, en 1976 ?', a: 'L’obligation d’enseigner en afrikaans', w: ['La hausse du prix du pain', 'Le service militaire obligatoire', 'La fermeture des universités'] },
  { d: 3, q: 'Quel dirigeant égyptien a nationalisé le canal de Suez en 1956 ?', a: 'Gamal Abdel Nasser', w: ['Anouar el-Sadate', 'Hosni Moubarak', 'Mohamed Naguib'] },
  { d: 3, q: 'Qui a partagé avec Nelson Mandela le prix Nobel de la paix en 1993 ?', a: 'Frederik de Klerk', w: ['Desmond Tutu', 'Albert Luthuli', 'Thabo Mbeki'] },
  { d: 3, q: 'Quel archevêque sud-africain a reçu le prix Nobel de la paix en 1984 pour son combat contre l’apartheid ?', a: 'Desmond Tutu', w: ['Albert Luthuli', 'Nelson Mandela', 'Steve Biko'] },
  { d: 3, q: 'Quelle région du Nigeria a tenté de faire sécession de 1967 à 1970 ?', a: 'Le Biafra', w: ['Le Katanga', 'Le Cabinda', 'Le Darfour'] },
  { d: 3, q: 'Quelle province du Congo, dirigée par Moïse Tshombé, a fait sécession en 1960 ?', a: 'Le Katanga', w: ['Le Biafra', 'Le Kasaï', 'L’Ituri'] },
  { d: 3, q: 'Quel royaume antique d’Afrique de l’Est a adopté le christianisme au IVe siècle ?', a: 'Aksoum', w: ['Kouch', 'Carthage', 'Le Songhaï'] },
  { d: 3, q: 'De quelle dynastie égyptienne les rois de Kouch (Nubie) ont-ils fondé la période dite des « pharaons noirs » ?', a: 'La XXVe dynastie', w: ['La XVIIIe dynastie', 'La XIIe dynastie', 'La XXe dynastie'] },
  { d: 3, q: 'Quel navigateur portugais a doublé le cap de Bonne-Espérance en 1488 ?', a: 'Bartolomeu Dias', w: ['Vasco de Gama', 'Magellan', 'Christophe Colomb'] },
  { d: 3, q: 'En quelle année le canal de Suez a-t-il été inauguré ?', a: '1869', w: ['1799', '1914', '1956'] },
];
