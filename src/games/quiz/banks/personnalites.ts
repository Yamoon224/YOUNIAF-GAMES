import type { RawQuestion } from '../engine';

// Banque « Qui est-ce ? Personnalités africaines » : des indices, un nom à retrouver.
// Uniquement des personnalités historiques ou disparues, dont la biographie ne change plus. À faire relire avant le lancement.
// d : 1 = facile, 2 = moyen, 3 = difficile.
export const personnalitesBank: RawQuestion[] = [
  // ---------- Faciles ----------
  { d: 1, q: 'Qui suis-je ? Emprisonné pendant 27 ans, je suis devenu en 1994 le premier président noir de l’Afrique du Sud.', a: 'Nelson Mandela', w: ['Desmond Tutu', 'Steve Biko', 'Thabo Mbeki'] },
  { d: 1, q: 'Qui suis-je ? Poète, cofondateur de la négritude, j’ai été le premier président du Sénégal indépendant.', a: 'Léopold Sédar Senghor', w: ['Cheikh Anta Diop', 'Abdou Diouf', 'Modibo Keïta'] },
  { d: 1, q: 'Qui suis-je ? Dernière reine d’Égypte antique, j’ai été l’alliée de Jules César puis de Marc Antoine.', a: 'Cléopâtre', w: ['Néfertiti', 'Hatchepsout', 'Nzinga'] },
  { d: 1, q: 'Qui suis-je ? Empereur du Mali, je suis célèbre pour mon pèlerinage à La Mecque en 1324 et ma richesse légendaire.', a: 'Mansa Moussa', w: ['Soundiata Keïta', 'Samory Touré', 'Askia Mohammed'] },
  { d: 1, q: 'Qui suis-je ? Chanteuse sud-africaine surnommée « Mama Africa », j’ai interprété « Pata Pata ».', a: 'Miriam Makeba', w: ['Cesária Évora', 'Angélique Kidjo', 'Brenda Fassie'] },
  { d: 1, q: 'Qui suis-je ? Biologiste kényane, j’ai fondé le mouvement de la Ceinture verte et reçu le prix Nobel de la paix en 2004.', a: 'Wangari Maathai', w: ['Ellen Johnson Sirleaf', 'Leymah Gbowee', 'Graça Machel'] },
  { d: 1, q: 'Qui suis-je ? Romancier nigérian, j’ai écrit « Le monde s’effondre » en 1958.', a: 'Chinua Achebe', w: ['Wole Soyinka', 'Ben Okri', 'Amos Tutuola'] },
  { d: 1, q: 'Qui suis-je ? Capitaine burkinabè surnommé « le Che africain », j’ai dirigé mon pays de 1983 à 1987.', a: 'Thomas Sankara', w: ['Blaise Compaoré', 'Maurice Yaméogo', 'Sangoulé Lamizana'] },
  { d: 1, q: 'Qui suis-je ? Premier dirigeant du Ghana indépendant en 1957, je suis une grande figure du panafricanisme.', a: 'Kwame Nkrumah', w: ['Jomo Kenyatta', 'Julius Nyerere', 'Sékou Touré'] },
  { d: 1, q: 'Qui suis-je ? Musicien et militant nigérian, j’ai créé l’afrobeat.', a: 'Fela Kuti', w: ['Manu Dibango', 'Salif Keïta', 'King Sunny Adé'] },
  { d: 1, q: 'Qui suis-je ? Fondateur de l’empire du Mali au XIIIe siècle, je suis le héros d’une grande épopée mandingue.', a: 'Soundiata Keïta', w: ['Mansa Moussa', 'Samory Touré', 'Askia Mohammed'] },
  { d: 1, q: 'Qui suis-je ? Premier président de la Côte d’Ivoire, j’ai dirigé le pays de 1960 à ma mort, en 1993.', a: 'Félix Houphouët-Boigny', w: ['Henri Konan Bédié', 'Laurent Gbagbo', 'Alassane Ouattara'] },
  { d: 1, q: 'Qui suis-je ? Premier Premier ministre du Congo indépendant en 1960, mon nom est resté un symbole de l’indépendance.', a: 'Patrice Lumumba', w: ['Mobutu Sese Seko', 'Joseph Kasa-Vubu', 'Laurent-Désiré Kabila'] },

  // ---------- Moyennes ----------
  { d: 2, q: 'Qui suis-je ? Empereur d’Éthiopie de 1930 à 1974, je suis une figure vénérée par le mouvement rastafari.', a: 'Haïlé Sélassié', w: ['Ménélik II', 'Théodoros II', 'Yohannès IV'] },
  { d: 2, q: 'Qui suis-je ? Premier président du Kenya indépendant, dirigeant du pays de 1964 à 1978.', a: 'Jomo Kenyatta', w: ['Daniel arap Moi', 'Mwai Kibaki', 'Tom Mboya'] },
  { d: 2, q: 'Qui suis-je ? Premier président de la Tanzanie, on me surnomme « Mwalimu », l’enseignant.', a: 'Julius Nyerere', w: ['Kenneth Kaunda', 'Jomo Kenyatta', 'Samora Machel'] },
  { d: 2, q: 'Qui suis-je ? Chef de guerre, j’ai résisté à la conquête française en Afrique de l’Ouest et fondé l’empire du Wassoulou.', a: 'Samory Touré', w: ['Soundiata Keïta', 'Béhanzin', 'Chaka'] },
  { d: 2, q: 'Qui suis-je ? Roi zoulou au début du XIXe siècle, j’ai bâti un puissant royaume en Afrique australe.', a: 'Chaka', w: ['Cetshwayo', 'Dingane', 'Moshoeshoe'] },
  { d: 2, q: 'Qui suis-je ? Savant sénégalais, historien et anthropologue, j’ai écrit « Nations nègres et culture ».', a: 'Cheikh Anta Diop', w: ['Amadou Hampâté Bâ', 'Joseph Ki-Zerbo', 'Ousmane Sembène'] },
  { d: 2, q: 'Qui suis-je ? Diplomate ghanéen, j’ai été secrétaire général de l’ONU de 1997 à 2006 et prix Nobel de la paix en 2001.', a: 'Kofi Annan', w: ['Boutros Boutros-Ghali', 'Desmond Tutu', 'Kwame Nkrumah'] },
  { d: 2, q: 'Qui suis-je ? Archevêque sud-africain, j’ai reçu le prix Nobel de la paix en 1984 pour mon combat contre l’apartheid.', a: 'Desmond Tutu', w: ['Albert Luthuli', 'Nelson Mandela', 'Steve Biko'] },
  { d: 2, q: 'Qui suis-je ? Chanteuse du Cap-Vert, on me surnommait « la diva aux pieds nus ».', a: 'Cesária Évora', w: ['Miriam Makeba', 'Angélique Kidjo', 'Oumou Sangaré'] },
  { d: 2, q: 'Qui suis-je ? Saxophoniste camerounais, j’ai enregistré « Soul Makossa » en 1972.', a: 'Manu Dibango', w: ['Fela Kuti', 'Salif Keïta', 'Franco'] },
  { d: 2, q: 'Qui suis-je ? Écrivain égyptien, j’ai reçu le prix Nobel de littérature en 1988 et écrit la « Trilogie du Caire ».', a: 'Naguib Mahfouz', w: ['Taha Hussein', 'Tawfiq al-Hakim', 'Alaa El Aswany'] },
  { d: 2, q: 'Qui suis-je ? Réalisateur et écrivain sénégalais, on me considère comme le père du cinéma africain.', a: 'Ousmane Sembène', w: ['Djibril Diop Mambéty', 'Souleymane Cissé', 'Idrissa Ouédraogo'] },
  { d: 2, q: 'Qui suis-je ? Reine guerrière du XVIIe siècle, j’ai résisté aux Portugais dans l’actuel Angola.', a: 'Nzinga', w: ['Cléopâtre', 'Hatchepsout', 'Ranavalona'] },
  { d: 2, q: 'Qui suis-je ? Voyageur marocain du XIVe siècle, j’ai visité de nombreux pays, dont l’empire du Mali.', a: 'Ibn Battûta', w: ['Ibn Khaldoun', 'Mansa Moussa', 'Léon l’Africain'] },
  { d: 2, q: 'Qui suis-je ? Général carthaginois, j’ai traversé les Alpes avec des éléphants pour attaquer Rome.', a: 'Hannibal', w: ['Hamilcar', 'Jugurtha', 'Scipion'] },
  { d: 2, q: 'Qui suis-je ? Pharaon de la XIXe dynastie, je suis célèbre pour la bataille de Kadesh et les temples d’Abou Simbel.', a: 'Ramsès II', w: ['Toutankhamon', 'Khéops', 'Akhenaton'] },
  { d: 2, q: 'Qui suis-je ? Écrivain malien, j’ai dit : « En Afrique, quand un vieillard meurt, c’est une bibliothèque qui brûle ».', a: 'Amadou Hampâté Bâ', w: ['Cheikh Anta Diop', 'Ahmadou Kourouma', 'Camara Laye'] },

  // ---------- Difficiles ----------
  { d: 3, q: 'Qui suis-je ? Architecte et médecin de l’Égypte antique, j’ai conçu la pyramide à degrés de Saqqarah.', a: 'Imhotep', w: ['Khéops', 'Sénènmout', 'Amenhotep'] },
  { d: 3, q: 'Qui suis-je ? Femme pharaon de la XVIIIe dynastie, je suis célèbre pour mon temple de Deir el-Bahari et mon expédition au pays de Pount.', a: 'Hatchepsout', w: ['Néfertiti', 'Cléopâtre', 'Néfertari'] },
  { d: 3, q: 'Qui suis-je ? Historien et penseur tunisien du XIVe siècle, j’ai écrit la « Muqaddima ».', a: 'Ibn Khaldoun', w: ['Ibn Battûta', 'Averroès', 'Avicenne'] },
  { d: 3, q: 'Qui suis-je ? Théologien né à Thagaste, dans l’actuelle Algérie, évêque d’Hippone et auteur des « Confessions ».', a: 'Saint Augustin', w: ['Tertullien', 'Cyprien de Carthage', 'Origène'] },
  { d: 3, q: 'Qui suis-je ? Militant sud-africain, fondateur du mouvement de la Conscience noire, mort en détention en 1977.', a: 'Steve Biko', w: ['Oliver Tambo', 'Walter Sisulu', 'Chris Hani'] },
  { d: 3, q: 'Qui suis-je ? Président du Congrès national africain, je fus le premier Africain à recevoir le prix Nobel de la paix, en 1960.', a: 'Albert Luthuli', w: ['Desmond Tutu', 'Nelson Mandela', 'Kofi Annan'] },
  { d: 3, q: 'Qui suis-je ? Théoricien de l’indépendance de la Guinée-Bissau et du Cap-Vert, j’ai été assassiné en 1973.', a: 'Amílcar Cabral', w: ['Samora Machel', 'Agostinho Neto', 'Eduardo Mondlane'] },
  { d: 3, q: 'Qui suis-je ? Premier président du Mozambique indépendant, mort dans un accident d’avion en 1986.', a: 'Samora Machel', w: ['Joaquim Chissano', 'Eduardo Mondlane', 'Agostinho Neto'] },
  { d: 3, q: 'Qui suis-je ? Premier président de la Zambie indépendante, j’ai dirigé mon pays de 1964 à 1991.', a: 'Kenneth Kaunda', w: ['Julius Nyerere', 'Hastings Banda', 'Robert Mugabe'] },
  { d: 3, q: 'Qui suis-je ? Fondateur du royaume du Lesotho au XIXe siècle, j’ai uni des clans sotho face aux Zoulous et aux Boers.', a: 'Moshoeshoe Ier', w: ['Chaka', 'Mzilikazi', 'Sobhuza'] },
  { d: 3, q: 'Qui suis-je ? Empereur songhaï, j’ai porté l’empire à son apogée à la fin du XVe siècle et fait le pèlerinage à La Mecque.', a: 'Askia Mohammed', w: ['Sonni Ali Ber', 'Soundiata Keïta', 'Mansa Moussa'] },
  { d: 3, q: 'Qui suis-je ? J’ai fondé en 859, à Fès, l’université d’Al Quaraouiyine.', a: 'Fatima al-Fihri', w: ['Hatchepsout', 'Nzinga', 'Cléopâtre'] },
  { d: 3, q: 'Qui suis-je ? Premier président de la Guinée indépendante, j’ai dit « non » à la France lors du référendum de 1958.', a: 'Sékou Touré', w: ['Modibo Keïta', 'Léopold Sédar Senghor', 'Félix Houphouët-Boigny'] },
];
