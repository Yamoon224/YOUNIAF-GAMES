import type { RawQuestion } from '../engine';

// Banque « Les plats du continent » (gastronomie africaine). d : 1 = facile, 2 = moyen, 3 = difficile.
// Les origines contestées (jollof, fufu…) sont formulées en conséquence.
export const platsBank: RawQuestion[] = [
  // ---------- Faciles ----------
  { d: 1, q: 'Le thiéboudienne est le plat emblématique de quel pays ?', a: 'Le Sénégal', w: ['Le Mali', 'La Guinée', 'Le Cameroun'] },
  { d: 1, q: 'Le tajine est une spécialité de quelle région d’Afrique ?', a: 'Le Maghreb', w: ['L’Afrique de l’Ouest', 'L’Afrique australe', 'L’Afrique centrale'] },
  { d: 1, q: 'Le kedjenou est un plat traditionnel de quel pays ?', a: 'La Côte d’Ivoire', w: ['Le Sénégal', 'Le Cameroun', 'Le Bénin'] },
  { d: 1, q: 'L’alloco, très populaire en Côte d’Ivoire, est préparé avec…', a: 'De la banane plantain frite', w: ['De l’igname bouillie', 'Du manioc râpé', 'Du maïs grillé'] },
  { d: 1, q: 'Le couscous est traditionnellement préparé à partir de…', a: 'Semoule de blé', w: ['Riz', 'Manioc', 'Mil fermenté'] },
  { d: 1, q: 'Quel plat éthiopien est une grande crêpe spongieuse servie avec des sauces ?', a: 'L’injera', w: ['Le couscous', 'Le fufu', 'Le chapati'] },
  { d: 1, q: 'Quel plat de riz rouge épicé est au cœur d’une « rivalité amicale » entre le Nigeria et le Ghana ?', a: 'Le riz jollof', w: ['Le riz gras', 'Le pilau', 'Le thiakry'] },
  { d: 1, q: 'Le poulet DG est une spécialité de quel pays ?', a: 'Le Cameroun', w: ['Le Gabon', 'Le Togo', 'Le Sénégal'] },
  { d: 1, q: 'Le koshari est le plat national de quel pays ?', a: 'L’Égypte', w: ['Le Maroc', 'La Tunisie', 'L’Algérie'] },
  { d: 1, q: 'Le bissap est une boisson préparée avec…', a: 'Des fleurs d’hibiscus', w: ['Du gingembre', 'Du mil', 'De la canne à sucre'] },
  { d: 1, q: 'L’attiéké est fabriqué à partir de…', a: 'Manioc', w: ['Igname', 'Mil', 'Banane plantain'] },
  { d: 1, q: 'Le poulet yassa est une spécialité originaire de quel pays ?', a: 'Le Sénégal', w: ['La Guinée', 'Le Burkina Faso', 'Le Ghana'] },
  { d: 1, q: 'Quelle viande séchée est une spécialité d’Afrique du Sud ?', a: 'Le biltong', w: ['Le kilishi', 'Le suya', 'Le kitoza'] },

  // ---------- Moyennes ----------
  { d: 2, q: 'Le mafé est une sauce à base de…', a: 'Pâte d’arachide', w: ['Gombo', 'Feuilles de manioc', 'Graines de palme'] },
  { d: 2, q: 'Le ndolé, plat national du Cameroun, est préparé avec…', a: 'Des feuilles amères et des arachides', w: ['Du poisson fumé seulement', 'Du maïs et du lait', 'Du riz et du curry'] },
  { d: 2, q: 'Quelle spécialité ghanéenne associe riz et haricots, souvent servie avec du poisson ?', a: 'Le waakye', w: ['Le banku', 'Le kenkey', 'Le kelewele'] },
  { d: 2, q: 'Le kelewele, snack ghanéen très populaire, est fait de…', a: 'Banane plantain épicée et frite', w: ['Manioc grillé', 'Igname pilée', 'Maïs soufflé'] },
  { d: 2, q: 'Le suya est une spécialité nigériane qui consiste en…', a: 'Des brochettes de viande épicées', w: ['Une soupe de poisson', 'Un gâteau de haricots', 'Un riz pilé'] },
  { d: 2, q: 'Le bunny chow, plat de rue de Durban, est…', a: 'Un pain évidé rempli de curry', w: ['Une soupe de lapin', 'Un biscuit au chocolat', 'Une salade de riz'] },
  { d: 2, q: 'Le pastilla est un feuilleté sucré-salé typique de quel pays ?', a: 'Le Maroc', w: ['La Tunisie', 'L’Égypte', 'La Libye'] },
  { d: 2, q: 'La harira est une soupe très consommée au Maroc durant…', a: 'Le ramadan', w: ['La saison des pluies', 'La récolte du cacao', 'Le carnaval'] },
  { d: 2, q: 'Le brik est un feuilleté frit typique de quel pays ?', a: 'La Tunisie', w: ['La Mauritanie', 'Le Soudan', 'Le Mali'] },
  { d: 2, q: 'La moambe est un plat célèbre en RD Congo, préparé avec…', a: 'De la sauce de noix de palme', w: ['Du lait de coco', 'De la pâte d’arachide', 'Des feuilles de manioc'] },
  { d: 2, q: 'La cachupa est le plat national de quel pays ?', a: 'Le Cap-Vert', w: ['L’Angola', 'Le Mozambique', 'Sao Tomé'] },
  { d: 2, q: 'L’ugali, très consommé au Kenya et en Tanzanie, est une pâte de…', a: 'Farine de maïs', w: ['Farine de manioc', 'Semoule de blé', 'Farine de riz'] },
  { d: 2, q: 'Le nyama choma est une spécialité d’Afrique de l’Est qui consiste en…', a: 'De la viande grillée', w: ['Une soupe de légumes', 'Un riz au lait', 'Un gâteau de banane'] },
  { d: 2, q: 'Le matoke, plat d’Ouganda, est fait de…', a: 'Bananes vertes cuites', w: ['Haricots rouges', 'Patates douces', 'Maïs concassé'] },
  { d: 2, q: 'Le garba, plat de rue très prisé des étudiants ivoiriens, associe l’attiéké à…', a: 'Du thon frit', w: ['Du poulet braisé', 'Du bœuf bouilli', 'Du poisson fumé'] },
  { d: 2, q: 'Le sadza est la base de l’alimentation dans quel pays ?', a: 'Le Zimbabwe', w: ['Le Ghana', 'La Tunisie', 'Le Sénégal'] },
  { d: 2, q: 'Quelle boisson ivoirienne est un jus de gingembre ?', a: 'Le gnamakoudji', w: ['Le bissap', 'Le dolo', 'Le tchapalo'] },
  { d: 2, q: 'Le tô, très consommé au Burkina Faso et au Mali, est une pâte de…', a: 'Mil ou de sorgho', w: ['Riz', 'Blé', 'Banane'] },
  { d: 2, q: 'Quel plat égyptien est fait de fèves cuites lentement ?', a: 'Le ful medames', w: ['Le tajine', 'Le fufu', 'La chorba'] },

  // ---------- Difficiles ----------
  { d: 3, q: 'Quelle céréale, la plus petite du monde, est à la base de l’injera ?', a: 'Le teff', w: ['Le fonio', 'Le sorgho', 'Le millet'] },
  { d: 3, q: 'Quel mélange d’épices est emblématique de la cuisine éthiopienne ?', a: 'Le berbéré', w: ['Le ras el hanout', 'La harissa', 'Le garam masala'] },
  { d: 3, q: 'Quel mélange d’épices est très utilisé au Maroc ?', a: 'Le ras el hanout', w: ['Le berbéré', 'Le yaji', 'Le dukkah'] },
  { d: 3, q: 'La harissa est une pâte de piment typique de quel pays ?', a: 'La Tunisie', w: ['Le Nigeria', 'L’Éthiopie', 'Le Mali'] },
  { d: 3, q: 'Quel condiment fermenté fait de graines de néré est très utilisé en Afrique de l’Ouest ?', a: 'Le soumbala', w: ['Le nuoc-mâm', 'Le miso', 'Le piri-piri'] },
  { d: 3, q: 'Quelle céréale africaine très ancienne est cultivée en Afrique de l’Ouest et considérée comme une des plus anciennes ?', a: 'Le fonio', w: ['Le blé', 'Le riz Basmati', 'Le quinoa'] },
  { d: 3, q: 'Le rooibos, boisson sans théine, est originaire de quel pays ?', a: 'L’Afrique du Sud', w: ['Le Kenya', 'Le Maroc', 'L’Éthiopie'] },
  { d: 3, q: 'Le thé à la menthe est surtout associé à quelle région ?', a: 'Le Maghreb', w: ['L’Afrique centrale', 'L’Afrique australe', 'La Corne de l’Afrique'] },
  { d: 3, q: 'Quel pays est connu pour sa cérémonie traditionnelle du café ?', a: 'L’Éthiopie', w: ['Le Ghana', 'Le Sénégal', 'La Namibie'] },
  { d: 3, q: 'Le « Rolex », snack de rue ougandais, est composé de…', a: 'Chapati roulé avec une omelette', w: ['Banane et arachides', 'Riz et haricots', 'Pain et sardines'] },
  { d: 3, q: 'Le dawadawa ghanéen est l’équivalent de quel condiment ouest-africain ?', a: 'Le soumbala', w: ['Le berbéré', 'La harissa', 'Le piment pili-pili'] },
  { d: 3, q: 'Le chikwangue (bâton de manioc) est très consommé dans quelle région ?', a: 'L’Afrique centrale', w: ['Le Maghreb', 'L’Afrique australe', 'La Corne de l’Afrique'] },
  { d: 3, q: 'La muamba de galinha est un plat emblématique de quel pays ?', a: 'L’Angola', w: ['Le Mali', 'Le Kenya', 'La Tunisie'] },
  { d: 3, q: 'Le placali, plat ivoirien, est une pâte de…', a: 'Manioc fermenté', w: ['Igname', 'Taro', 'Patate douce'] },
];
