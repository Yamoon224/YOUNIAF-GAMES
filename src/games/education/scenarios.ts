import type { Effects, Scenario } from '../sim/engine';

// Dilemmes de « Ministre de l'Éducation ». Pays fictif, sans référence à un État, un syndicat ou une personne réels.
// Chaque choix a un coût et un bénéfice : aucune option ne doit être évidente.
const e = (budget = 0, qualite = 0, enseignants = 0, acces = 0): Effects =>
  Object.fromEntries(([['budget', budget], ['qualite', qualite], ['enseignants', enseignants], ['acces', acces]] as const).filter(([, v]) => v !== 0));

export const educationScenarios: Scenario[] = [
  { id: 'salaires', theme: 'Enseignants', title: 'Les enseignants réclament une revalorisation', text: 'Les syndicats d’enseignants demandent une hausse des salaires, faute de quoi ils menacent de faire grève à la rentrée.', choices: [
    { label: 'Accorder une hausse générale', effects: e(-12, 3, 12, 1), outcome: 'La rentrée se passe dans le calme, mais la facture est lourde.' },
    { label: 'Proposer des primes pour les zones difficiles', effects: e(-5, 2, 5, 4), outcome: 'Un compromis qui encourage les enseignants à rejoindre les écoles isolées.', risk: { p: 0.3, effects: e(-3, 0, -4, 0), outcome: 'Les syndicats jugent l’effort insuffisant et durcissent le ton.' } },
    { label: 'Refuser au nom du budget', effects: e(5, -2, -11, -2), outcome: 'Vous économisez, mais le climat se dégrade.', risk: { p: 0.35, effects: e(-3, -7, -8, -6), outcome: 'Une grève éclate et paralyse les écoles pendant plusieurs semaines.' } },
  ] },
  { id: 'manuels', theme: 'Matériel', title: 'Il manque des manuels scolaires', text: 'Dans de nombreuses classes, un livre est partagé entre cinq élèves.', choices: [
    { label: 'Acheter un manuel pour chaque élève', effects: e(-11, 11, 3, 2), outcome: 'Les élèves apprennent mieux, mais le budget en pâtit.' },
    { label: 'Éditer des manuels dans les langues du pays', effects: e(-7, 8, 4, 4), outcome: 'Les enfants comprennent mieux leurs leçons, et l’opération s’étale sur plusieurs années.', risk: { p: 0.3, effects: e(-4, 1, 0, 0), outcome: 'L’impression prend du retard et les livres arrivent trop tard.' } },
    { label: 'Faire des photocopies en attendant', effects: e(-2, 2, -2, 0), outcome: 'Une solution de fortune, peu durable.' },
  ] },
  { id: 'classes', theme: 'Infrastructures', title: 'Les classes débordent', text: 'Dans certaines villes, il y a jusqu’à cent élèves par classe. Les enfants s’assoient par terre.', choices: [
    { label: 'Construire de nouvelles salles de classe', effects: e(-13, 6, 3, 10), outcome: 'Les effectifs diminuent et davantage d’enfants sont accueillis.' },
    { label: 'Organiser deux rotations (matin et après-midi)', effects: e(-3, -2, -5, 7), outcome: 'Plus d’enfants sont scolarisés, mais les enseignants sont épuisés.' },
    { label: 'Ne rien changer cette année', effects: e(2, -4, -3, -4), outcome: 'Vous économisez, mais la situation se dégrade.' },
  ] },
  { id: 'cantine', theme: 'Élèves', title: 'Des enfants viennent à l’école le ventre vide', text: 'Les enseignants constatent que beaucoup d’élèves s’endorment en classe, faute d’avoir mangé.', choices: [
    { label: 'Généraliser les cantines scolaires', effects: e(-11, 7, 3, 9), outcome: 'La fréquentation augmente et les élèves sont plus attentifs.' },
    { label: 'Cibler les écoles des quartiers les plus pauvres', effects: e(-5, 4, 2, 5), outcome: 'Une aide ciblée, plus abordable.' },
    { label: 'Laisser les parents s’organiser', effects: e(1, -3, 0, -4), outcome: 'Aucun coût, mais le problème persiste.' },
  ] },
  { id: 'filles', theme: 'Accès', title: 'Trop de filles quittent l’école', text: 'À la fin du primaire, beaucoup de filles abandonnent leurs études, faute d’argent, de toilettes ou à cause de mariages précoces.', choices: [
    { label: 'Lancer des bourses et des toilettes séparées', effects: e(-8, 3, 2, 10), outcome: 'Le taux de scolarisation des filles progresse nettement.' },
    { label: 'Mener une campagne de sensibilisation avec les familles', effects: e(-3, 1, 2, 5), outcome: 'Un début de changement des mentalités.', risk: { p: 0.3, effects: e(-2, 0, -1, 0), outcome: 'La campagne n’a pas d’effet visible cette année.' } },
    { label: 'Attendre des données plus précises', effects: e(1, 0, 0, -4), outcome: 'Vous gagnez du temps, mais le décrochage continue.' },
  ] },
  { id: 'langues', theme: 'Programmes', title: 'Enseigner dans les langues nationales ?', text: 'Des linguistes affirment que les enfants apprennent mieux à lire dans leur langue maternelle avant de passer au français.', choices: [
    { label: 'Généraliser l’enseignement bilingue', effects: e(-8, 9, 3, 5), outcome: 'Les enfants lisent plus tôt et plus facilement.', risk: { p: 0.3, effects: e(-4, -1, -4, 0), outcome: 'Le manque de formateurs et de manuels freine la réforme.' } },
    { label: 'Expérimenter dans quelques écoles pilotes', effects: e(-3, 4, 1, 2), outcome: 'Une approche prudente qui donne de premiers résultats.' },
    { label: 'Conserver le système actuel', effects: e(1, -2, 0, 0), outcome: 'Pas de remous, mais pas de progrès.' },
  ] },
  { id: 'numerique', theme: 'Innovation', title: 'Des tablettes pour les élèves ?', text: 'Une entreprise propose de fournir des tablettes éducatives à des milliers d’écoles.', choices: [
    { label: 'Équiper toutes les écoles', effects: e(-13, 5, 2, 3), outcome: 'Un grand pas vers le numérique, mais l’électricité et la formation manquent.', risk: { p: 0.45, effects: e(-8, -2, -3, 0), outcome: 'Faute d’électricité et de formation, beaucoup de tablettes dorment dans les armoires.' } },
    { label: 'Équiper d’abord les écoles formées et connectées', effects: e(-6, 5, 3, 1), outcome: 'Une introduction progressive qui fonctionne.' },
    { label: 'Refuser, il y a d’autres priorités', effects: e(2, -1, 0, 0), outcome: 'Vous gardez de l’argent pour les besoins de base.' },
  ] },
  { id: 'examens', theme: 'Examens', title: 'Fraude massive aux examens', text: 'Des sujets d’examen circulent sur les réseaux sociaux avant l’épreuve. L’opinion est scandalisée.', choices: [
    { label: 'Annuler l’épreuve et la refaire', effects: e(-8, 5, -3, -2), outcome: 'L’intégrité de l’examen est préservée, au prix d’une grande déception.' },
    { label: 'Renforcer la sécurité et sanctionner les responsables', effects: e(-4, 4, 1, 0), outcome: 'La fraude recule, mais les sanctions sont discutées.' },
    { label: 'Ne rien changer, l’examen a eu lieu', effects: e(0, -7, 0, 0), outcome: 'La confiance dans les diplômes s’effrite.', risk: { p: 0.5, effects: e(0, -12, -4, -3), outcome: 'L’affaire éclate dans la presse : les diplômes du pays sont discrédités.' } },
  ] },
  { id: 'formation', theme: 'Enseignants', title: 'Former les enseignants', text: 'Beaucoup d’enseignants sont recrutés sans formation pédagogique. Les résultats des élèves s’en ressentent.', choices: [
    { label: 'Lancer un grand plan de formation continue', effects: e(-9, 10, 5, 2), outcome: 'Les enseignants gagnent en confiance et les élèves progressent.' },
    { label: 'Former à distance avec des vidéos et des échanges', effects: e(-3, 5, 2, 2), outcome: 'Une formation souple et peu coûteuse.', risk: { p: 0.3, effects: e(-1, 0, -3, 0), outcome: 'Faute de réseau, beaucoup d’enseignants ne peuvent pas suivre.' } },
    { label: 'Compter sur l’expérience du terrain', effects: e(2, -3, -2, 0), outcome: 'Aucun coût, mais aucune amélioration.' },
  ] },
  { id: 'prive', theme: 'Écoles privées', title: 'Les écoles privées se multiplient', text: 'Des écoles privées ouvrent partout, certaines de très bonne qualité, d’autres très médiocres.', choices: [
    { label: 'Encadrer et contrôler strictement les écoles privées', effects: e(-4, 6, -1, 1), outcome: 'La qualité progresse, mais certains propriétaires protestent.' },
    { label: 'Les laisser faire : elles absorbent des élèves', effects: e(3, -4, -2, 5), outcome: 'Plus d’enfants sont accueillis, mais la qualité est inégale.' },
    { label: 'Conclure des partenariats avec les meilleures écoles', effects: e(-3, 4, 0, 5), outcome: 'Des places supplémentaires pour des élèves défavorisés.', risk: { p: 0.3, effects: e(-2, 0, -3, 0), outcome: 'Les enseignants du public se sentent délaissés.' } },
  ] },
  { id: 'handicap', theme: 'Accès', title: 'Les enfants en situation de handicap', text: 'Peu d’écoles peuvent accueillir les enfants handicapés. Les familles réclament leur droit à l’éducation.', choices: [
    { label: 'Lancer un programme d’écoles inclusives', effects: e(-9, 4, 3, 9), outcome: 'Des enfants longtemps exclus rejoignent les classes.' },
    { label: 'Adapter quelques écoles pilotes', effects: e(-3, 2, 1, 4), outcome: 'Un premier pas utile.' },
    { label: 'Laisser les associations s’en occuper', effects: e(1, 0, 0, -4), outcome: 'Aucun coût pour le ministère, mais les familles se sentent abandonnées.' },
  ] },
  { id: 'violence', theme: 'Élèves', title: 'Du harcèlement à l’école', text: 'Plusieurs parents signalent des brimades graves entre élèves dans certains établissements.', choices: [
    { label: 'Former les équipes et créer des cellules d’écoute', effects: e(-6, 6, 3, 3), outcome: 'Les élèves se sentent mieux protégés.' },
    { label: 'Renforcer les sanctions disciplinaires', effects: e(-1, 2, 1, -3), outcome: 'La mesure rassure, mais certains jeunes quittent l’école.' },
    { label: 'Laisser les établissements se débrouiller', effects: e(1, -4, -2, -3), outcome: 'Les cas s’accumulent et la colère des parents monte.' },
  ] },
  { id: 'routes', theme: 'Accès', title: 'Des enfants marchent trois heures pour aller à l’école', text: 'Dans les zones reculées, l’école la plus proche est à des kilomètres. Beaucoup d’enfants abandonnent.', choices: [
    { label: 'Construire des écoles de proximité', effects: e(-11, 2, 3, 10), outcome: 'Les enfants peuvent enfin apprendre près de chez eux.' },
    { label: 'Organiser un transport scolaire', effects: e(-8, 1, 1, 7), outcome: 'Plus d’élèves arrivent à l’heure, mais le coût est récurrent.' },
    { label: 'Faire des classes mobiles avec des enseignants itinérants', effects: e(-4, 1, -3, 5), outcome: 'Une solution souple mais éprouvante pour les enseignants.' },
  ] },
  { id: 'calendrier', theme: 'Programmes', title: 'Les pluies perturbent le calendrier scolaire', text: 'Chaque année, les fortes pluies empêchent les enfants d’aller à l’école plusieurs semaines.', choices: [
    { label: 'Adapter le calendrier aux saisons', effects: e(-2, 4, 0, 5), outcome: 'Moins de journées perdues, mais l’organisation se complique.' },
    { label: 'Fournir des devoirs à domicile en cas de fermeture', effects: e(-3, 3, -1, 2), outcome: 'Les élèves continuent d’apprendre un peu.' },
    { label: 'Ne rien changer', effects: e(0, -4, 0, -3), outcome: 'Les élèves perdent des semaines de cours.' },
  ] },
  { id: 'alpha', theme: 'Adultes', title: 'Alphabétiser les adultes', text: 'Des associations proposent des cours du soir pour les adultes qui ne savent ni lire ni écrire.', choices: [
    { label: 'Financer un grand programme de cours du soir', effects: e(-8, 4, 3, 7), outcome: 'Beaucoup d’adultes apprennent à lire et encouragent leurs enfants à étudier.' },
    { label: 'Soutenir les associations avec un petit budget', effects: e(-3, 2, 1, 3), outcome: 'Une aide modeste mais utile.' },
    { label: 'Se concentrer uniquement sur les enfants', effects: e(1, 0, 0, -1), outcome: 'Vous économisez et gardez le cap.' },
  ] },
  { id: 'universite', theme: 'Enseignement supérieur', title: 'Les universités sont saturées', text: 'Des milliers de nouveaux bacheliers arrivent à l’université, qui manque de places et de moyens.', choices: [
    { label: 'Construire de nouveaux campus', effects: e(-13, 5, 3, 6), outcome: 'Davantage d’étudiants sont accueillis dans de meilleures conditions.' },
    { label: 'Développer des filières professionnelles courtes', effects: e(-6, 4, 2, 5), outcome: 'Des jeunes trouvent un métier plus vite.' },
    { label: 'Limiter les inscriptions', effects: e(2, 3, -2, -6), outcome: 'La qualité reste correcte, mais beaucoup de jeunes restent sur le côté.' },
  ] },
  { id: 'ong', theme: 'Partenaires', title: 'Un partenaire propose de financer un programme', text: 'Une fondation étrangère offre de financer un programme, à condition que le ministère adopte ses méthodes.', choices: [
    { label: 'Accepter les conditions', effects: e(10, 2, -3, 3), outcome: 'L’argent arrive, mais les enseignants jugent la méthode imposée.' },
    { label: 'Négocier pour adapter la méthode', effects: e(5, 4, 1, 3), outcome: 'Un programme mieux adapté, plus long à obtenir.', risk: { p: 0.35, effects: e(-2, 0, -2, -1), outcome: 'La fondation se retire.' } },
    { label: 'Refuser pour garder la main', effects: e(-1, 1, 1, -1), outcome: 'Vous restez indépendant, sans nouveaux moyens.' },
  ] },
  { id: 'entreprises', theme: 'Partenaires', title: 'Des entreprises veulent recruter à la sortie de l’école', text: 'Des entreprises proposent des stages et des formations en alternance pour les lycéens.', choices: [
    { label: 'Créer des filières en alternance avec les entreprises', effects: e(-6, 6, 2, 6), outcome: 'Des jeunes trouvent un métier et restent motivés.' },
    { label: 'Organiser quelques stages d’observation', effects: e(-2, 3, 1, 2), outcome: 'Un premier contact utile avec le monde du travail.' },
    { label: 'Refuser pour que l’école reste « pure »', effects: e(1, -2, 0, -2), outcome: 'Vous gardez la main, mais les jeunes se sentent peu préparés.' },
  ] },
  { id: 'orientation', theme: 'Élèves', title: 'Orienter les élèves après le collège', text: 'Beaucoup d’élèves sont orientés au hasard, sans connaître les métiers ni les filières disponibles.', choices: [
    { label: 'Créer un service d’orientation dans chaque établissement', effects: e(-7, 6, 2, 4), outcome: 'Les élèves font des choix plus éclairés.' },
    { label: 'Organiser un salon annuel des métiers', effects: e(-2, 3, 1, 2), outcome: 'Un bon coup de projecteur, peu coûteux.' },
    { label: 'Laisser les familles décider', effects: e(1, -3, 0, -2), outcome: 'Aucun coût, mais beaucoup d’erreurs d’orientation.' },
  ] },
  { id: 'corruption', theme: 'Éthique', title: 'Des postes vendus au plus offrant', text: 'Des rumeurs affirment que certains directeurs vendent des places d’élèves et des postes d’enseignants.', choices: [
    { label: 'Ouvrir une enquête et sanctionner les coupables', effects: e(-4, 5, -2, 3), outcome: 'La confiance revient, au prix de tensions avec une partie du personnel.' },
    { label: 'Mettre en place un recrutement par concours transparent', effects: e(-6, 5, 3, 2), outcome: 'Le recrutement devient plus juste et les enseignants s’y retrouvent.' },
    { label: 'Étouffer l’affaire pour éviter le scandale', effects: e(0, -4, -3, -2), outcome: 'Le calme règne en apparence.', risk: { p: 0.45, effects: e(-3, -9, -6, -4), outcome: 'La presse révèle tout : vous êtes accusé d’avoir protégé les fautifs.' } },
  ] },
  { id: 'budget', theme: 'Budget', title: 'Le ministère des Finances réduit votre budget', text: 'Le ministre des Finances annonce une baisse de 10 % de votre enveloppe pour l’an prochain.', choices: [
    { label: 'Protester et demander un arbitrage du Premier ministre', effects: e(5, 0, 1, 0), outcome: 'Vous obtenez un demi-succès.', risk: { p: 0.4, effects: e(-3, 0, -2, 0), outcome: 'Vous perdez du temps et des appuis.' } },
    { label: 'Réduire les dépenses de fonctionnement', effects: e(6, -4, -3, -1), outcome: 'Vous absorbez la baisse, au détriment du quotidien des écoles.' },
    { label: 'Chercher des financements auprès de partenaires', effects: e(7, 1, 0, 1), outcome: 'Vous compensez en partie la baisse.', risk: { p: 0.35, effects: e(1, 0, 0, 0), outcome: 'Les promesses tardent à se concrétiser.' } },
  ] },
  { id: 'bibliotheque', theme: 'Matériel', title: 'Des bibliothèques dans les écoles', text: 'Des associations proposent d’installer des bibliothèques dans les écoles, si le ministère fournit les locaux.', choices: [
    { label: 'Équiper toutes les écoles d’un coin lecture', effects: e(-7, 7, 3, 4), outcome: 'Les enfants prennent goût à la lecture.' },
    { label: 'Commencer par une centaine d’écoles', effects: e(-3, 4, 1, 2), outcome: 'Un lancement raisonnable.' },
    { label: 'Dire que ce n’est pas la priorité', effects: e(1, -2, 0, -1), outcome: 'Les associations se découragent.' },
  ] },
  { id: 'uniformes', theme: 'Accès', title: 'Les frais de scolarité excluent des enfants', text: 'Uniformes, fournitures, cotisations : beaucoup de familles pauvres n’ont plus les moyens d’envoyer leurs enfants à l’école.', choices: [
    { label: 'Rendre la scolarité réellement gratuite', effects: e(-12, 1, 1, 12), outcome: 'De nombreux enfants reviennent à l’école, mais le budget est durement touché.' },
    { label: 'Fournir des kits scolaires aux familles pauvres', effects: e(-6, 2, 1, 7), outcome: 'Une aide ciblée qui rend l’école accessible.' },
    { label: 'Laisser chaque école décider', effects: e(1, -1, 0, -5), outcome: 'Les inégalités entre écoles se creusent.' },
  ] },
];
