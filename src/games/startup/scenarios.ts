import type { Effects, Scenario } from '../sim/engine';

// Dilemmes de « Ma startup africaine ». Startup fictive, sans secteur ni pays imposés.
// Chaque choix a un coût et un bénéfice : aucune option ne doit être évidente.
const e = (cash = 0, produit = 0, equipe = 0, traction = 0): Effects =>
  Object.fromEntries(([['cash', cash], ['produit', produit], ['equipe', equipe], ['traction', traction]] as const).filter(([, v]) => v !== 0));

export const startupScenarios: Scenario[] = [
  { id: 'levee', theme: 'Financement', title: 'Un investisseur s’intéresse à vous', text: 'Un fonds d’investissement propose de financer votre startup, en échange d’une part importante du capital et d’un siège au conseil.', choices: [
    { label: 'Accepter l’offre complète', effects: e(14, 1, -3, -3), outcome: 'La caisse se remplit, mais vous perdez une partie du contrôle.' },
    { label: 'Négocier une part plus petite', effects: e(8, 1, 2, 1), outcome: 'Un compromis qui vous laisse la main, avec moins d’argent.', risk: { p: 0.35, effects: e(-2, 0, -2, 0), outcome: 'L’investisseur se retire : vous avez perdu du temps.' } },
    { label: 'Refuser et rester autofinancé', effects: e(-2, 0, 3, 1), outcome: 'Vous gardez votre indépendance, mais l’argent est compté.' },
  ] },
  { id: 'bug', theme: 'Produit', title: 'Un bug bloque l’application', text: 'Un bug serveur rend l’application inutilisable. Les utilisateurs se plaignent en ligne.', choices: [
    { label: 'Tout arrêter pour corriger, jour et nuit', effects: e(-3, 9, -8, 2), outcome: 'Le bug est corrigé vite, mais l’équipe est à bout.' },
    { label: 'Corriger en deux jours en équipe réduite', effects: e(-2, 5, -2, -3), outcome: 'Le service est rétabli, mais quelques utilisateurs sont partis.' },
    { label: 'Prévenir les utilisateurs et corriger sans se presser', effects: e(0, 2, 2, -7), outcome: 'L’équipe respire, mais les utilisateurs sont déçus.' },
  ] },
  { id: 'mobile-money', theme: 'Produit', title: 'Intégrer le mobile money', text: 'Vos utilisateurs demandent de payer par mobile money, mais l’intégration est compliquée et coûteuse.', choices: [
    { label: 'Intégrer plusieurs opérateurs', effects: e(-9, 9, -2, 8), outcome: 'Les paiements décollent : beaucoup plus d’utilisateurs s’abonnent.', risk: { p: 0.25, effects: e(-5, 2, -3, 0), outcome: 'L’intégration traîne et déraille.' } },
    { label: 'Commencer par un seul opérateur', effects: e(-4, 5, 0, 4), outcome: 'Un bon début, à moindre coût.' },
    { label: 'Rester sur la carte bancaire', effects: e(1, 0, 0, -4), outcome: 'Vous économisez, mais beaucoup d’utilisateurs ne peuvent pas payer.' },
  ] },
  { id: 'recrutement', theme: 'Équipe', title: 'Recruter un développeur senior', text: 'Un excellent développeur se présente, mais il demande un salaire élevé.', choices: [
    { label: 'Lui offrir le salaire demandé', effects: e(-9, 10, 4, 1), outcome: 'Le produit progresse vite, et l’équipe apprend beaucoup.' },
    { label: 'Proposer un salaire plus bas avec des parts', effects: e(-4, 6, 3, 1), outcome: 'Il accepte : vous gardez de la trésorerie.', risk: { p: 0.3, effects: e(0, -2, -2, 0), outcome: 'Il refuse et va voir ailleurs.' } },
    { label: 'Former un junior de l’équipe', effects: e(-2, 3, 4, 0), outcome: 'Un pari sur l’équipe, moins rapide mais moins cher.' },
  ] },
  { id: 'concurrent', theme: 'Marché', title: 'Un concurrent étranger arrive', text: 'Un grand acteur étranger lance une offre similaire à la vôtre, avec de gros moyens.', choices: [
    { label: 'Réduire vos prix pour le contrer', effects: e(-8, 0, -2, 7), outcome: 'Vos utilisateurs restent, mais vos marges fondent.' },
    { label: 'Miser sur votre connaissance du terrain', effects: e(-3, 4, 3, 4), outcome: 'Vous adaptez le produit aux réalités locales : un vrai atout.' },
    { label: 'Chercher un partenariat avec lui', effects: e(5, 0, -2, 2), outcome: 'Un accord peut vous apporter de l’argent, mais vous perdez en autonomie.', risk: { p: 0.4, effects: e(-1, 0, -3, -3), outcome: 'Il refuse, et vous avez perdu du temps.' } },
  ] },
  { id: 'cofondateur', theme: 'Équipe', title: 'Un désaccord avec votre associé', text: 'Votre cofondateur veut changer d’orientation, vous préférez continuer comme prévu. La tension monte.', choices: [
    { label: 'Suivre son idée de pivot', effects: e(-3, 3, -2, -3), outcome: 'Le nouveau cap est lancé, mais tout n’est pas encore clair.' },
    { label: 'Imposer votre vision', effects: e(0, 1, -7, 1), outcome: 'La ligne reste claire, mais l’équipe est partagée.' },
    { label: 'Faire intervenir un mentor', effects: e(-2, 2, 5, 1), outcome: 'Le mentor aide à trouver un terrain d’entente.' },
  ] },
  { id: 'incubateur', theme: 'Financement', title: 'Postuler à un incubateur', text: 'Un incubateur propose un programme de quatre mois : accompagnement et petit financement, mais en échange de beaucoup de temps.', choices: [
    { label: 'Postuler et suivre tout le programme', effects: e(7, 6, -3, 3), outcome: 'Vous rencontrez des mentors et recevez un financement.', risk: { p: 0.3, effects: e(-2, 0, -3, 0), outcome: 'Vous n’êtes pas retenu : du temps perdu.' } },
    { label: 'Suivre seulement les ateliers utiles', effects: e(2, 3, 0, 1), outcome: 'Vous prenez le meilleur sans vous disperser.' },
    { label: 'Ne pas postuler', effects: e(0, 0, 1, 0), outcome: 'Vous restez concentré sur votre produit.' },
  ] },
  { id: 'client-b2b', theme: 'Ventes', title: 'Un grand client veut un produit sur mesure', text: 'Une grande entreprise veut payer cher pour une version sur mesure de votre produit.', choices: [
    { label: 'Accepter et tout lui consacrer', effects: e(10, -3, -5, -2), outcome: 'Un gros contrat, mais vous délaissez le reste de vos utilisateurs.' },
    { label: 'Accepter en gardant le produit pour tous', effects: e(5, 3, -2, 2), outcome: 'Le contrat finance des fonctionnalités qui profitent à tout le monde.' },
    { label: 'Refuser pour garder le cap', effects: e(-1, 1, 2, 1), outcome: 'Vous restez fidèle à votre vision.' },
  ] },
  { id: 'presse', theme: 'Marketing', title: 'Un journaliste veut vous interviewer', text: 'Un média connu propose un reportage sur votre startup. Il pose des questions franches sur vos résultats.', choices: [
    { label: 'Accepter et jouer la transparence', effects: e(0, 0, 3, 7), outcome: 'L’article est positif et les inscriptions décollent.', risk: { p: 0.25, effects: e(0, 0, -3, -4), outcome: 'L’interview est mal tournée et pointe vos faiblesses.' } },
    { label: 'Envoyer une réponse écrite et prudente', effects: e(0, 0, 0, 3), outcome: 'Un petit article, sans surprise.' },
    { label: 'Décliner', effects: e(0, 0, 1, -2), outcome: 'Vous restez discret, au prix d’une occasion manquée.' },
  ] },
  { id: 'regulation', theme: 'Conformité', title: 'Une nouvelle règle encadre votre secteur', text: 'Une nouvelle réglementation impose de déclarer votre activité et de protéger les données des utilisateurs.', choices: [
    { label: 'Se mettre en conformité tout de suite', effects: e(-7, 4, -2, 3), outcome: 'Vous êtes en règle et vos utilisateurs vous font plus confiance.' },
    { label: 'Faire le minimum nécessaire', effects: e(-3, 1, 0, 0), outcome: 'Juste assez pour rester dans les clous.' },
    { label: 'Ignorer pour l’instant', effects: e(2, 0, 0, 0), outcome: 'Vous économisez, mais le risque grandit.', risk: { p: 0.4, effects: e(-8, -2, -3, -6), outcome: 'Un contrôle tombe : amende et mauvaise publicité.' } },
  ] },
  { id: 'langues', theme: 'Produit', title: 'Traduire l’application en langues locales', text: 'De nombreux utilisateurs préféreraient utiliser l’application dans leur langue maternelle.', choices: [
    { label: 'Traduire en plusieurs langues locales', effects: e(-7, 6, 2, 8), outcome: 'L’adoption explose dans les nouvelles régions.', risk: { p: 0.2, effects: e(-3, 0, 0, 0), outcome: 'Certaines traductions sont maladroites et doivent être refaites.' } },
    { label: 'Ajouter une langue à la fois', effects: e(-3, 3, 1, 4), outcome: 'Une montée en puissance progressive.' },
    { label: 'Garder le français et l’anglais', effects: e(1, 0, 0, -3), outcome: 'Vous économisez, mais restez dans un cercle plus étroit.' },
  ] },
  { id: 'viral', theme: 'Marketing', title: 'Une campagne virale ?', text: 'Un défi sur les réseaux sociaux pourrait faire connaître votre application à des milliers de jeunes.', choices: [
    { label: 'Lancer une grosse campagne avec influenceurs', effects: e(-10, 0, 1, 11), outcome: 'Des milliers de nouveaux utilisateurs en une semaine !', risk: { p: 0.3, effects: e(-6, 0, 0, 2), outcome: 'La campagne ne prend pas : un gros coût pour peu de résultats.' } },
    { label: 'Tester avec quelques créateurs de contenu', effects: e(-3, 0, 1, 5), outcome: 'Un bon test, peu risqué.' },
    { label: 'Compter sur le bouche-à-oreille', effects: e(0, 0, 0, 1), outcome: 'Une croissance lente mais sans frais.' },
  ] },
  { id: 'telecom', theme: 'Partenariats', title: 'Un opérateur télécom propose un partenariat', text: 'Un opérateur de téléphonie veut proposer votre application à ses abonnés, à condition de partager les revenus.', choices: [
    { label: 'Accepter un partenariat exclusif', effects: e(6, 1, -3, 7), outcome: 'Vous touchez des millions d’abonnés, mais vous dépendez de l’opérateur.' },
    { label: 'Accepter sans exclusivité', effects: e(3, 1, 1, 5), outcome: 'Une bonne visibilité, tout en gardant votre liberté.', risk: { p: 0.3, effects: e(0, 0, -1, 0), outcome: 'L’opérateur met peu l’application en avant.' } },
    { label: 'Refuser, les conditions sont trop dures', effects: e(0, 0, 1, -2), outcome: 'Vous gardez votre autonomie.' },
  ] },
  { id: 'securite', theme: 'Produit', title: 'Une faille de sécurité est découverte', text: 'Un chercheur en sécurité vous signale une faille qui pourrait exposer les données de vos utilisateurs.', choices: [
    { label: 'La corriger immédiatement et informer les utilisateurs', effects: e(-5, 6, -2, 2), outcome: 'Votre transparence rassure : la confiance se renforce.' },
    { label: 'Corriger discrètement', effects: e(-3, 4, 0, 0), outcome: 'La faille est fermée sans bruit.', risk: { p: 0.35, effects: e(0, -3, -2, -7), outcome: 'La faille est révélée plus tard : la confiance est ébranlée.' } },
    { label: 'La reporter, ce n’est pas urgent', effects: e(2, 0, 0, 0), outcome: 'Vous gagnez du temps pour autre chose.', risk: { p: 0.5, effects: e(-6, -6, -3, -9), outcome: 'Les données fuient : un scandale pour la startup.' } },
  ] },
  { id: 'expansion', theme: 'Croissance', title: 'Ouvrir dans un pays voisin', text: 'Des utilisateurs d’un pays voisin demandent votre service. Il faudrait une équipe locale et des partenaires.', choices: [
    { label: 'Lancer tout de suite avec une équipe locale', effects: e(-11, 3, -2, 11), outcome: 'Le lancement attire de nombreux utilisateurs.', risk: { p: 0.3, effects: e(-5, 0, -4, -2), outcome: 'Le marché local est plus difficile que prévu.' } },
    { label: 'Tester avec un partenaire local', effects: e(-4, 2, 0, 5), outcome: 'Une approche prudente qui porte ses fruits.' },
    { label: 'Se concentrer sur le marché actuel', effects: e(1, 2, 2, -1), outcome: 'Vous consolidez votre base.' },
  ] },
  { id: 'hackathon', theme: 'Équipe', title: 'Organiser un hackathon', text: 'Vos développeurs proposent un week-end pour inventer de nouvelles fonctionnalités.', choices: [
    { label: 'Organiser un vrai hackathon avec prix', effects: e(-5, 6, 7, 2), outcome: 'L’énergie est au sommet et de bonnes idées émergent.' },
    { label: 'Une journée d’idées en interne', effects: e(-1, 3, 4, 0), outcome: 'Simple, efficace et apprécié.' },
    { label: 'Refuser, le travail courant passe avant', effects: e(1, 0, -5, 0), outcome: 'Vous gagnez du temps de travail, mais l’équipe est déçue.' },
  ] },
  { id: 'licenciement', theme: 'Équipe', title: 'Il faut réduire les coûts', text: 'La trésorerie baisse vite. Vous pourriez vous séparer de deux personnes.', choices: [
    { label: 'Licencier deux personnes', effects: e(8, -3, -9, 0), outcome: 'La caisse respire, mais le moral s’effondre.' },
    { label: 'Réduire tous les salaires temporairement', effects: e(5, 0, -5, 0), outcome: 'Tout le monde fait un effort, mais l’inquiétude monte.' },
    { label: 'Chercher des économies ailleurs', effects: e(3, -2, 1, 0), outcome: 'Vous renégociez vos abonnements et vos loyers.' },
  ] },
  { id: 'concours', theme: 'Financement', title: 'Un concours de startups', text: 'Un concours promet une belle récompense aux meilleures startups, mais demande beaucoup de préparation.', choices: [
    { label: 'Tout donner pour gagner', effects: e(-2, -1, -3, 3), outcome: 'Un pitch réussi, de la visibilité et une récompense.', risk: { p: 0.55, effects: e(-3, -2, -4, 0), outcome: 'Vous ne gagnez pas : de l’énergie dépensée pour rien.' } },
    { label: 'Y participer sans trop se mobiliser', effects: e(0, 0, 0, 1), outcome: 'Une petite visibilité.' },
    { label: 'Passer son tour', effects: e(0, 1, 1, 0), outcome: 'Vous gardez votre concentration.' },
  ] },
  { id: 'sous-traitance', theme: 'Produit', title: 'Sous-traiter une partie du développement', text: 'Une agence propose de développer une fonctionnalité à bas prix pendant que votre équipe se concentre sur le cœur du produit.', choices: [
    { label: 'Confier la fonctionnalité à l’agence', effects: e(-4, 5, 2, 2), outcome: 'La fonctionnalité sort plus vite, sans épuiser l’équipe.', risk: { p: 0.3, effects: e(-3, -5, 0, 0), outcome: 'Le code livré est de mauvaise qualité et doit être refait.' } },
    { label: 'Tout développer en interne', effects: e(-1, 4, -4, 1), outcome: 'La qualité est maîtrisée, mais l’équipe est surchargée.' },
    { label: 'Abandonner cette fonctionnalité', effects: e(1, -3, 1, -2), outcome: 'Vous restez concentré, au prix d’une idée perdue.' },
  ] },
  { id: 'mentor', theme: 'Équipe', title: 'Un entrepreneur expérimenté propose de vous guider', text: 'Un ancien dirigeant accepte de vous conseiller, mais demande une petite part au capital.', choices: [
    { label: 'Accepter, avec une petite part', effects: e(-2, 3, 3, 3), outcome: 'Ses conseils et son réseau vous font gagner du temps.' },
    { label: 'Le consulter ponctuellement sans contrepartie', effects: e(0, 2, 2, 1), outcome: 'Quelques bons conseils au fil de l’eau.' },
    { label: 'Refuser, vous préférez apprendre seul', effects: e(0, -1, 0, 0), outcome: 'Vous gardez le contrôle total, mais vous apprenez par vos propres erreurs.' },
  ] },
  { id: 'donnees', theme: 'Produit', title: 'Vendre les données des utilisateurs ?', text: 'Une entreprise vous propose beaucoup d’argent pour accéder aux données de vos utilisateurs.', choices: [
    { label: 'Refuser fermement', effects: e(-3, 2, 3, 4), outcome: 'Votre éthique est connue et saluée : les utilisateurs vous font confiance.' },
    { label: 'Vendre des données anonymisées', effects: e(7, 0, -2, -2), outcome: 'Un revenu utile, mais certains y voient un abus.' },
    { label: 'Accepter sans condition', effects: e(12, -2, -4, -4), outcome: 'L’argent arrive vite.', risk: { p: 0.5, effects: e(2, -3, -6, -12), outcome: 'L’affaire éclate : les utilisateurs partent massivement.' } },
  ] },
];
