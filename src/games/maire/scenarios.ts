import type { Effects, Scenario } from '../sim/engine';

// Dilemmes de « Maire de mon village ». Village fictif, sans référence à un lieu, un parti ou une personne réels.
// Chaque choix a un coût et un bénéfice : aucune option ne doit être évidente.
const e = (budget = 0, bienetre = 0, confiance = 0, harmonie = 0): Effects =>
  Object.fromEntries(([['budget', budget], ['bienetre', bienetre], ['confiance', confiance], ['harmonie', harmonie]] as const).filter(([, v]) => v !== 0));

export const maireScenarios: Scenario[] = [
  { id: 'forage', theme: 'Eau', title: 'Le puits du village est à sec', text: 'La saison sèche est dure : le puits principal ne donne presque plus d’eau et les femmes marchent des kilomètres pour s’approvisionner.', choices: [
    { label: 'Creuser un forage moderne', effects: e(-12, 10, 6, 2), outcome: 'L’eau coule enfin au cœur du village : un soulagement pour toutes les familles.', risk: { p: 0.25, effects: e(-8, 2, -3, 0), outcome: 'Le forage tombe sur une nappe trop faible : une grosse dépense pour peu d’eau.' } },
    { label: 'Réparer l’ancien puits', effects: e(-4, 4, 2, 1), outcome: 'Une solution modeste qui tient quelques saisons.' },
    { label: 'Organiser des convois de citernes', effects: e(-7, 3, 1, 0), outcome: 'Le village est alimenté, mais la facture se répète à chaque saison.' },
  ] },
  { id: 'ecole', theme: 'Éducation', title: 'La classe est trop petite', text: 'Les enfants s’entassent à soixante par classe sous un toit qui fuit. Les parents s’impatientent.', choices: [
    { label: 'Construire deux nouvelles salles', effects: e(-12, 8, 6, 2), outcome: 'Des classes lumineuses et un toit solide : les parents sont fiers.' },
    { label: 'Réparer le toit et ajouter des bancs', effects: e(-4, 3, 2, 0), outcome: 'Un soulagement immédiat, mais la classe reste pleine.' },
    { label: 'Demander aux parents de participer aux travaux', effects: e(-3, 5, -1, 4), outcome: 'Chacun met la main à la pâte : l’école se fait et le village se rapproche.', risk: { p: 0.35, effects: e(-2, 1, -4, -3), outcome: 'Certains refusent de participer : les reproches fusent.' } },
  ] },
  { id: 'dispensaire', theme: 'Santé', title: 'Le dispensaire manque de tout', text: 'L’infirmier réclame des médicaments, un frigo pour les vaccins et un lit de plus. Une fièvre circule chez les enfants.', choices: [
    { label: 'Équiper le dispensaire', effects: e(-11, 11, 5, 1), outcome: 'La santé s’améliore nettement, mais le budget s’en ressent.' },
    { label: 'Organiser une journée de consultations avec une équipe mobile', effects: e(-5, 6, 3, 1), outcome: 'Beaucoup d’enfants sont soignés, sans solution durable.' },
    { label: 'Attendre l’aide du district', effects: e(2, -6, -5, 0), outcome: 'Vous économisez, mais la fièvre s’étend et on vous le reproche.', risk: { p: 0.4, effects: e(0, -11, -8, -2), outcome: 'Une épidémie éclate dans l’école : la colère gronde.' } },
  ] },
  { id: 'route', theme: 'Infrastructures', title: 'La route est coupée à chaque pluie', text: 'Dès la saison des pluies, la piste est impraticable : les commerçants et l’ambulance ne passent plus.', choices: [
    { label: 'Faire empierrer toute la piste', effects: e(-13, 7, 4, 3), outcome: 'Une route solide qui désenclave le village : le marché reprend vie.' },
    { label: 'Réparer seulement les passages les plus abîmés', effects: e(-5, 3, 1, 0), outcome: 'La route tient un peu, jusqu’à la prochaine grosse pluie.' },
    { label: 'Mobiliser les jeunes pour entretenir la piste', effects: e(-2, 3, 2, 4), outcome: 'La route est entretenue et les jeunes sont valorisés.', risk: { p: 0.3, effects: e(-1, 0, -3, -2), outcome: 'Le travail est mal fait et mal rémunéré : les jeunes se sentent exploités.' } },
  ] },
  { id: 'terres', theme: 'Foncier', title: 'Un conflit de terre divise deux familles', text: 'Deux familles se disputent les limites d’un champ. L’affaire gagne tout le quartier.', choices: [
    { label: 'Convoquer un conseil des anciens pour trancher', effects: e(-1, 1, 3, 7), outcome: 'La décision est acceptée et le calme revient.', risk: { p: 0.3, effects: e(0, 0, -4, -6), outcome: 'L’une des familles refuse le verdict : le conflit s’envenime.' } },
    { label: 'Faire intervenir la justice officielle', effects: e(-4, 0, 1, -3), outcome: 'Un jugement net, mais les familles restent fâchées.' },
    { label: 'Laisser les familles s’arranger', effects: e(0, -2, -4, -5), outcome: 'Le litige s’enlise et d’autres habitants prennent parti.' },
  ] },
  { id: 'fete', theme: 'Culture', title: 'La fête annuelle du village', text: 'La fête approche. Chacun s’attend à de la musique, des danses et un grand repas.', choices: [
    { label: 'Faire une grande fête, ouverte à tous', effects: e(-9, 5, 6, 6), outcome: 'Trois jours de joie : le village est uni et fier de lui.' },
    { label: 'Une fête simple, avec les moyens du bord', effects: e(-3, 2, 2, 3), outcome: 'Une belle fête sobre, appréciée de tous.' },
    { label: 'Annuler pour économiser', effects: e(4, -4, -7, -4), outcome: 'Le budget respire, mais l’ambiance est lourde et les rumeurs courent.' },
  ] },
  { id: 'electricite', theme: 'Énergie', title: 'Des lampadaires solaires ?', text: 'Une entreprise propose d’installer des lampadaires solaires dans les rues du village.', choices: [
    { label: 'Installer tout le réseau', effects: e(-11, 6, 4, 2), outcome: 'La nuit, le village s’éclaire : les commerces restent ouverts plus tard.' },
    { label: 'Équiper seulement la place et le dispensaire', effects: e(-5, 3, 2, 0), outcome: 'Un premier pas utile, jugé trop timide par certains.' },
    { label: 'Refuser : ce n’est pas la priorité', effects: e(2, -2, -3, 0), outcome: 'Vous gardez de l’argent pour d’autres projets, au prix d’une déception.' },
  ] },
  { id: 'jeunes', theme: 'Jeunesse', title: 'Les jeunes veulent un terrain de sport', text: 'Les jeunes jouent au football sur un terrain caillouteux. Ils réclament un vrai terrain.', choices: [
    { label: 'Aménager un terrain avec des vestiaires', effects: e(-8, 5, 4, 5), outcome: 'Le terrain devient le cœur de la vie sociale du village.' },
    { label: 'Niveler le terrain existant', effects: e(-3, 2, 2, 2), outcome: 'Peu coûteux et très apprécié des jeunes.' },
    { label: 'Dire que ce n’est pas le moment', effects: e(2, -2, -5, -3), outcome: 'Les jeunes sont déçus et boudent les travaux communautaires.' },
  ] },
  { id: 'dechets', theme: 'Environnement', title: 'Les déchets s’accumulent', text: 'Les sachets plastiques envahissent les ruelles et les caniveaux. Les riverains se plaignent.', choices: [
    { label: 'Créer un service de ramassage payant', effects: e(-3, 6, 2, 0), outcome: 'Le village est plus propre, avec un petit coût pour chaque famille.', risk: { p: 0.3, effects: e(-2, 1, -5, -2), outcome: 'Certains refusent de payer et laissent leurs déchets : des tensions naissent.' } },
    { label: 'Organiser des journées de nettoyage collectif', effects: e(-1, 3, 2, 5), outcome: 'Tout le monde participe : le village est propre et uni.' },
    { label: 'Ne rien faire', effects: e(1, -5, -4, -2), outcome: 'Le problème empire, et les odeurs aussi.' },
  ] },
  { id: 'marche', theme: 'Commerce', title: 'Réorganiser le marché', text: 'Le marché est désordonné : les étals bloquent la route et les commerçants se disputent les emplacements.', choices: [
    { label: 'Construire un marché couvert', effects: e(-10, 5, 5, 4), outcome: 'Un marché propre et organisé, qui rapporte des taxes.' },
    { label: 'Tracer et attribuer les emplacements', effects: e(-2, 3, 1, 3), outcome: 'Un meilleur ordre, à petit prix, pas toujours bien accepté.', risk: { p: 0.3, effects: e(-1, 0, -4, -5), outcome: 'Des commerçants contestent l’attribution des places.' } },
    { label: 'Augmenter la taxe sur les étals', effects: e(7, -3, -6, -3), outcome: 'Le budget y gagne, mais les commerçants grognent.' },
  ] },
  { id: 'eleveurs', theme: 'Foncier', title: 'Les troupeaux piétinent les champs', text: 'Des troupeaux de passage ont abîmé plusieurs champs. Cultivateurs et éleveurs s’affrontent.', choices: [
    { label: 'Créer un couloir de passage balisé', effects: e(-5, 3, 3, 6), outcome: 'Un compromis qui rend la cohabitation possible.' },
    { label: 'Indemniser les cultivateurs', effects: e(-8, 4, 2, 3), outcome: 'Les champs sont réparés, mais l’indemnisation coûte cher.' },
    { label: 'Interdire le passage des troupeaux', effects: e(0, 0, -4, -7), outcome: 'La mesure est dure : les éleveurs se sentent rejetés.' },
  ] },
  { id: 'ong', theme: 'Partenaires', title: 'Une ONG propose un projet', text: 'Une organisation étrangère offre de financer un projet, mais elle impose ses priorités et un suivi strict.', choices: [
    { label: 'Accepter le projet tel quel', effects: e(10, 3, 1, -2), outcome: 'L’argent arrive, mais certains trouvent que le village n’a pas été consulté.' },
    { label: 'Négocier pour l’adapter aux besoins du village', effects: e(5, 5, 3, 2), outcome: 'Un projet mieux adapté, plus long à obtenir.', risk: { p: 0.35, effects: e(-2, 0, -2, -1), outcome: 'L’ONG se lasse et retire son offre.' } },
    { label: 'Refuser pour rester indépendant', effects: e(-1, -2, 1, 1), outcome: 'Vous gardez la main, sans nouveaux moyens.' },
  ] },
  { id: 'reseau', theme: 'Numérique', title: 'Un opérateur veut installer une antenne', text: 'Une antenne de téléphonie mobile couvrirait le village, mais le terrain proposé gêne certains habitants.', choices: [
    { label: 'Accepter l’antenne sur le terrain proposé', effects: e(6, 4, 3, -3), outcome: 'Le réseau arrive, avec un loyer pour la commune, au grand dam de certains voisins.' },
    { label: 'Chercher un terrain moins gênant', effects: e(2, 3, 2, 2), outcome: 'Un compromis acceptable, plus lent à mettre en place.' },
    { label: 'Refuser l’antenne', effects: e(-1, -3, -4, 1), outcome: 'La paix des voisins est préservée, mais le village reste hors réseau.' },
  ] },
  { id: 'pluie', theme: 'Climat', title: 'De fortes pluies menacent les maisons', text: 'Le ruisseau déborde et menace les maisons basses du quartier le plus pauvre.', choices: [
    { label: 'Creuser des canaux d’évacuation', effects: e(-9, 8, 4, 3), outcome: 'Les eaux s’évacuent : les familles sont à l’abri.' },
    { label: 'Reloger temporairement les familles', effects: e(-6, 4, 2, 0), outcome: 'Les familles sont protégées, mais la solution est provisoire.' },
    { label: 'Compter sur la chance', effects: e(2, -4, -4, 0), outcome: 'Vous économisez pour l’instant.', risk: { p: 0.5, effects: e(-4, -12, -8, -3), outcome: 'L’eau envahit les maisons : les pertes sont lourdes.' } },
  ] },
  { id: 'pot-de-vin', theme: 'Éthique', title: 'Un entrepreneur propose une « commission »', text: 'Un entrepreneur veut obtenir le chantier de la nouvelle place en vous offrant une « commission » discrète.', choices: [
    { label: 'Refuser et choisir sur appel d’offres', effects: e(-3, 1, 6, 2), outcome: 'Le chantier se fait en toute transparence : votre intégrité est saluée.' },
    { label: 'Accepter la commission', effects: e(6, -1, -6, -2), outcome: 'L’argent arrive, mais la confiance se fragilise.', risk: { p: 0.45, effects: e(-8, -2, -14, -6), outcome: 'L’affaire éclate : vous êtes accusé devant le village.' } },
    { label: 'Signaler l’offre au conseil', effects: e(-4, 1, 8, 3), outcome: 'Le conseil vous félicite, au prix d’une brouille avec l’entrepreneur.' },
  ] },
  { id: 'femmes', theme: 'Économie locale', title: 'Les femmes veulent une coopérative', text: 'Un groupe de femmes veut transformer les noix de karité et vendre le beurre au marché de la ville.', choices: [
    { label: 'Financer un atelier et du matériel', effects: e(-8, 6, 5, 4), outcome: 'La coopérative démarre fort et apporte des revenus au village.', risk: { p: 0.25, effects: e(-2, 0, -2, 0), outcome: 'Les débuts sont difficiles : peu de clients la première saison.' } },
    { label: 'Prêter un local à titre gratuit', effects: e(-2, 3, 3, 2), outcome: 'Un coup de pouce modeste, bien accueilli.' },
    { label: 'Dire que la commune n’a pas à s’en occuper', effects: e(1, -3, -4, -2), outcome: 'Vous économisez, mais ces femmes se sentent ignorées.' },
  ] },
  { id: 'chef', theme: 'Tradition', title: 'Le chef traditionnel demande une place au conseil', text: 'Le chef coutumier souhaite être associé aux décisions de la commune. Le conseil est partagé.', choices: [
    { label: 'L’associer officiellement aux décisions', effects: e(0, 1, 2, 7), outcome: 'La tradition et la commune travaillent ensemble.', risk: { p: 0.3, effects: e(0, 0, -4, -3), outcome: 'Certains conseillers jugent qu’il prend trop de pouvoir.' } },
    { label: 'Le consulter sans lui donner de siège', effects: e(0, 0, 1, 2), outcome: 'Un compromis qui rassure les deux côtés.' },
    { label: 'Refuser : la commune décide seule', effects: e(0, 0, -2, -6), outcome: 'Les anciens se sentent mis de côté.' },
  ] },
  { id: 'tourisme', theme: 'Tourisme', title: 'Des visiteurs veulent découvrir le village', text: 'Une agence propose d’amener des touristes pour visiter le village, ses cases et ses danses.', choices: [
    { label: 'Aménager un petit accueil touristique', effects: e(-6, 4, 4, 2), outcome: 'Les visiteurs arrivent et laissent un peu d’argent.', risk: { p: 0.3, effects: e(-3, -2, -3, -3), outcome: 'Peu de touristes viennent, et certains habitants se sentent observés comme au zoo.' } },
    { label: 'Accepter quelques visites encadrées', effects: e(2, 1, 1, 0), outcome: 'Un petit revenu, sans bouleverser la vie du village.' },
    { label: 'Refuser pour protéger la vie privée', effects: e(0, -1, 0, 1), outcome: 'Le village garde sa tranquillité.' },
  ] },
  { id: 'impot', theme: 'Budget', title: 'Les caisses sont vides', text: 'Les recettes baissent et les factures s’accumulent. Il faut trouver de l’argent.', choices: [
    { label: 'Instaurer une petite contribution par famille', effects: e(9, -3, -6, -3), outcome: 'La commune respire, mais la contribution passe mal.' },
    { label: 'Réduire les dépenses de fonctionnement', effects: e(6, -4, -2, 0), outcome: 'Les économies se voient, et certains services pâtissent.' },
    { label: 'Faire appel à la diaspora du village', effects: e(8, 1, 3, 3), outcome: 'Les enfants du village à l’étranger répondent présents !', risk: { p: 0.4, effects: e(2, 0, -1, 0), outcome: 'L’appel rapporte moins que prévu.' } },
  ] },
  { id: 'cantine', theme: 'Éducation', title: 'Une cantine pour l’école', text: 'Beaucoup d’enfants viennent à l’école sans avoir mangé. Une cantine améliorerait leur concentration.', choices: [
    { label: 'Ouvrir une cantine quotidienne', effects: e(-9, 8, 5, 2), outcome: 'Les enfants sont mieux nourris et plus attentifs.' },
    { label: 'Servir un repas deux fois par semaine', effects: e(-4, 4, 3, 1), outcome: 'Une aide utile à moindre coût.' },
    { label: 'Laisser les familles s’organiser', effects: e(1, -3, -3, 0), outcome: 'Vous économisez, mais le problème demeure.' },
  ] },
  { id: 'vol', theme: 'Sécurité', title: 'Des vols dans les boutiques', text: 'Plusieurs boutiques ont été cambriolées la nuit. Les commerçants exigent des mesures.', choices: [
    { label: 'Organiser des rondes de voisinage', effects: e(-2, 3, 3, 3), outcome: 'Les habitants se sentent plus en sécurité et plus solidaires.', risk: { p: 0.3, effects: e(0, -1, -3, -4), outcome: 'Des rondes tournent à l’abus : des innocents sont mal traités.' } },
    { label: 'Payer un gardien pour la place du marché', effects: e(-6, 3, 2, 0), outcome: 'Le marché est surveillé, au prix d’un salaire.' },
    { label: 'Demander aux commerçants de se protéger eux-mêmes', effects: e(1, -2, -3, -2), outcome: 'La commune ne dépense rien, les commerçants sont mécontents.' },
  ] },
  { id: 'formation', theme: 'Emploi', title: 'Former les jeunes à un métier', text: 'Un artisan propose d’apprendre la menuiserie et la maçonnerie à des jeunes du village.', choices: [
    { label: 'Financer un atelier de formation', effects: e(-7, 6, 5, 4), outcome: 'Les jeunes apprennent un métier et trouvent des chantiers dans la région.' },
    { label: 'Prêter un local et du matériel', effects: e(-2, 3, 2, 2), outcome: 'Un coup de pouce utile, bien accueilli.' },
    { label: 'Ne rien faire', effects: e(1, -2, -3, -1), outcome: 'Les jeunes continuent à partir chercher du travail en ville.' },
  ] },
  { id: 'cimetiere', theme: 'Tradition', title: 'Agrandir le cimetière', text: 'Le cimetière est plein. Le seul terrain disponible appartient à un habitant âgé qui hésite à le céder.', choices: [
    { label: 'Acheter le terrain à un prix juste', effects: e(-5, 2, 3, 3), outcome: 'L’habitant accepte, et la décision est respectée par tous.' },
    { label: 'Lui faire pression en invoquant l’intérêt général', effects: e(0, 0, -4, -5), outcome: 'Le terrain est obtenu, mais la manière choque beaucoup de monde.' },
    { label: 'Reporter la décision', effects: e(0, -2, -3, -1), outcome: 'Le problème devient de plus en plus pressant.' },
  ] },
];
