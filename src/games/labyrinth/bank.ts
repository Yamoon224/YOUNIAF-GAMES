import type { RawQuestion } from '../quiz/engine';

// Banque « The Bible Labyrinth » : récits bibliques très connus (Genèse, Exode, récits de David et des prophètes, Évangiles, Actes).
// Les questions portent sur ce que RACONTE le texte, sans interprétation doctrinale. Les références (e) renvoient aux livres.
// À faire relire avant le lancement. d : 1 = facile, 2 = moyen, 3 = difficile.
export const bibleBank: RawQuestion[] = [
  // ---------- Faciles ----------
  { d: 1, q: 'Qui a construit une arche pour survivre au déluge ?', a: 'Noé', w: ['Moïse', 'Abraham', 'Jonas'], e: 'Genèse 6 à 9.' },
  { d: 1, q: 'Qui a affronté le géant Goliath ?', a: 'David', w: ['Samson', 'Salomon', 'Josué'], e: '1 Samuel 17.' },
  { d: 1, q: 'Combien de commandements Dieu donne-t-il à Moïse sur le mont Sinaï ?', a: 'Dix', w: ['Sept', 'Douze', 'Quarante'], e: 'Exode 20.' },
  { d: 1, q: 'Dans quelle ville est né Jésus, selon les Évangiles ?', a: 'Bethléem', w: ['Nazareth', 'Jérusalem', 'Capharnaüm'], e: 'Matthieu 2 et Luc 2.' },
  { d: 1, q: 'Qui a été avalé par un grand poisson ?', a: 'Jonas', w: ['Daniel', 'Élie', 'Paul'], e: 'Livre de Jonas.' },
  { d: 1, q: 'Quel est le premier livre de la Bible ?', a: 'La Genèse', w: ['L’Exode', 'Les Psaumes', 'Matthieu'] },
  { d: 1, q: 'Combien d’apôtres Jésus choisit-il ?', a: 'Douze', w: ['Sept', 'Dix', 'Soixante-dix'], e: 'Matthieu 10 et Luc 6.' },
  { d: 1, q: 'Qui a été jeté dans la fosse aux lions ?', a: 'Daniel', w: ['Jonas', 'Joseph', 'Moïse'], e: 'Daniel 6.' },
  { d: 1, q: 'Dans quel fleuve Jésus a-t-il été baptisé ?', a: 'Le Jourdain', w: ['Le Nil', 'Le Tigre', 'L’Euphrate'], e: 'Matthieu 3.' },
  { d: 1, q: 'Qui est le premier homme dans le récit de la Genèse ?', a: 'Adam', w: ['Noé', 'Abel', 'Abraham'], e: 'Genèse 2.' },
  { d: 1, q: 'Quel animal s’approche d’Ève dans le jardin d’Éden ?', a: 'Le serpent', w: ['Le lion', 'L’âne', 'Le loup'], e: 'Genèse 3.' },
  { d: 1, q: 'Qui, dans le récit de l’Exode, conduit le peuple à travers la mer Rouge ?', a: 'Moïse', w: ['Josué', 'David', 'Élie'], e: 'Exode 14.' },
  { d: 1, q: 'Quelle fête chrétienne célèbre la résurrection de Jésus ?', a: 'Pâques', w: ['Noël', 'La Pentecôte', 'L’Épiphanie'] },
  { d: 1, q: 'Selon la Genèse, en combien de jours Dieu crée-t-il le monde avant de se reposer le septième jour ?', a: 'Six', w: ['Trois', 'Dix', 'Quarante'], e: 'Genèse 1 et 2.' },

  // ---------- Moyennes ----------
  { d: 2, q: 'Dans quel pays Joseph, fils de Jacob, a-t-il été emmené comme esclave par des marchands ?', a: 'L’Égypte', w: ['Babylone', 'L’Assyrie', 'La Perse'], e: 'Genèse 37.' },
  { d: 2, q: 'Qui est le père d’Isaac ?', a: 'Abraham', w: ['Noé', 'Jacob', 'Moïse'], e: 'Genèse 21.' },
  { d: 2, q: 'Pendant combien d’années le peuple d’Israël a-t-il marché dans le désert ?', a: 'Quarante ans', w: ['Sept ans', 'Douze ans', 'Cent ans'], e: 'Nombres 14 et Deutéronome 8.' },
  { d: 2, q: 'Qui rencontre Dieu dans un buisson ardent ?', a: 'Moïse', w: ['Élie', 'Abraham', 'Samuel'], e: 'Exode 3.' },
  { d: 2, q: 'Sur quelle montagne Moïse reçoit-il les tables de la Loi ?', a: 'Le mont Sinaï', w: ['Le mont Carmel', 'Le mont des Oliviers', 'Le mont Thabor'], e: 'Exode 19 et 20.' },
  { d: 2, q: 'Sur quelle montagne l’arche de Noé s’est-elle posée ?', a: 'Les monts Ararat', w: ['Le mont Sinaï', 'Le mont Thabor', 'Le mont Hermon'], e: 'Genèse 8.' },
  { d: 2, q: 'Quel disciple a livré Jésus pour trente pièces d’argent ?', a: 'Judas', w: ['Pierre', 'Thomas', 'Jean'], e: 'Matthieu 26.' },
  { d: 2, q: 'Quel apôtre a renié Jésus trois fois ?', a: 'Pierre', w: ['Jean', 'André', 'Jacques'], e: 'Matthieu 26.' },
  { d: 2, q: 'Quel roi est célèbre pour sa sagesse et la construction du Temple de Jérusalem ?', a: 'Salomon', w: ['David', 'Saül', 'Hérode'], e: '1 Rois 3 à 8.' },
  { d: 2, q: 'Qui rencontre Jésus ressuscité sur le chemin de Damas et change de vie ?', a: 'Paul (Saul de Tarse)', w: ['Pierre', 'Jean', 'Étienne'], e: 'Actes 9.' },
  { d: 2, q: 'Quelle fête juive commémore la sortie d’Égypte ?', a: 'La Pâque (Pessah)', w: ['Hanoukka', 'Pourim', 'Yom Kippour'], e: 'Exode 12.' },
  { d: 2, q: 'Qui fut le premier roi d’Israël ?', a: 'Saül', w: ['David', 'Salomon', 'Samuel'], e: '1 Samuel 10.' },
  { d: 2, q: 'Quelle reine juive a sauvé son peuple en Perse ?', a: 'Esther', w: ['Ruth', 'Déborah', 'Judith'], e: 'Livre d’Esther.' },
  { d: 2, q: 'Quel prophète est enlevé au ciel sur un char de feu ?', a: 'Élie', w: ['Élisée', 'Isaïe', 'Jérémie'], e: '2 Rois 2.' },
  { d: 2, q: 'Quelle femme est restée fidèle à sa belle-mère Noémi ?', a: 'Ruth', w: ['Esther', 'Sara', 'Rébecca'], e: 'Livre de Ruth.' },
  { d: 2, q: 'Qui interprète les rêves du pharaon en Égypte ?', a: 'Joseph', w: ['Daniel', 'Moïse', 'Aaron'], e: 'Genèse 41.' },
  { d: 2, q: 'Quel miracle Jésus accomplit-il lors d’un mariage à Cana ?', a: 'Il transforme l’eau en vin', w: ['Il multiplie les pains', 'Il marche sur l’eau', 'Il guérit un aveugle'], e: 'Jean 2.' },
  { d: 2, q: 'Dans la parabole, qui s’arrête pour secourir l’homme blessé au bord de la route ?', a: 'Le Samaritain', w: ['Le prêtre', 'Le lévite', 'Le soldat'], e: 'Luc 10.' },

  // ---------- Difficiles ----------
  { d: 3, q: 'Quel juge, dont la force est liée à sa chevelure, est trahi par Dalila ?', a: 'Samson', w: ['Gédéon', 'Josué', 'Jephté'], e: 'Juges 16.' },
  { d: 3, q: 'Quel prophète défie les prophètes de Baal sur le mont Carmel ?', a: 'Élie', w: ['Élisée', 'Isaïe', 'Jérémie'], e: '1 Rois 18.' },
  { d: 3, q: 'Quelle ville voit ses murailles tomber au son des trompettes sous Josué ?', a: 'Jéricho', w: ['Babylone', 'Ninive', 'Sodome'], e: 'Josué 6.' },
  { d: 3, q: 'Quelle ville est détruite en même temps que Gomorrhe ?', a: 'Sodome', w: ['Jéricho', 'Ninive', 'Tyr'], e: 'Genèse 19.' },
  { d: 3, q: 'Quel est le plus jeune fils d’Isaï, choisi par Samuel pour devenir roi ?', a: 'David', w: ['Saül', 'Absalom', 'Jonathan'], e: '1 Samuel 16.' },
  { d: 3, q: 'Quel livre raconte les épreuves d’un homme fidèle qui perd ses biens et ses enfants ?', a: 'Le livre de Job', w: ['Le livre de Ruth', 'Le livre d’Esther', 'Le livre de Jonas'] },
  { d: 3, q: 'Combien de jours et de nuits Jonas passe-t-il dans le ventre du poisson ?', a: 'Trois', w: ['Sept', 'Quarante', 'Un'], e: 'Jonas 2.' },
  { d: 3, q: 'Quelle femme prie dans le sanctuaire pour avoir un fils, le futur Samuel ?', a: 'Anne', w: ['Sara', 'Rébecca', 'Rachel'], e: '1 Samuel 1.' },
  { d: 3, q: 'Quel empereur romain ordonne un recensement au moment de la naissance de Jésus ?', a: 'Auguste', w: ['Néron', 'Tibère', 'Constantin'], e: 'Luc 2.' },
  { d: 3, q: 'Quel gouverneur romain a prononcé la condamnation de Jésus ?', a: 'Ponce Pilate', w: ['Hérode', 'Félix', 'Festus'], e: 'Matthieu 27.' },
  { d: 3, q: 'Quelle est la dernière des dix plaies d’Égypte ?', a: 'La mort des premiers-nés', w: ['Les sauterelles', 'Les ténèbres', 'La grêle'], e: 'Exode 11 et 12.' },
  { d: 3, q: 'Quel apôtre a douté de la résurrection avant de voir Jésus ?', a: 'Thomas', w: ['Philippe', 'André', 'Barthélemy'], e: 'Jean 20.' },
  { d: 3, q: 'Qui est considéré comme le premier martyr chrétien, lapidé à Jérusalem ?', a: 'Étienne', w: ['Paul', 'Jacques', 'Pierre'], e: 'Actes 7.' },
  { d: 3, q: 'Qui succède à Moïse pour conduire le peuple dans la terre de Canaan ?', a: 'Josué', w: ['Caleb', 'Aaron', 'Samuel'], e: 'Josué 1.' },
];
