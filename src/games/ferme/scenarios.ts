import type { Effects, Scenario } from '../sim/engine';

// Dilemmes de « Mon exploitation agricole ». Exploitation fictive, cultures et élevage sans localisation précise.
// Chaque choix a un coût et un bénéfice : aucune option ne doit être évidente.
const e = (cash = 0, recolte = 0, sol = 0, communaute = 0): Effects =>
  Object.fromEntries(([['cash', cash], ['recolte', recolte], ['sol', sol], ['communaute', communaute]] as const).filter(([, v]) => v !== 0));

export const fermeScenarios: Scenario[] = [
  { id: 'semences', theme: 'Semences', title: 'Quelles semences planter ?', text: 'Un vendeur propose des semences améliorées à fort rendement. Elles coûtent cher et il faut les racheter chaque saison.', choices: [
    { label: 'Acheter les semences améliorées', effects: e(-9, 10, -3, 0), outcome: 'Les rendements décollent, mais vous voilà dépendant du vendeur.' },
    { label: 'Garder vos semences traditionnelles', effects: e(2, 1, 2, 3), outcome: 'Vous économisez, vos terres vous le rendent, et les voisins apprécient.' },
    { label: 'Mélanger les deux', effects: e(-4, 5, 0, 1), outcome: 'Un bon compromis qui réduit les risques.', risk: { p: 0.25, effects: e(-3, -3, 0, 0), outcome: 'Le mélange donne des cultures irrégulières cette saison.' } },
  ] },
  { id: 'engrais', theme: 'Sol', title: 'Le sol s’appauvrit', text: 'Vos champs donnent moins qu’avant. Les plantes semblent fatiguées.', choices: [
    { label: 'Acheter de l’engrais chimique', effects: e(-8, 9, -5, 0), outcome: 'Les récoltes repartent, mais le sol s’en trouve abîmé à long terme.' },
    { label: 'Fabriquer du compost', effects: e(-2, 3, 8, 2), outcome: 'Le sol se régénère lentement et durablement.' },
    { label: 'Laisser un champ en jachère', effects: e(2, -6, 9, 0), outcome: 'Le sol récupère, mais vous produisez moins cette saison.' },
  ] },
  { id: 'pluie-tardive', theme: 'Climat', title: 'La pluie tarde à venir', text: 'La saison des pluies est en retard. Si vous semez trop tôt, les graines risquent de griller.', choices: [
    { label: 'Semer maintenant', effects: e(0, 3, 0, 0), outcome: 'Un pari audacieux : les plants poussent bien.', risk: { p: 0.45, effects: e(-4, -10, -2, 0), outcome: 'La pluie ne vient pas : les jeunes pousses meurent.' } },
    { label: 'Attendre les premières pluies', effects: e(-1, 0, 1, 0), outcome: 'Vous perdez quelques jours, mais les semis réussissent.' },
    { label: 'Installer un système d’irrigation goutte à goutte', effects: e(-9, 8, 2, 0), outcome: 'L’irrigation sauve vos cultures malgré le retard des pluies.' },
  ] },
  { id: 'criquets', theme: 'Ravageurs', title: 'Des criquets envahissent les champs', text: 'Un nuage de criquets s’abat sur vos cultures et celles du voisinage.', choices: [
    { label: 'Acheter un pesticide puissant', effects: e(-7, 7, -4, -2), outcome: 'Les criquets sont chassés, mais le produit pollue le sol et l’eau.' },
    { label: 'Organiser une lutte collective avec les voisins', effects: e(-3, 5, 0, 6), outcome: 'Tout le monde s’y met : les dégâts sont limités et l’entraide renforcée.', risk: { p: 0.3, effects: e(-2, -2, 0, -3), outcome: 'Certains voisins ne viennent pas, et les reproches fusent.' } },
    { label: 'Laisser faire et espérer', effects: e(0, -4, 0, -1), outcome: 'Vous ne dépensez rien et vous subissez les dégâts.', risk: { p: 0.5, effects: e(-3, -10, -2, -2), outcome: 'Les criquets dévastent presque tout le champ.' } },
  ] },
  { id: 'prix', theme: 'Marché', title: 'Le prix de votre récolte s’effondre', text: 'Une grosse production a fait chuter les prix au marché. Le prix proposé est très bas.', choices: [
    { label: 'Vendre quand même, vous avez besoin d’argent', effects: e(5, -2, 0, 1), outcome: 'Vous sortez de la crise de trésorerie, mais votre marge est faible.' },
    { label: 'Stocker pour vendre plus tard', effects: e(-2, 2, 0, 0), outcome: 'Un pari sur l’avenir.', risk: { p: 0.4, effects: e(-5, -6, 0, 0), outcome: 'Une partie du stock pourrit avant la vente.' } },
    { label: 'Transformer en produit séché ou en jus', effects: e(-5, 4, 0, 3), outcome: 'La transformation donne de la valeur à la récolte.' },
  ] },
  { id: 'cooperative', theme: 'Coopération', title: 'Rejoindre une coopérative', text: 'Des producteurs voisins créent une coopérative pour acheter et vendre ensemble.', choices: [
    { label: 'Rejoindre la coopérative', effects: e(-2, 4, 1, 8), outcome: 'Vous gagnez en pouvoir de négociation et en solidarité.', risk: { p: 0.25, effects: e(-3, 0, 0, -2), outcome: 'La gestion de la coopérative est brouillonne et vous perdez un peu d’argent.' } },
    { label: 'Rester indépendant', effects: e(2, 0, 0, -3), outcome: 'Vous gardez votre liberté, mais le voisinage s’éloigne.' },
    { label: 'Observer une saison avant de décider', effects: e(0, 0, 0, 1), outcome: 'La prudence ne coûte rien.' },
  ] },
  { id: 'tracteur', theme: 'Équipement', title: 'Un tracteur d’occasion', text: 'Un tracteur est en vente. Il labourerait vite, mais il consomme du carburant et abîme parfois le sol.', choices: [
    { label: 'Acheter le tracteur', effects: e(-12, 10, -3, 0), outcome: 'Le travail va beaucoup plus vite, mais l’investissement est lourd.', risk: { p: 0.3, effects: e(-6, 0, -1, 0), outcome: 'Le tracteur tombe souvent en panne.' } },
    { label: 'Louer un tracteur à la saison', effects: e(-4, 5, -1, 1), outcome: 'Moins cher et plus souple.' },
    { label: 'Continuer à la main et à la charrue', effects: e(1, -2, 2, 2), outcome: 'Vous économisez, mais le travail est plus lent.' },
  ] },
  { id: 'betail', theme: 'Élevage', title: 'Votre troupeau tombe malade', text: 'Plusieurs bêtes toussent et refusent de manger. Le vétérinaire est à deux jours de route.', choices: [
    { label: 'Faire venir le vétérinaire', effects: e(-8, 4, 0, 1), outcome: 'Le troupeau est sauvé, mais la visite coûte cher.' },
    { label: 'Utiliser des remèdes traditionnels', effects: e(-1, 1, 0, 2), outcome: 'Quelques bêtes guérissent.', risk: { p: 0.4, effects: e(-4, -8, 0, -2), outcome: 'La maladie s’étend et vous perdez plusieurs bêtes.' } },
    { label: 'Isoler les bêtes malades', effects: e(-2, 2, 0, 2), outcome: 'Une solution simple qui limite la contagion.' },
  ] },
  { id: 'microcredit', theme: 'Finance', title: 'Un microcrédit pour agrandir la ferme', text: 'Une institution de microfinance propose un prêt pour acheter du matériel et agrandir vos champs.', choices: [
    { label: 'Emprunter le montant maximum', effects: e(12, 6, -2, 0), outcome: 'La ferme grandit vite, mais le remboursement va peser.', risk: { p: 0.35, effects: e(4, 0, -2, 0), outcome: 'Les récoltes sont moins bonnes que prévu : le remboursement devient difficile.' } },
    { label: 'Emprunter une petite somme', effects: e(5, 3, 0, 0), outcome: 'Un prêt raisonnable que vous remboursez sans souci.' },
    { label: 'Refuser de vous endetter', effects: e(0, 0, 0, 1), outcome: 'Vous gardez la tranquillité, au prix de la croissance.' },
  ] },
  { id: 'intermediaire', theme: 'Marché', title: 'Un commerçant propose de tout acheter', text: 'Un commerçant se propose d’acheter toute votre récolte à l’avance, à un prix inférieur à celui du marché.', choices: [
    { label: 'Accepter la vente anticipée', effects: e(8, 0, 0, 0), outcome: 'Un revenu sûr tout de suite, mais sans doute moins élevé.' },
    { label: 'Négocier un meilleur prix', effects: e(4, 0, 0, 1), outcome: 'Le commerçant fait un geste.', risk: { p: 0.35, effects: e(-1, 0, 0, 0), outcome: 'Le commerçant va voir ailleurs.' } },
    { label: 'Vendre vous-même au marché', effects: e(-2, 0, 0, 2), outcome: 'Plus de travail, mais une meilleure marge.' },
  ] },
  { id: 'main-d-oeuvre', theme: 'Travail', title: 'Il faut du renfort pour la récolte', text: 'La récolte est abondante, mais vous manquez de bras. Chaque jour de retard fait perdre de la production.', choices: [
    { label: 'Embaucher des ouvriers saisonniers', effects: e(-8, 7, 0, 2), outcome: 'La récolte est rentrée à temps, et vous faites vivre des familles.' },
    { label: 'Appeler l’entraide du voisinage', effects: e(-2, 5, 0, 5), outcome: 'Les voisins viennent aider, et vous leur rendrez la pareille.', risk: { p: 0.3, effects: e(-1, 0, 0, -3), outcome: 'Personne n’est disponible cette semaine-là.' } },
    { label: 'Travailler seul, plus longtemps', effects: e(0, 1, 0, -2), outcome: 'Vous finissez épuisé, avec une partie de la récolte perdue.' },
  ] },
  { id: 'agroforesterie', theme: 'Sol', title: 'Planter des arbres au milieu des cultures', text: 'Un technicien vous conseille l’agroforesterie : des arbres entre les cultures pour protéger le sol.', choices: [
    { label: 'Planter des arbres sur la moitié des champs', effects: e(-5, -2, 10, 3), outcome: 'Le sol retient mieux l’eau. Les premiers fruits arrivent dans quelques saisons.' },
    { label: 'Planter une simple haie', effects: e(-2, 0, 4, 2), outcome: 'Un petit pas utile.' },
    { label: 'Refuser, les arbres prennent de la place', effects: e(1, 1, -4, 0), outcome: 'Vous gardez plus de surface cultivée, mais le sol s’appauvrit.' },
  ] },
  { id: 'pature', theme: 'Voisinage', title: 'Un voisin laisse paître ses vaches chez vous', text: 'Les vaches d’un voisin ont brouté une partie de votre champ de maïs.', choices: [
    { label: 'Lui demander de rembourser les dégâts', effects: e(4, 0, 0, -4), outcome: 'Vous êtes dédommagé, mais le voisin boude.' },
    { label: 'Chercher un arrangement amiable', effects: e(0, 0, 0, 5), outcome: 'Vous trouvez un terrain d’entente et la relation s’améliore.' },
    { label: 'Poser une clôture', effects: e(-5, 3, 0, 0), outcome: 'Le problème est réglé durablement, mais la clôture coûte.' },
  ] },
  { id: 'application', theme: 'Numérique', title: 'Les prix du marché sur téléphone', text: 'Une application annonce chaque jour les prix du marché. Un abonnement est nécessaire.', choices: [
    { label: 'S’abonner', effects: e(-2, 0, 0, 0), outcome: 'Vous vendez au bon moment et gagnez un peu plus.', risk: { p: 0.1, effects: e(-2, 0, 0, 0), outcome: 'Le réseau ne passe pas toujours : l’application sert peu.' } },
    { label: 'Demander les prix à un cousin en ville', effects: e(0, 0, 0, 2), outcome: 'Cela ne coûte rien, mais l’information est moins précise.' },
    { label: 'Ne pas s’en soucier', effects: e(0, -1, 0, 0), outcome: 'Vous vendez sans repères et ratez parfois le bon prix.' },
  ] },
  { id: 'bio', theme: 'Marché', title: 'Un acheteur cherche de la production certifiée bio', text: 'Un acheteur paie plus cher les produits certifiés bio, mais la certification est exigeante.', choices: [
    { label: 'Passer en bio sur toute l’exploitation', effects: e(-8, -3, 9, 3), outcome: 'Le sol se porte mieux et les prix sont meilleurs, mais la transition est coûteuse.' },
    { label: 'Tester sur un seul champ', effects: e(-3, 0, 4, 1), outcome: 'Une expérience peu risquée.' },
    { label: 'Rester en production classique', effects: e(2, 2, -3, 0), outcome: 'Vous restez sur un modèle connu.' },
  ] },
  { id: 'silo', theme: 'Stockage', title: 'Les rats mangent le grain', text: 'Une partie de votre grain stocké est mangée par les rongeurs et moisit.', choices: [
    { label: 'Construire un grenier hermétique', effects: e(-7, 6, 0, 0), outcome: 'Votre stock est protégé et vous vendez au meilleur moment.' },
    { label: 'Utiliser des sacs en plastique renforcés', effects: e(-2, 3, 0, 0), outcome: 'Une solution simple et peu chère.' },
    { label: 'Vendre tout de suite après la récolte', effects: e(3, -1, 0, 1), outcome: 'Vous évitez les pertes, mais à un prix plus bas.' },
  ] },
  { id: 'incendie', theme: 'Risques', title: 'Un feu de brousse menace vos champs', text: 'Un feu de brousse avance vers votre exploitation, poussé par le vent.', choices: [
    { label: 'Faire un pare-feu avec les voisins', effects: e(-3, 6, 0, 6), outcome: 'Ensemble, vous arrêtez le feu à temps.', risk: { p: 0.25, effects: e(-3, -4, -2, 0), outcome: 'Le feu passe en partie malgré tout.' } },
    { label: 'Protéger seulement vos cultures', effects: e(-2, 4, 0, -4), outcome: 'Vos champs sont sauvés, mais vos voisins vous en veulent.' },
    { label: 'Fuir avec le bétail', effects: e(0, -6, -1, -1), outcome: 'Vous sauvez le troupeau, mais les cultures brûlent.' },
  ] },
  { id: 'route', theme: 'Marché', title: 'La piste est coupée', text: 'Les pluies ont coupé la piste qui mène au marché. Votre récolte ne peut plus partir.', choices: [
    { label: 'Payer la remise en état de la piste', effects: e(-6, 4, 0, 5), outcome: 'La piste rouvre pour tout le monde : vous êtes remercié.' },
    { label: 'Transporter à dos d’âne ou de moto', effects: e(-3, 2, 0, 0), outcome: 'Une solution lente mais efficace.' },
    { label: 'Attendre que la piste sèche', effects: e(0, -5, 0, -1), outcome: 'Une partie de la récolte est abîmée avant de partir.' },
  ] },
  { id: 'enfants', theme: 'Famille', title: 'Les enfants rêvent de la ville', text: 'Votre fille aînée veut aller à l’université en ville. Elle aurait pourtant de quoi aider sur la ferme.', choices: [
    { label: 'Financer ses études', effects: e(-8, -2, 0, 3), outcome: 'Elle partira avec votre soutien : la famille en est fière.' },
    { label: 'Lui proposer d’étudier l’agronomie', effects: e(-5, 3, 3, 3), outcome: 'Elle reviendra avec de nouvelles idées pour la ferme.' },
    { label: 'Lui demander de rester aider', effects: e(2, 3, 0, -3), outcome: 'La ferme y gagne, mais l’ambiance familiale est tendue.' },
  ] },
  { id: 'eau-irrigation', theme: 'Eau', title: 'Partager l’eau du ruisseau', text: 'Le ruisseau qui alimente vos champs est aussi utilisé par les voisins. En saison sèche, il y en a moins.', choices: [
    { label: 'Proposer un tour d’eau entre voisins', effects: e(-1, 2, 0, 7), outcome: 'Chacun reçoit sa part, sans conflit.', risk: { p: 0.25, effects: e(0, -2, 0, -3), outcome: 'Certains ne respectent pas le tour.' } },
    { label: 'Prendre l’eau en priorité, vous êtes en amont', effects: e(0, 6, 0, -7), outcome: 'Vos champs prospèrent, mais vous vous faites des ennemis.' },
    { label: 'Creuser une retenue d’eau sur vos terres', effects: e(-8, 5, 2, 1), outcome: 'Vous êtes moins dépendant du ruisseau.' },
  ] },
  { id: 'diversifier', theme: 'Cultures', title: 'Ne planter qu’une seule culture ?', text: 'Le maïs rapporte bien. Mais si une maladie frappe, tout est perdu.', choices: [
    { label: 'Tout miser sur le maïs', effects: e(6, 7, -4, 0), outcome: 'Un bon revenu cette saison.', risk: { p: 0.35, effects: e(-4, -8, -3, 0), outcome: 'Une maladie touche le maïs : la perte est lourde.' } },
    { label: 'Diversifier avec légumineuses et légumes', effects: e(-2, 4, 5, 2), outcome: 'Les cultures se protègent mutuellement et le sol s’en porte bien.' },
    { label: 'Ajouter un élevage de volailles', effects: e(-4, 3, 2, 1), outcome: 'Un revenu régulier qui complète les cultures.' },
  ] },
  { id: 'subvention', theme: 'Finance', title: 'Un programme d’aide aux agriculteurs', text: 'Un programme public offre des intrants à prix réduit, mais seulement à ceux qui s’inscrivent et assistent aux réunions.', choices: [
    { label: 'S’inscrire et suivre les réunions', effects: e(4, 3, 0, 2), outcome: 'Vous obtenez de l’aide et rencontrez d’autres producteurs.' },
    { label: 'Ignorer le programme', effects: e(0, 0, 0, -1), outcome: 'Vous restez concentré sur vos champs, mais ratez les rencontres entre producteurs.' },
    { label: 'Utiliser un prête-nom pour obtenir plus', effects: e(8, 3, 0, -3), outcome: 'Vous profitez davantage de l’aide.', risk: { p: 0.45, effects: e(-6, 0, 0, -8), outcome: 'La fraude est découverte : sanction et honte.' } },
  ] },
];
