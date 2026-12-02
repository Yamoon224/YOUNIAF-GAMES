import type { RawQuestion } from '../engine';

// Banque « Cinéma et littérature d'Afrique » : grands auteurs, grands films, festivals et prix. À faire relire avant le lancement.
// d : 1 = facile, 2 = moyen, 3 = difficile.
export const cinemaBank: RawQuestion[] = [
  // ---------- Faciles ----------
  { d: 1, q: 'Dans quelle ville se déroule le Fespaco, le grand festival du cinéma africain ?', a: 'Ouagadougou', w: ['Dakar', 'Abidjan', 'Carthage'] },
  { d: 1, q: 'Qui a écrit « Une si longue lettre » ?', a: 'Mariama Bâ', w: ['Aminata Sow Fall', 'Ken Bugul', 'Fatou Diome'] },
  { d: 1, q: 'Qui a écrit le roman « Le monde s’effondre » (Things Fall Apart) ?', a: 'Chinua Achebe', w: ['Wole Soyinka', 'Ben Okri', 'Chimamanda Ngozi Adichie'] },
  { d: 1, q: 'Qui a écrit « Une vie de boy » ?', a: 'Ferdinand Oyono', w: ['Mongo Beti', 'Calixthe Beyala', 'Ahmadou Kourouma'] },
  { d: 1, q: 'Qui a écrit « Les Soleils des indépendances » ?', a: 'Ahmadou Kourouma', w: ['Bernard Dadié', 'Amadou Hampâté Bâ', 'Tierno Monénembo'] },
  { d: 1, q: 'Qui a écrit « L’Enfant noir » ?', a: 'Camara Laye', w: ['Cheikh Hamidou Kane', 'Ousmane Sembène', 'Birago Diop'] },
  { d: 1, q: 'Quel réalisateur sénégalais est considéré comme le père du cinéma africain ?', a: 'Ousmane Sembène', w: ['Djibril Diop Mambéty', 'Souleymane Cissé', 'Idrissa Ouédraogo'] },
  { d: 1, q: 'Dans le film « Black Panther », comment s’appelle le pays africain imaginaire ?', a: 'Wakanda', w: ['Zamunda', 'Genovia', 'Agrabah'] },
  { d: 1, q: 'Comment appelle-t-on l’industrie du cinéma nigériane ?', a: 'Nollywood', w: ['Bollywood', 'Hollywood', 'Cinéma-Afrique'] },
  { d: 1, q: 'Quelle romancière nigériane a écrit « Americanah » et « L’Hibiscus pourpre » ?', a: 'Chimamanda Ngozi Adichie', w: ['Buchi Emecheta', 'Ama Ata Aidoo', 'Mariama Bâ'] },
  { d: 1, q: 'Quel film d’animation de Michel Ocelot s’inspire de contes d’Afrique de l’Ouest ?', a: 'Kirikou et la sorcière', w: ['Le Roi lion', 'Madagascar', 'Vaiana'] },
  { d: 1, q: 'Comment appelle-t-on les conteurs et musiciens gardiens de la mémoire en Afrique de l’Ouest ?', a: 'Les griots', w: ['Les marabouts', 'Les cadis', 'Les forgerons'] },
  { d: 1, q: 'Dans quel pays est né l’écrivain Chinua Achebe ?', a: 'Au Nigeria', w: ['Au Ghana', 'Au Kenya', 'Au Cameroun'] },

  // ---------- Moyennes ----------
  { d: 2, q: 'Quel poète ivoirien a écrit « Un nègre à Paris » ?', a: 'Bernard Dadié', w: ['Ahmadou Kourouma', 'Tierno Monénembo', 'Charles Nokan'] },
  { d: 2, q: 'Quel écrivain égyptien a reçu le prix Nobel de littérature en 1988 ?', a: 'Naguib Mahfouz', w: ['Taha Hussein', 'Tawfiq al-Hakim', 'Alaa El Aswany'] },
  { d: 2, q: 'Quel écrivain nigérian a reçu le prix Nobel de littérature en 1986 ?', a: 'Wole Soyinka', w: ['Chinua Achebe', 'Ben Okri', 'Ngũgĩ wa Thiong’o'] },
  { d: 2, q: 'Alain Mabanckou a reçu le prix Renaudot pour quel roman ?', a: 'Mémoires de porc-épic', w: ['Verre Cassé', 'Black Bazar', 'Petit Piment'] },
  { d: 2, q: 'Comment s’appelle le grand prix du Fespaco ?', a: 'L’Étalon de Yennenga', w: ['La Palme d’or', 'Le Lion d’or', 'L’Ours d’or'] },
  { d: 2, q: 'Qui a prononcé la phrase « En Afrique, quand un vieillard meurt, c’est une bibliothèque qui brûle » ?', a: 'Amadou Hampâté Bâ', w: ['Léopold Sédar Senghor', 'Aimé Césaire', 'Cheikh Anta Diop'] },
  { d: 2, q: 'Quel mouvement littéraire Léopold Sédar Senghor a-t-il cofondé avec Aimé Césaire ?', a: 'La négritude', w: ['Le surréalisme', 'Le panafricanisme', 'Le réalisme magique'] },
  { d: 2, q: 'Qui a écrit « Soundjata ou l’épopée mandingue » ?', a: 'Djibril Tamsir Niane', w: ['Amadou Hampâté Bâ', 'Camara Laye', 'Birago Diop'] },
  { d: 2, q: 'Quel roman d’Ahmadou Kourouma raconte l’histoire d’un enfant-soldat ?', a: 'Allah n’est pas obligé', w: ['Monnè, outrages et défis', 'En attendant le vote des bêtes sauvages', 'Les Soleils des indépendances'] },
  { d: 2, q: 'Quel roman de Cheikh Hamidou Kane met en scène un jeune sénégalais écartelé entre deux cultures ?', a: 'L’Aventure ambiguë', w: ['Une si longue lettre', 'L’Enfant noir', 'Les Bouts de bois de Dieu'] },
  { d: 2, q: 'Quel écrivain martiniquais, cofondateur de la négritude, a écrit « Cahier d’un retour au pays natal » ?', a: 'Aimé Césaire', w: ['Léon-Gontran Damas', 'Frantz Fanon', 'Édouard Glissant'] },
  { d: 2, q: 'En quelle année « Le monde s’effondre » de Chinua Achebe a-t-il été publié ?', a: '1958', w: ['1938', '1968', '1978'] },
  { d: 2, q: 'Dans quelle ville se déroule la bande dessinée « Aya de Yopougon » ?', a: 'Abidjan', w: ['Dakar', 'Bamako', 'Lomé'] },
  { d: 2, q: 'Quelle romancière sénégalaise a écrit « Le Ventre de l’Atlantique » ?', a: 'Fatou Diome', w: ['Mariama Bâ', 'Aminata Sow Fall', 'Ken Bugul'] },
  { d: 2, q: 'Mariama Bâ, autrice d’« Une si longue lettre », était originaire de quel pays ?', a: 'Le Sénégal', w: ['Le Mali', 'La Guinée', 'Le Cameroun'] },
  { d: 2, q: 'Quel est le nom de l’autrice de « Aya de Yopougon » ?', a: 'Marguerite Abouet', w: ['Calixthe Beyala', 'Fatou Keïta', 'Véronique Tadjo'] },

  // ---------- Difficiles ----------
  { d: 3, q: 'Quel film sud-africain a remporté l’Oscar du meilleur film étranger en 2006 ?', a: 'Tsotsi', w: ['District 9', 'Hotel Rwanda', 'Invictus'] },
  { d: 3, q: 'Quelle réalisatrice franco-sénégalaise a reçu le Grand Prix du Festival de Cannes 2019 pour « Atlantique » ?', a: 'Mati Diop', w: ['Alice Diop', 'Safi Faye', 'Wanuri Kahiu'] },
  { d: 3, q: 'Le film « Timbuktu » d’Abderrahmane Sissako a été nommé aux Oscars pour quel pays ?', a: 'La Mauritanie', w: ['Le Mali', 'Le Sénégal', 'Le Niger'] },
  { d: 3, q: 'Quel réalisateur malien a reçu le prix du jury à Cannes en 1987 pour « Yeelen » ?', a: 'Souleymane Cissé', w: ['Ousmane Sembène', 'Abderrahmane Sissako', 'Djibril Diop Mambéty'] },
  { d: 3, q: 'Quel film d’Ousmane Sembène (1966) est considéré comme un des premiers longs-métrages d’Afrique subsaharienne ?', a: 'La Noire de…', w: ['Xala', 'Le Mandat', 'Camp de Thiaroye'] },
  { d: 3, q: 'Quel romancier malien, auteur du « Devoir de violence », a reçu le prix Renaudot en 1968 ?', a: 'Yambo Ouologuem', w: ['Amadou Hampâté Bâ', 'Seydou Badian', 'Ahmadou Kourouma'] },
  { d: 3, q: 'Quelle écrivaine sud-africaine a reçu le prix Nobel de littérature en 1991 ?', a: 'Nadine Gordimer', w: ['Doris Lessing', 'Toni Morrison', 'Olive Schreiner'] },
  { d: 3, q: 'Quel écrivain sud-africain a reçu le prix Nobel de littérature en 2003 ?', a: 'J. M. Coetzee', w: ['André Brink', 'Alan Paton', 'Athol Fugard'] },
  { d: 3, q: 'Quel écrivain d’origine tanzanienne a reçu le prix Nobel de littérature en 2021 ?', a: 'Abdulrazak Gurnah', w: ['Ngũgĩ wa Thiong’o', 'Wole Soyinka', 'Chinua Achebe'] },
  { d: 3, q: 'Dans quelle langue l’écrivain kényan Ngũgĩ wa Thiong’o a-t-il choisi d’écrire une grande partie de son œuvre ?', a: 'Le kikuyu', w: ['Le swahili', 'L’anglais uniquement', 'Le luo'] },
  { d: 3, q: 'À quel peuple est liée la princesse Yennenga, qui a donné son nom au grand prix du Fespaco ?', a: 'Les Mossi', w: ['Les Dogon', 'Les Peuls', 'Les Bambara'] },
  { d: 3, q: 'Quel écrivain congolais est l’auteur de « La Vie et demie » ?', a: 'Sony Labou Tansi', w: ['Henri Lopes', 'Tchicaya U Tam’si', 'Emmanuel Dongala'] },
  { d: 3, q: 'Quel roman d’Ousmane Sembène raconte une grande grève de cheminots sur la ligne Dakar-Niger ?', a: 'Les Bouts de bois de Dieu', w: ['Le Docker noir', 'O pays, mon beau peuple', 'Xala'] },
  { d: 3, q: 'Quel écrivain guinéen a reçu le prix Renaudot 2008 pour « Le Roi de Kahel » ?', a: 'Tierno Monénembo', w: ['Camara Laye', 'Alioum Fantouré', 'William Sassine'] },
];
