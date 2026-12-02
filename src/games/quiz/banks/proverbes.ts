import type { RawQuestion } from '../engine';

// Banque « Proverbes et expressions » : proverbes largement partagés dans les traditions orales d'Afrique.
// Pour éviter d'attribuer à tort un proverbe à un peuple précis, la plupart sont présentés comme proverbes africains ;
// seules les attributions établies sont données (Hampâté Bâ, Sankofa chez les Akan, Ubuntu en Afrique australe). À faire relire avant le lancement.
// d : 1 = facile, 2 = moyen, 3 = difficile.
export const proverbesBank: RawQuestion[] = [
  // ---------- Faciles : compléter le proverbe ----------
  { d: 1, q: 'Complétez : « Seul on va vite, ensemble on va… »', a: 'Loin', w: ['Haut', 'Bien', 'Longtemps'] },
  { d: 1, q: 'Complétez : « Il faut tout un … pour élever un enfant. »', a: 'Village', w: ['Roi', 'Marché', 'Maître'] },
  { d: 1, q: 'Complétez : « Quand un vieillard meurt, c’est une … qui brûle. »', a: 'Bibliothèque', w: ['Maison', 'Forêt', 'École'] },
  { d: 1, q: 'Complétez : « Tant que les lions n’auront pas leurs propres …, les histoires de chasse tourneront toujours à la gloire du chasseur. »', a: 'Historiens', w: ['Chasseurs', 'Royaumes', 'Villages'] },
  { d: 1, q: 'Complétez : « Le bois ne devient pas … pour avoir longtemps séjourné dans l’eau. »', a: 'Crocodile', w: ['Poisson', 'Hippopotame', 'Serpent'] },
  { d: 1, q: 'Complétez : « L’arbre qui tombe fait plus de … que la forêt qui pousse. »', a: 'Bruit', w: ['Ombre', 'Fruits', 'Racines'] },
  { d: 1, q: 'Complétez : « Qui questionne ne s’… pas. »', a: 'Égare', w: ['Endort', 'Fatigue', 'Ennuie'] },
  { d: 1, q: 'Complétez : « Un seul doigt ne peut pas ramasser un … »', a: 'Grain', w: ['Tronc', 'Troupeau', 'Fleuve'] },
  { d: 1, q: 'Complétez : « Le mensonge peut courir un an, la vérité le rattrape en un … »', a: 'Jour', w: ['Mois', 'Siècle', 'Hiver'] },
  { d: 1, q: 'Complétez : « Petit à petit, l’oiseau fait son … »', a: 'Nid', w: ['Chant', 'Vol', 'Voyage'] },
  { d: 1, q: 'Complétez : « L’eau chaude n’oublie pas qu’elle a été … »', a: 'Froide', w: ['Salée', 'Claire', 'Profonde'] },
  { d: 1, q: 'Complétez : « Un vieillard assis voit plus loin qu’un jeune … »', a: 'Debout', w: ['Couché', 'Savant', 'Fort'] },
  { d: 1, q: 'Complétez : « Lorsque les toiles d’araignée s’unissent, elles peuvent arrêter un … »', a: 'Lion', w: ['Fleuve', 'Orage', 'Éléphant'] },
  { d: 1, q: 'Complétez : « Le fruit ne tombe jamais loin de l’… »', a: 'Arbre', w: ['Enclos', 'Village', 'Rivière'] },

  // ---------- Moyens : comprendre le sens ----------
  { d: 2, q: 'Que signifie le proverbe « Seul on va vite, ensemble on va loin » ?', a: 'Le travail d’équipe mène plus loin que l’action individuelle', w: ['Il faut toujours choisir le chemin le plus court', 'Les voyageurs les plus rapides arrivent premiers', 'Mieux vaut éviter les longs voyages'] },
  { d: 2, q: 'Que signifie « Il faut tout un village pour élever un enfant » ?', a: 'L’éducation d’un enfant est l’affaire de toute la communauté', w: ['Les enfants doivent quitter leur village', 'Seuls les parents peuvent éduquer', 'Un village sans enfants est vide'] },
  { d: 2, q: 'Que signifie « Quand un vieillard meurt, c’est une bibliothèque qui brûle » ?', a: 'Chaque aîné qui disparaît emporte avec lui un savoir précieux', w: ['Il faut brûler les vieux livres', 'Les vieillards aiment la lecture', 'Les bibliothèques sont fragiles'] },
  { d: 2, q: 'Que signifie « Tant que les lions n’auront pas leurs historiens, les histoires de chasse glorifieront le chasseur » ?', a: 'Celui qui ne raconte pas lui-même son histoire la voit racontée à l’avantage des autres', w: ['Les lions sont de meilleurs conteurs', 'Il faut éviter de chasser', 'Les chasseurs sont toujours courageux'] },
  { d: 2, q: 'Que signifie « Le bois ne devient pas crocodile pour avoir longtemps séjourné dans l’eau » ?', a: 'Vivre longtemps quelque part ne change pas ce que l’on est vraiment', w: ['Le bois flotte mieux que le métal', 'Il faut se méfier des crocodiles', 'L’eau fait pourrir tout ce qu’elle touche'] },
  { d: 2, q: 'Que signifie « L’arbre qui tombe fait plus de bruit que la forêt qui pousse » ?', a: 'Le mal fait du bruit, alors que le bien se construit en silence', w: ['Les forêts sont silencieuses', 'Il faut planter des arbres', 'Le bruit éloigne les animaux'] },
  { d: 2, q: 'Que signifie « Qui questionne ne s’égare pas » ?', a: 'Demander conseil évite de se tromper de chemin', w: ['Il ne faut jamais poser de questions', 'Les voyageurs ont toujours raison', 'Poser des questions fait perdre du temps'] },
  { d: 2, q: 'Que signifie « Un seul doigt ne peut pas ramasser un grain » ?', a: 'Seul, on ne peut pas accomplir ce qui demande l’effort de plusieurs', w: ['Il faut éviter de ramasser des graines', 'Les doigts sont plus fragiles que la main', 'Un grain est trop petit pour être utile'] },
  { d: 2, q: 'Que signifie « Le mensonge peut courir un an, la vérité le rattrape en un jour » ?', a: 'La vérité finit toujours par être découverte', w: ['Il faut courir pour dire la vérité', 'Le mensonge est plus rapide que la vérité', 'Les jours passent plus vite que les années'] },
  { d: 2, q: 'Que signifie « L’eau chaude n’oublie pas qu’elle a été froide » ?', a: 'Il ne faut pas oublier ses origines, même après la réussite', w: ['Il faut boire de l’eau froide', 'Tout finit par refroidir', 'Chauffer l’eau demande du temps'] },
  { d: 2, q: 'Que signifie « Un vieillard assis voit plus loin qu’un jeune debout » ?', a: 'L’expérience de l’âge offre une vision plus large que la seule force de la jeunesse', w: ['Il vaut mieux rester assis', 'Les jeunes sont trop petits pour voir', 'Les vieux se déplacent peu'] },
  { d: 2, q: 'Que signifie « Le fruit ne tombe jamais loin de l’arbre » ?', a: 'Les enfants ressemblent souvent à leurs parents', w: ['Il faut ramasser les fruits tôt', 'Les arbres perdent leurs fruits', 'Les fruits mûrissent à l’ombre'] },
  { d: 2, q: 'Que signifie « Petit à petit, l’oiseau fait son nid » ?', a: 'Les grandes choses se construisent avec patience, étape par étape', w: ['Les oiseaux sont paresseux', 'Un nid est vite construit', 'Il faut copier les oiseaux'] },
  { d: 2, q: 'Quel rôle jouent traditionnellement les griots en Afrique de l’Ouest ?', a: 'Conserver et transmettre l’histoire et les généalogies par la parole', w: ['Gouverner le village', 'Soigner les malades', 'Construire les maisons'] },
  { d: 2, q: 'Que signifie le mot « Sankofa », symbole des Akan (Ghana) ?', a: 'Retourner chercher ce qu’on a oublié : le passé éclaire l’avenir', w: ['Partir sans se retourner', 'Gagner toujours la dernière bataille', 'Planter pour les générations futures'] },
  { d: 2, q: 'Complétez : « Quand deux éléphants se battent, c’est l’… qui souffre. »', a: 'Herbe', w: ['Eau', 'Savane', 'Village'] },
  { d: 2, q: 'Complétez : « Quand le tambour change de rythme, le danseur doit changer de … »', a: 'Pas', w: ['Tenue', 'Place', 'Chanson'] },
  { d: 2, q: 'Complétez : « L’étranger a de grands … mais ne voit rien. »', a: 'Yeux', w: ['Pieds', 'Bagages', 'Projets'] },

  // ---------- Difficiles ----------
  { d: 3, q: 'Que signifie la philosophie « Ubuntu », issue des langues bantoues d’Afrique australe ?', a: 'Je suis parce que nous sommes', w: ['La force fait la loi', 'Chacun pour soi', 'Le temps est un fleuve'] },
  { d: 3, q: 'Comment représente-t-on traditionnellement le symbole Sankofa ?', a: 'Par un oiseau qui tourne la tête vers l’arrière', w: ['Par un lion endormi', 'Par un arbre aux racines visibles', 'Par un fleuve qui remonte'] },
  { d: 3, q: 'Dans quelle langue dit-on « Umuntu ngumuntu ngabantu » (« une personne est une personne grâce aux autres ») ?', a: 'Le zoulou', w: ['Le wolof', 'Le swahili', 'Le haoussa'] },
  { d: 3, q: 'Que désigne un « arbre à palabres » ?', a: 'Un lieu de rencontre où la communauté débat et règle ses différends', w: ['Un arbre qui donne un fruit rare', 'Une danse de récolte', 'Un instrument à cordes'] },
  { d: 3, q: 'Que signifie « Quand deux éléphants se battent, c’est l’herbe qui souffre » ?', a: 'Les conflits des puissants font souffrir les plus faibles', w: ['Les éléphants détruisent la savane', 'L’herbe pousse après la bataille', 'Il faut éviter les éléphants'] },
  { d: 3, q: 'Que signifie « Quand le tambour change de rythme, le danseur doit changer de pas » ?', a: 'Il faut savoir s’adapter quand les circonstances changent', w: ['Il faut apprendre à jouer du tambour', 'Les danseurs suivent toujours le chef', 'Un tambour ne doit jamais s’arrêter'] },
  { d: 3, q: 'Que signifie « L’étranger a de grands yeux mais ne voit rien » ?', a: 'Celui qui vient de l’extérieur ne comprend pas tout ce qu’il regarde', w: ['Les étrangers ont une mauvaise vue', 'Il faut fermer les yeux pour voir', 'Les visiteurs sont toujours bienvenus'] },
  { d: 3, q: 'Que signifie « Teranga », mot wolof qui sert de devise au Sénégal ?', a: 'L’hospitalité', w: ['La liberté', 'Le courage', 'L’honneur'] },
  { d: 3, q: 'Que signifie « Harambee », devise du Kenya en swahili ?', a: 'Tirons tous ensemble', w: ['Paix et liberté', 'Travail et patrie', 'Unité et progrès'] },
  { d: 3, q: 'Que signifie le proverbe swahili « Haraka haraka haina baraka » ?', a: 'La précipitation ne porte pas bonheur', w: ['Le travail rend libre', 'La chance sourit aux audacieux', 'Qui dort dîne'] },
  { d: 3, q: 'Dans quelle langue dit-on « Harambee » ?', a: 'Le swahili', w: ['Le zoulou', 'Le wolof', 'Le lingala'] },
  { d: 3, q: 'Dans quelle langue dit-on « Sankofa » ?', a: 'Le twi (akan)', w: ['Le yoruba', 'Le zoulou', 'Le haoussa'] },
  { d: 3, q: 'Quel écrivain malien est l’auteur de la formule « Quand un vieillard meurt, c’est une bibliothèque qui brûle » ?', a: 'Amadou Hampâté Bâ', w: ['Léopold Sédar Senghor', 'Chinua Achebe', 'Cheikh Anta Diop'] },
  { d: 3, q: 'Que signifie le proverbe swahili « Pole pole ndio mwendo » ?', a: 'Doucement, c’est la bonne façon d’avancer', w: ['Vite, on arrive plus tôt', 'Qui ne risque rien n’a rien', 'Le voyage est long'] },
];
