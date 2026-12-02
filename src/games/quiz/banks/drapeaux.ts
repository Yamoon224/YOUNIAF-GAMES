import type { RawQuestion } from '../engine';

// Banque « Drapeaux d'Afrique » : chaque drapeau est décrit avec des mots (couleurs, motifs, disposition), sans image.
// Les descriptions portent sur les drapeaux en vigueur ; à faire relire avant le lancement. d : 1 = facile, 2 = moyen, 3 = difficile.
export const drapeauxBank: RawQuestion[] = [
  // ---------- Faciles ----------
  { d: 1, q: 'Quel pays a un drapeau orné d’un grand « Y » couché qui réunit six couleurs ?', a: 'L’Afrique du Sud', w: ['La Namibie', 'Le Zimbabwe', 'Le Kenya'] },
  { d: 1, q: 'Quel pays a un drapeau rouge avec une étoile verte à cinq branches au centre ?', a: 'Le Maroc', w: ['L’Algérie', 'La Tunisie', 'L’Égypte'] },
  { d: 1, q: 'Quel pays a un drapeau à bandes horizontales rouge, blanche et noire, avec un aigle doré au centre ?', a: 'L’Égypte', w: ['Le Soudan', 'L’Algérie', 'La Libye'] },
  { d: 1, q: 'Quel pays a un drapeau à bandes horizontales rouge, jaune et verte, avec une étoile noire au centre ?', a: 'Le Ghana', w: ['Le Sénégal', 'Le Mali', 'Le Cameroun'] },
  { d: 1, q: 'Quel pays a un drapeau à trois bandes verticales verte, jaune et rouge, avec une étoile verte au centre ?', a: 'Le Sénégal', w: ['Le Mali', 'La Guinée', 'Le Cameroun'] },
  { d: 1, q: 'Quel pays a un drapeau formé de deux bandes vertes séparées par une bande blanche verticale ?', a: 'Le Nigeria', w: ['La Côte d’Ivoire', 'Le Niger', 'Le Bénin'] },
  { d: 1, q: 'Quel pays a un drapeau à trois bandes verticales orange, blanche et verte ?', a: 'La Côte d’Ivoire', w: ['Le Nigeria', 'Le Niger', 'La Guinée'] },
  { d: 1, q: 'Quel pays a un drapeau coupé en deux moitiés verticales, verte et blanche, avec un croissant et une étoile rouges ?', a: 'L’Algérie', w: ['La Tunisie', 'Le Maroc', 'La Mauritanie'] },
  { d: 1, q: 'Quel pays a un drapeau rouge avec un disque blanc au centre contenant un croissant et une étoile rouges ?', a: 'La Tunisie', w: ['L’Algérie', 'Le Maroc', 'La Libye'] },
  { d: 1, q: 'Quel pays a un drapeau noir, rouge et vert séparés par des filets blancs, avec un bouclier et deux lances masaï ?', a: 'Le Kenya', w: ['L’Ouganda', 'Le Malawi', 'Le Zimbabwe'] },
  { d: 1, q: 'Quel pays a un drapeau bleu orné de dix étoiles jaunes disposées en cercle ?', a: 'Le Cap-Vert', w: ['La Somalie', 'Djibouti', 'Le Botswana'] },
  { d: 1, q: 'Quel pays a un drapeau bleu ciel avec une seule étoile blanche à cinq branches au centre ?', a: 'La Somalie', w: ['Djibouti', 'La République démocratique du Congo', 'Le Botswana'] },
  { d: 1, q: 'Quel pays a un drapeau vert, jaune et rouge en bandes horizontales (de haut en bas), avec un emblème bleu au centre ?', a: 'L’Éthiopie', w: ['Le Ghana', 'Le Bénin', 'Le Mali'] },
  { d: 1, q: 'Quel pays a un drapeau avec une moitié rouge en haut, une moitié verte en bas et une étoile jaune au centre ?', a: 'Le Burkina Faso', w: ['Le Ghana', 'Le Sénégal', 'Le Cameroun'] },

  // ---------- Moyens ----------
  { d: 2, q: 'Quel pays a un drapeau à trois bandes verticales verte, rouge et jaune, avec une étoile jaune sur la bande rouge ?', a: 'Le Cameroun', w: ['Le Sénégal', 'Le Mali', 'La Guinée'] },
  { d: 2, q: 'Quel pays a un drapeau à trois bandes verticales, de gauche à droite : verte, jaune, rouge, sans aucun emblème ?', a: 'Le Mali', w: ['La Guinée', 'Le Sénégal', 'Le Bénin'] },
  { d: 2, q: 'Quel pays a un drapeau à trois bandes verticales, de gauche à droite : rouge, jaune, verte, sans aucun emblème ?', a: 'La Guinée', w: ['Le Mali', 'Le Sénégal', 'Le Cameroun'] },
  { d: 2, q: 'Quel pays a un drapeau rouge en haut, noir en bas, orné d’une machette, d’une demi-roue dentée et d’une étoile jaune ?', a: 'L’Angola', w: ['Le Mozambique', 'Le Zimbabwe', 'Le Malawi'] },
  { d: 2, q: 'Quel pays africain porte un fusil d’assaut sur son drapeau ?', a: 'Le Mozambique', w: ['L’Angola', 'Le Zimbabwe', 'La Namibie'] },
  { d: 2, q: 'Quel pays a un drapeau à sept bandes horizontales, avec un triangle blanc portant un oiseau de pierre et une étoile rouge ?', a: 'Le Zimbabwe', w: ['Le Malawi', 'La Zambie', 'Le Rwanda'] },
  { d: 2, q: 'Quel pays a un drapeau à bandes horizontales bleu ciel, jaune et verte, avec un soleil doré à droite ?', a: 'Le Rwanda', w: ['Le Gabon', 'Djibouti', 'Le Botswana'] },
  { d: 2, q: 'Quel pays a un drapeau rouge, blanc et noir en bandes horizontales, avec un triangle vert du côté de la hampe ?', a: 'Le Soudan', w: ['L’Égypte', 'La Libye', 'L’Érythrée'] },
  { d: 2, q: 'Quel pays a un drapeau avec une diagonale rouge à liseré blanc séparant un triangle bleu et un triangle vert, et un soleil dans le coin ?', a: 'La Namibie', w: ['La Tanzanie', 'L’Afrique du Sud', 'Le Botswana'] },
  { d: 2, q: 'Quel pays a un drapeau noir, rouge et vert, avec un soleil rouge levant sur la bande noire ?', a: 'Le Malawi', w: ['Le Kenya', 'L’Ouganda', 'Le Zimbabwe'] },
  { d: 2, q: 'Quel pays a un drapeau à six bandes noir, jaune et rouge répétées, avec une grue couronnée au centre ?', a: 'L’Ouganda', w: ['Le Kenya', 'Le Malawi', 'Le Rwanda'] },
  { d: 2, q: 'Quel pays a un drapeau avec une diagonale noire bordée de jaune séparant un triangle vert et un triangle bleu ?', a: 'La Tanzanie', w: ['La Namibie', 'Le Congo', 'Le Zimbabwe'] },
  { d: 2, q: 'Quel pays a un drapeau avec une bande blanche verticale à gauche et deux bandes horizontales, rouge et verte, à droite ?', a: 'Madagascar', w: ['Le Bénin', 'Le Libéria', 'Le Togo'] },
  { d: 2, q: 'Quel pays africain a un drapeau de rayures rouges et blanches avec un carré bleu à étoile blanche, qui rappelle celui des États-Unis ?', a: 'Le Libéria', w: ['La Sierra Leone', 'Le Togo', 'La Côte d’Ivoire'] },
  { d: 2, q: 'Quel pays a un drapeau avec une large bande noire au centre, une bande rouge en haut, une bande verte en bas, un croissant et une étoile blancs ?', a: 'La Libye', w: ['Le Soudan', 'L’Égypte', 'La Mauritanie'] },
  { d: 2, q: 'Quel pays a un drapeau à trois bandes horizontales : verte, jaune et bleue ?', a: 'Le Gabon', w: ['Le Cameroun', 'Le Congo', 'La Guinée'] },
  { d: 2, q: 'Quel pays a un drapeau avec une bande verte verticale à gauche, et deux bandes horizontales, jaune puis rouge, à droite ?', a: 'Le Bénin', w: ['Madagascar', 'Le Togo', 'La Guinée'] },
  { d: 2, q: 'Quel pays a un drapeau vert, orné d’un croissant et d’une étoile jaunes, avec une bande rouge en haut et en bas ?', a: 'La Mauritanie', w: ['L’Algérie', 'La Tunisie', 'Le Maroc'] },
  { d: 2, q: 'De quelle couleur est l’étoile placée au centre du drapeau du Ghana ?', a: 'Noire', w: ['Jaune', 'Verte', 'Rouge'] },

  // ---------- Difficiles ----------
  { d: 3, q: 'Quel pays a un drapeau de cinq bandes horizontales vertes et jaunes, avec un carré rouge portant une étoile blanche ?', a: 'Le Togo', w: ['Le Ghana', 'Le Bénin', 'Le Libéria'] },
  { d: 3, q: 'Quel pays a un drapeau vert orné d’un aigle orange, avec trois bandes verticales (rouge, noire, orange) à droite ?', a: 'La Zambie', w: ['Le Malawi', 'Le Zimbabwe', 'Le Kenya'] },
  { d: 3, q: 'Quel pays a un drapeau bleu ciel avec une étoile jaune dans un coin et une bande rouge en diagonale à liserés jaunes ?', a: 'La République démocratique du Congo', w: ['Le Congo', 'La Somalie', 'Djibouti'] },
  { d: 3, q: 'Quel pays a un drapeau avec une bande diagonale jaune, bordée d’un triangle vert (en haut) et d’un triangle rouge (en bas) ?', a: 'Le Congo', w: ['La République démocratique du Congo', 'La Tanzanie', 'Le Gabon'] },
  { d: 3, q: 'Quel pays a un drapeau bleu clair et vert, avec un triangle blanc portant une étoile rouge ?', a: 'Djibouti', w: ['La Somalie', 'L’Érythrée', 'Le Botswana'] },
  { d: 3, q: 'Quel pays a un drapeau bleu clair avec une bande noire bordée de blanc au centre ?', a: 'Le Botswana', w: ['Djibouti', 'La Somalie', 'La Namibie'] },
  { d: 3, q: 'Quel pays a un drapeau avec un grand triangle rouge portant une branche d’olivier jaune ?', a: 'L’Érythrée', w: ['Djibouti', 'Le Soudan', 'L’Éthiopie'] },
  { d: 3, q: 'Quel pays a un drapeau dont cinq bandes obliques (bleue, jaune, rouge, blanche, verte) partent du même coin ?', a: 'Les Seychelles', w: ['Maurice', 'Les Comores', 'Madagascar'] },
  { d: 3, q: 'Quel pays a un drapeau de quatre bandes horizontales : rouge, bleue, jaune et verte ?', a: 'Maurice', w: ['Les Seychelles', 'Les Comores', 'Le Cap-Vert'] },
  { d: 3, q: 'Quel pays a un drapeau avec une croix blanche en sautoir, des triangles rouge et vert et trois étoiles ?', a: 'Le Burundi', w: ['Le Rwanda', 'Les Comores', 'Le Malawi'] },
  { d: 3, q: 'Quel pays a un drapeau de quatre bandes horizontales jaune, blanche, rouge et bleue, avec un triangle vert portant un croissant et quatre étoiles blancs ?', a: 'Les Comores', w: ['Maurice', 'Les Seychelles', 'La Mauritanie'] },
  { d: 3, q: 'Quel pays a un drapeau avec une bande verticale rouge à étoile noire à gauche, et deux bandes horizontales, jaune puis verte ?', a: 'La Guinée-Bissau', w: ['Le Mali', 'La Guinée', 'Le Ghana'] },
  { d: 3, q: 'Quel pays a un drapeau noir, rouge et vert séparés de filets blancs, avec un triangle bleu portant une étoile jaune ?', a: 'Le Soudan du Sud', w: ['Le Kenya', 'Le Soudan', 'Le Malawi'] },
  { d: 3, q: 'Quel pays a un drapeau bleu, blanc et vert en bandes horizontales, avec un chapeau traditionnel noir au centre ?', a: 'Le Lesotho', w: ['Le Botswana', 'La Namibie', 'L’Eswatini'] },
];
