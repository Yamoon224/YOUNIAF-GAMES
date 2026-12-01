import type { Effects, Scenario } from '../sim/engine';

// Dilemmes de « Président : Mon pays, mes règles ». Pays fictif, sans référence à un État, un parti ou un dirigeant réel.
// Chaque choix a un coût et un bénéfice : aucune option ne doit être évidente.
const e = (eco = 0, social = 0, pop = 0, stab = 0): Effects =>
  Object.fromEntries(([['eco', eco], ['social', social], ['pop', pop], ['stab', stab]] as const).filter(([, v]) => v !== 0));

export const presidentScenarios: Scenario[] = [
  { id: 'budget', theme: 'Budget', title: 'Un budget très serré', text: 'Les recettes de l’État sont en baisse. Il faut arbitrer entre les dépenses utiles et l’équilibre des comptes.', choices: [
    { label: 'Investir dans la santé et l’éducation', effects: e(-9, 11, 4, 1), outcome: 'Les services publics s’améliorent, mais le déficit se creuse.' },
    { label: 'Soutenir les entreprises et l’emploi', effects: e(7, -3, 1, 0), outcome: 'L’activité repart, mais les services publics attendent.' },
    { label: 'Réduire les dépenses de l’État', effects: e(9, -8, -6, -1), outcome: 'Les comptes s’améliorent, mais les citoyens en subissent les conséquences.' },
  ] },
  { id: 'epidemie', theme: 'Santé', title: 'Une épidémie touche plusieurs régions', text: 'Une maladie contagieuse se propage. Les hôpitaux commencent à saturer.', choices: [
    { label: 'Imposer un confinement strict', effects: e(-10, 8, -6, 3), outcome: 'La propagation ralentit, mais l’économie tourne au ralenti et la patience s’use.' },
    { label: 'Lancer une campagne de vaccination et de sensibilisation', effects: e(-6, 9, 3, 1), outcome: 'La confiance s’installe et la maladie recule.', risk: { p: 0.3, effects: e(-4, -4, -4, 0), outcome: 'La campagne se heurte à la méfiance : peu de personnes se font vacciner.' } },
    { label: 'Minimiser pour ne pas paniquer la population', effects: e(2, -4, 3, 0), outcome: 'Le calme règne pour l’instant, sans mesure forte.', risk: { p: 0.5, effects: e(-8, -12, -8, -4), outcome: 'L’épidémie s’étend : hôpitaux débordés et colère générale.' } },
  ] },
  { id: 'greve-enseignants', theme: 'Éducation', title: 'Les enseignants se mettent en grève', text: 'Les enseignants réclament de meilleurs salaires et conditions de travail. Les écoles sont fermées.', choices: [
    { label: 'Satisfaire leurs revendications', effects: e(-9, 7, 3, 3), outcome: 'Les classes rouvrent, mais le budget de l’État est entamé.' },
    { label: 'Dialoguer et proposer un calendrier d’augmentations', effects: e(-4, 3, 1, 2), outcome: 'Un accord est trouvé, étalé dans le temps.', risk: { p: 0.3, effects: e(-2, -4, -4, -2), outcome: 'Les enseignants jugent le calendrier insuffisant : la grève reprend.' } },
    { label: 'Réquisitionner les enseignants et sanctionner', effects: e(3, -8, -6, -3), outcome: 'Les classes rouvrent, mais le climat est lourd.' },
  ] },
  { id: 'grand-projet', theme: 'Infrastructures', title: 'Un grand projet pour le pays', text: 'Votre gouvernement peut lancer un grand chantier : barrage, routes ou chemin de fer.', choices: [
    { label: 'Construire un grand barrage hydroélectrique', effects: e(-13, 4, 5, 2), outcome: 'Un symbole de modernité, mais très cher.', risk: { p: 0.3, effects: e(-8, -3, -5, -2), outcome: 'Les coûts dérapent et le chantier prend du retard.' } },
    { label: 'Relier les régions par des routes rurales', effects: e(-8, 4, 5, 2), outcome: 'Les marchés se rapprochent et les régions se sentent écoutées.' },
    { label: 'Reporter les grands travaux', effects: e(4, -3, -4, -1), outcome: 'Vous préservez les comptes, mais l’impatience monte.' },
  ] },
  { id: 'corruption', theme: 'Justice', title: 'Un ministre de votre camp est accusé', text: 'Un ministre de votre coalition est accusé de détournement de fonds publics.', choices: [
    { label: 'Le suspendre et laisser la justice agir', effects: e(0, 2, 7, -5), outcome: 'Votre fermeté est saluée, mais votre coalition se fissure.' },
    { label: 'Le protéger pour préserver la coalition', effects: e(0, -2, -9, 5), outcome: 'La coalition tient, mais l’opinion est choquée.', risk: { p: 0.4, effects: e(-4, -4, -14, -4), outcome: 'Les preuves sont publiées : votre silence est jugé complice.' } },
    { label: 'Procéder à un remaniement discret', effects: e(0, 0, -2, 1), outcome: 'Le ministre disparaît du gouvernement sans bruit.', risk: { p: 0.3, effects: e(0, -2, -8, -2), outcome: 'La presse révèle les vraies raisons du départ.' } },
  ] },
  { id: 'opposition', theme: 'Politique', title: 'L’opposition réclame une réforme électorale', text: 'Les partis d’opposition demandent un changement des règles du jeu électoral.', choices: [
    { label: 'Ouvrir un dialogue national', effects: e(-3, 2, 4, 4), outcome: 'Le climat politique s’apaise, au prix d’un pouvoir partagé.' },
    { label: 'Refuser tout changement', effects: e(0, 0, -4, -6), outcome: 'Vous gardez la main, mais la tension monte.' },
    { label: 'Proposer une réforme limitée', effects: e(-1, 0, 2, 2), outcome: 'Un compromis qui rassure à moitié.', risk: { p: 0.35, effects: e(0, 0, -6, -5), outcome: 'L’opposition rejette l’offre et appelle à manifester.' } },
  ] },
  { id: 'secheresse', theme: 'Agriculture', title: 'Une sécheresse menace les récoltes', text: 'Les pluies se font rares : les récoltes sont menacées dans plusieurs régions agricoles.', choices: [
    { label: 'Lancer un plan d’aide d’urgence et de semences', effects: e(-10, 8, 5, 2), outcome: 'Les paysans tiennent bon, mais le plan coûte cher.' },
    { label: 'Importer des céréales', effects: e(-7, 4, 1, 1), outcome: 'Les prix restent sous contrôle, mais les agriculteurs ne sont pas soutenus.' },
    { label: 'Laisser le marché s’ajuster', effects: e(4, -9, -7, -4), outcome: 'Vous économisez, mais la faim menace.' },
  ] },
  { id: 'mines', theme: 'Ressources', title: 'Un grand contrat minier', text: 'Une entreprise étrangère propose d’exploiter un gisement important, avec des revenus rapides à la clé.', choices: [
    { label: 'Signer rapidement', effects: e(14, -3, 2, -3), outcome: 'Les revenus arrivent, mais les conditions sont peu favorables.', risk: { p: 0.35, effects: e(4, -8, -6, -4), outcome: 'Le contrat est jugé désavantageux : la population proteste.' } },
    { label: 'Renégocier : transformation locale et emplois', effects: e(6, 4, 3, -1), outcome: 'Un accord plus équilibré, plus long à obtenir.', risk: { p: 0.4, effects: e(-3, 0, -2, -3), outcome: 'L’investisseur se retire et va voir ailleurs.' } },
    { label: 'Refuser pour l’instant', effects: e(-3, 0, 2, 1), outcome: 'Vous gardez la main sur vos ressources, au prix d’un manque à gagner.' },
  ] },
  { id: 'dette', theme: 'Budget', title: 'Une dette pesante', text: 'Un bailleur de fonds propose un prêt, mais assorti de conditions strictes.', choices: [
    { label: 'Accepter le plan d’ajustement', effects: e(10, -8, -7, 2), outcome: 'La confiance des marchés revient, mais la population en paie le prix.' },
    { label: 'Chercher des financements alternatifs', effects: e(5, 0, 2, 0), outcome: 'Vous mobilisez épargne nationale et diaspora : l’opération réussit.', risk: { p: 0.4, effects: e(-3, 0, -3, -1), outcome: 'La levée de fonds échoue et la facture grimpe.' } },
    { label: 'Renégocier le calendrier de la dette', effects: e(3, 1, 3, -3), outcome: 'Un répit bienvenu, mais les créanciers sont crispés.', risk: { p: 0.3, effects: e(-4, -1, -3, -2), outcome: 'Les négociations échouent et la note du pays se dégrade.' } },
  ] },
  { id: 'jeunesse', theme: 'Emploi', title: 'Un chômage des jeunes qui inquiète', text: 'Des milliers de jeunes diplômés ne trouvent pas d’emploi. La frustration grandit.', choices: [
    { label: 'Lancer un grand programme de formation et d’apprentissage', effects: e(-8, 8, 5, 2), outcome: 'Les jeunes retrouvent espoir, mais le coût est élevé.' },
    { label: 'Soutenir l’entrepreneuriat des jeunes', effects: e(-5, 4, 4, 1), outcome: 'De petites entreprises naissent un peu partout.', risk: { p: 0.3, effects: e(-4, 0, -2, 0), outcome: 'Beaucoup de projets échouent faute d’accompagnement.' } },
    { label: 'Recruter massivement dans l’administration', effects: e(-11, 2, 8, 2), outcome: 'La jeunesse applaudit, mais la masse salariale explose.' },
  ] },
  { id: 'electricite', theme: 'Énergie', title: 'Des coupures d’électricité à répétition', text: 'Les délestages paralysent les commerces et les foyers.', choices: [
    { label: 'Construire des centrales solaires', effects: e(-10, 3, 3, 1), outcome: 'Une énergie propre qui rassure les investisseurs, mais coûteuse à lancer.' },
    { label: 'Installer vite des centrales thermiques', effects: e(-5, -4, 3, 0), outcome: 'Le courant revient vite, mais la facture et la pollution augmentent.' },
    { label: 'Rationner l’électricité', effects: e(3, -4, -6, -2), outcome: 'Vous économisez, mais le mécontentement grandit.' },
  ] },
  { id: 'frontiere', theme: 'Sécurité', title: 'Des tensions à la frontière', text: 'Un différend avec un pays voisin dégénère en incidents armés à la frontière.', choices: [
    { label: 'Déployer l’armée', effects: e(-8, -1, 2, 4), outcome: 'La frontière est sécurisée, mais l’effort militaire pèse sur les comptes.' },
    { label: 'Négocier avec l’appui d’une organisation régionale', effects: e(-2, 0, 3, 5), outcome: 'Une médiation réussie apaise la situation.', risk: { p: 0.3, effects: e(0, 0, -3, -4), outcome: 'Les discussions échouent et les incidents reprennent.' } },
    { label: 'Ne rien faire', effects: e(2, 0, -3, -6), outcome: 'Vous évitez la dépense, mais la tension s’aggrave.' },
  ] },
  { id: 'presse', theme: 'Libertés', title: 'Un journal critique votre gouvernement', text: 'Un journal publie une série d’enquêtes très critiques sur votre action.', choices: [
    { label: 'Respecter la liberté de la presse', effects: e(0, 1, -2, 2), outcome: 'La critique continue, mais les institutions en sortent renforcées.' },
    { label: 'Faire suspendre le journal', effects: e(0, -2, -8, 3), outcome: 'Le silence revient, mais la défiance aussi.', risk: { p: 0.4, effects: e(0, -4, -14, -4), outcome: 'La mesure choque : manifestations et indignation internationale.' } },
    { label: 'Répondre par une communication transparente', effects: e(-2, 0, 4, 1), outcome: 'Vous répondez point par point : une partie du public est convaincue.' },
  ] },
  { id: 'decentralisation', theme: 'Institutions', title: 'Les régions veulent plus d’autonomie', text: 'Plusieurs régions réclament davantage de pouvoirs et de budget.', choices: [
    { label: 'Décentraliser largement', effects: e(-5, 4, 5, 3), outcome: 'Les régions se sentent écoutées et les services se rapprochent des habitants.', risk: { p: 0.3, effects: e(-3, 0, -2, -5), outcome: 'Les écarts entre régions se creusent, des tensions apparaissent.' } },
    { label: 'Accorder une autonomie limitée', effects: e(-1, 2, 1, 1), outcome: 'Une réforme prudente qui satisfait à moitié.' },
    { label: 'Refuser', effects: e(1, 0, -4, -5), outcome: 'L’État reste centralisé, au prix d’une frustration régionale.' },
  ] },
  { id: 'refugies', theme: 'Humanitaire', title: 'Des réfugiés arrivent d’un pays voisin', text: 'Des milliers de personnes fuient une crise dans un pays voisin et se pressent à votre frontière.', choices: [
    { label: 'Les accueillir et organiser des camps', effects: e(-8, 5, -4, 2), outcome: 'Votre pays fait preuve de solidarité, mais l’effort est lourd.' },
    { label: 'Fermer la frontière', effects: e(2, -3, 3, -5), outcome: 'Une partie de l’opinion approuve, mais la situation humanitaire se tend.' },
    { label: 'Accueillir avec l’aide internationale', effects: e(-3, 4, -1, 3), outcome: 'L’aide arrive : l’accueil est possible sans épuiser vos finances.', risk: { p: 0.35, effects: e(-5, -2, -5, -2), outcome: 'L’aide promise tarde et le coût retombe sur votre budget.' } },
  ] },
  { id: 'carburant', theme: 'Prix', title: 'Le prix du carburant explose', text: 'Le cours mondial du pétrole grimpe et les prix à la pompe suivent.', choices: [
    { label: 'Subventionner le carburant', effects: e(-10, 2, 7, 3), outcome: 'Les prix restent stables, mais la subvention vide les caisses.' },
    { label: 'Laisser les prix monter', effects: e(7, -4, -9, -3), outcome: 'Les comptes respirent, mais la colère monte dans la rue.' },
    { label: 'Aider uniquement les plus modestes', effects: e(-4, 5, 1, 1), outcome: 'Une aide ciblée, plus juste, mais plus complexe à gérer.' },
  ] },
  { id: 'foret', theme: 'Environnement', title: 'La forêt recule', text: 'L’exploitation forestière progresse vite et la déforestation inquiète les scientifiques.', choices: [
    { label: 'Interdire l’exploitation forestière', effects: e(-6, 7, -3, 0), outcome: 'La forêt est protégée, mais des emplois disparaissent.' },
    { label: 'Fixer des quotas et lancer un reboisement', effects: e(-2, 4, 0, 0), outcome: 'Un compromis réaliste entre protection et activité.', risk: { p: 0.3, effects: e(-1, -3, -3, -1), outcome: 'Les quotas sont mal contrôlés : la coupe illégale continue.' } },
    { label: 'Laisser faire pour préserver l’emploi', effects: e(8, -6, 2, -1), outcome: 'L’activité tourne à plein, mais la nature en pâtit.' },
  ] },
  { id: 'competition', theme: 'Prestige', title: 'Accueillir une grande compétition sportive', text: 'Votre pays peut se porter candidat à l’organisation d’un grand tournoi continental.', choices: [
    { label: 'Se porter candidat seul', effects: e(-12, 2, 9, 3), outcome: 'Enthousiasme national et vitrine pour le pays, mais l’addition est salée.', risk: { p: 0.3, effects: e(-9, -1, -4, 0), outcome: 'Des chantiers prennent du retard et l’image du projet s’abîme.' } },
    { label: 'Candidater avec un pays voisin', effects: e(-6, 1, 5, 4), outcome: 'Les coûts sont partagés et les relations avec le voisin s’améliorent.' },
    { label: 'Renoncer', effects: e(3, 0, -3, 0), outcome: 'Vous préservez le budget, au prix d’une déception.' },
  ] },
  { id: 'langues', theme: 'Culture', title: 'Les langues nationales à l’école', text: 'Des enseignants et des associations demandent d’introduire les langues nationales dans les écoles.', choices: [
    { label: 'Généraliser leur enseignement', effects: e(-6, 7, 5, 1), outcome: 'Les enfants apprennent mieux et la fierté culturelle grandit.', risk: { p: 0.3, effects: e(-5, -1, -2, -1), outcome: 'Le manque de manuels et de formateurs freine la réforme.' } },
    { label: 'Expérimenter dans quelques écoles', effects: e(-2, 3, 2, 0), outcome: 'Une approche prudente qui donne de premiers résultats.' },
    { label: 'Conserver le système actuel', effects: e(1, -2, -1, 0), outcome: 'Pas de changement, pas de remous.' },
  ] },
  { id: 'eau', theme: 'Infrastructures', title: 'L’eau potable manque dans les campagnes', text: 'De nombreux villages n’ont toujours pas accès à l’eau potable.', choices: [
    { label: 'Lancer un plan national d’accès à l’eau', effects: e(-11, 10, 6, 2), outcome: 'Un progrès durable pour la santé, mais très coûteux.' },
    { label: 'Passer un partenariat avec une entreprise privée', effects: e(-3, 4, -1, 0), outcome: 'Les travaux avancent à moindre frais pour l’État.', risk: { p: 0.35, effects: e(-1, -5, -5, -2), outcome: 'Les tarifs sont jugés trop élevés : la colère monte.' } },
    { label: 'Reporter le projet', effects: e(4, -6, -4, -2), outcome: 'Vous économisez, mais les besoins restent.' },
  ] },
  { id: 'bidonvilles', theme: 'Urbanisme', title: 'Les quartiers précaires s’étendent', text: 'Les quartiers informels de la capitale grandissent sans eau, ni routes, ni écoles.', choices: [
    { label: 'Déguerpir et reloger les habitants', effects: e(-7, 2, -6, -3), outcome: 'Les quartiers sont assainis, mais les familles déplacées sont furieuses.' },
    { label: 'Rénover sur place', effects: e(-9, 7, 5, 2), outcome: 'Les habitants restent chez eux et leurs conditions s’améliorent.', risk: { p: 0.25, effects: e(-6, 0, -2, -1), outcome: 'Les travaux s’enlisent et le budget dérape.' } },
    { label: 'Ne rien changer', effects: e(3, -6, -3, -3), outcome: 'Pas de dépense, mais la situation se dégrade.' },
  ] },
  { id: 'numerique', theme: 'Innovation', title: 'Un pôle numérique pour les startups', text: 'Des entrepreneurs proposent de créer un grand pôle numérique pour attirer startups et investisseurs.', choices: [
    { label: 'Soutenir fortement le projet', effects: e(3, 4, 4, 0), outcome: 'Un écosystème dynamique se met en place, avec des emplois qualifiés.', risk: { p: 0.45, effects: e(-9, -2, -4, 0), outcome: 'Le projet coûte cher et peine à attirer des entreprises.' } },
    { label: 'Simplifier les démarches pour les startups', effects: e(1, 1, 2, 0), outcome: 'Une mesure peu coûteuse qui libère de l’énergie.' },
    { label: 'Ne rien faire', effects: e(0, 0, -1, 0), outcome: 'Les talents partent chercher ailleurs.' },
  ] },
  { id: 'fonctionnaires', theme: 'Budget', title: 'Les fonctionnaires demandent une revalorisation', text: 'Les agents de l’État demandent une revalorisation salariale, sinon ils menacent de cesser le travail.', choices: [
    { label: 'Accepter la revalorisation', effects: e(-9, 4, 7, 3), outcome: 'La paix sociale est préservée, mais la facture est lourde.' },
    { label: 'Reporter d’un an', effects: e(3, -3, -6, -2), outcome: 'Vous gagnez du temps, mais la patience s’use.' },
    { label: 'Verser une prime exceptionnelle', effects: e(-4, 1, 3, 1), outcome: 'Un geste qui calme les esprits sans engager l’avenir.' },
  ] },
  { id: 'diaspora', theme: 'Économie', title: 'La diaspora veut investir au pays', text: 'Des citoyens vivant à l’étranger proposent d’investir dans des projets locaux.', choices: [
    { label: 'Créer un fonds avec garanties de l’État', effects: e(9, 1, 3, 0), outcome: 'Un afflux de capitaux et de compétences relance l’économie.', risk: { p: 0.35, effects: e(-5, 0, -3, -1), outcome: 'Certains projets échouent et l’État doit honorer ses garanties.' } },
    { label: 'Mettre en place un guichet unique', effects: e(4, 2, 3, 1), outcome: 'Les démarches sont plus simples et les investissements arrivent peu à peu.' },
    { label: 'Ne rien changer', effects: e(0, 0, -2, 0), outcome: 'L’occasion est laissée de côté.' },
  ] },
];
