import type { Effects, Scenario } from '../sim/engine';

// Dilemmes de « CEO : Boss ou Catastrophe ? ». Entreprise fictive, sans secteur imposé.
// Chaque choix a un coût et un bénéfice : aucune option ne doit être évidente.
const e = (cash = 0, rep = 0, morale = 0, clients = 0): Effects =>
  Object.fromEntries(([['cash', cash], ['rep', rep], ['morale', morale], ['clients', clients]] as const).filter(([, v]) => v !== 0));

export const ceoScenarios: Scenario[] = [
  { id: 'client-retard', theme: 'Finance', title: 'Un gros client ne paie pas', text: 'Un client qui représente un tiers de votre chiffre d’affaires a 60 jours de retard de paiement. Votre trésorerie commence à souffrir.', choices: [
    { label: 'Suspendre les livraisons jusqu’au paiement', effects: e(10, -3, 0, -8), outcome: 'Le client finit par payer, mais il est vexé et commande moins.' },
    { label: 'Proposer un échéancier amiable', effects: e(3, 3, 0, 2), outcome: 'Le client respecte l’accord : relation préservée, argent récupéré petit à petit.', risk: { p: 0.35, effects: e(-8, -2, 0, -3), outcome: 'Le client rate encore ses échéances. Vous avez perdu du temps et de l’argent.' } },
    { label: 'Emprunter à la banque pour tenir', effects: e(7, 0, -4, 1), outcome: 'La banque prête, mais les intérêts pèsent et l’inquiétude gagne les équipes.' },
  ] },
  { id: 'augmentation', theme: 'Équipes', title: 'Les équipes réclament une augmentation', text: 'Le coût de la vie a augmenté et vos salariés demandent 10 % de hausse. L’ambiance se tend.', choices: [
    { label: 'Accorder 10 % à tout le monde', effects: e(-11, 1, 12, 2), outcome: 'Les équipes sont ravies, mais la masse salariale grimpe nettement.' },
    { label: 'Une prime liée aux résultats', effects: e(-4, 0, 6, 3), outcome: 'Compromis apprécié : chacun est motivé à faire progresser l’entreprise.' },
    { label: 'Refuser : la situation est trop tendue', effects: e(5, -2, -11, -3), outcome: 'Vous économisez, mais le moral chute et le travail s’en ressent.', risk: { p: 0.3, effects: e(-6, -6, -9, -6), outcome: 'Une grève éclate pendant deux jours. Les commandes prennent du retard.' } },
  ] },
  { id: 'lot-defectueux', theme: 'Produit', title: 'Un lot défectueux est livré', text: 'Un lot de produits présente un défaut. Quelques clients se plaignent déjà.', choices: [
    { label: 'Rappeler le lot et rembourser', effects: e(-12, 9, 2, 3), outcome: 'Coûteux, mais votre sérieux est salué : les clients vous font confiance.' },
    { label: 'Réparer discrètement au cas par cas', effects: e(-4, -1, -2, 0), outcome: 'Peu de bruit, peu de frais : l’incident se tasse.', risk: { p: 0.4, effects: e(0, -14, -4, -8), outcome: 'L’affaire fuite sur les réseaux sociaux : vous passez pour quelqu’un qui cache les problèmes.' } },
    { label: 'Nier le problème', effects: e(2, -8, -3, -4), outcome: 'Vous économisez, mais les clients concernés ne vous le pardonnent pas.', risk: { p: 0.5, effects: e(0, -15, -6, -9), outcome: 'La preuve du défaut circule : c’est le scandale.' } },
  ] },
  { id: 'rachat', theme: 'Stratégie', title: 'Un groupe étranger veut entrer au capital', text: 'Un grand groupe propose d’acheter 30 % de votre entreprise. De l’argent frais, mais un nouvel actionnaire à écouter.', choices: [
    { label: 'Accepter l’offre', effects: e(10, -3, -5, 4), outcome: 'La trésorerie respire et de nouveaux marchés s’ouvrent, mais vous devez rendre des comptes.' },
    { label: 'Refuser et rester indépendant', effects: e(0, 3, 4, 0), outcome: 'Vous gardez la main et les équipes apprécient votre indépendance.' },
    { label: 'Proposer un simple partenariat commercial', effects: e(2, 2, 0, 4), outcome: 'Un accord équilibré : de nouveaux clients, sans céder de capital.', risk: { p: 0.4, effects: e(-4, 0, -3, -2), outcome: 'La négociation s’enlise et vous coûte du temps et des honoraires.' } },
  ] },
  { id: 'expansion', theme: 'Stratégie', title: 'Ouvrir dans un nouveau pays ?', text: 'Une opportunité se présente pour ouvrir une agence dans un pays voisin. Le potentiel est grand, le risque aussi.', choices: [
    { label: 'Ouvrir maintenant', effects: e(-14, 3, -3, 12), outcome: 'Lancement réussi : de nombreux nouveaux clients, mais la caisse est entamée.', risk: { p: 0.3, effects: e(-7, -4, -4, -5), outcome: 'Le marché local est plus difficile que prévu : les débuts sont laborieux.' } },
    { label: 'Tester d’abord avec un partenaire local', effects: e(-5, 2, 0, 6), outcome: 'Une approche prudente qui porte ses fruits à petit prix.' },
    { label: 'Attendre une meilleure période', effects: e(2, 0, 1, -3), outcome: 'Vous restez prudent, mais un concurrent saisit l’occasion à votre place.' },
  ] },
  { id: 'pot-de-vin', theme: 'Éthique', title: 'Un « petit geste » pour une autorisation', text: 'Un agent vous suggère qu’un « petit geste » accélérerait l’obtention d’une autorisation indispensable.', choices: [
    { label: 'Refuser net', effects: e(-5, 6, 4, -3), outcome: 'L’autorisation tarde et coûte en retards, mais vous gardez la tête haute.' },
    { label: 'Payer pour avancer', effects: e(3, -6, -5, 3), outcome: 'Le dossier passe vite, mais vous avez franchi une ligne et les équipes le savent.', risk: { p: 0.4, effects: e(-10, -14, -8, -6), outcome: 'L’affaire éclate : amende et réputation en lambeaux.' } },
    { label: 'Signaler et chercher une voie légale', effects: e(-8, 10, 3, 1), outcome: 'Plus long et plus cher, mais votre intégrité devient un atout de réputation.' },
  ] },
  { id: 'influenceur', theme: 'Marketing', title: 'Une célébrité veut promouvoir votre marque', text: 'Une personnalité très suivie propose de présenter vos produits à son audience, contre rémunération.', choices: [
    { label: 'Signer un contrat coûteux', effects: e(-12, 6, 1, 13), outcome: 'La campagne fait mouche : un afflux de nouveaux clients.', risk: { p: 0.3, effects: e(-5, -6, 0, -4), outcome: 'Une polémique éclate autour de la célébrité et rejaillit sur votre marque.' } },
    { label: 'Travailler avec des micro-influenceurs locaux', effects: e(-4, 3, 1, 6), outcome: 'Moins spectaculaire, mais crédible et rentable.' },
    { label: 'Miser sur le bouche-à-oreille', effects: e(2, 0, 0, -1), outcome: 'Pas de dépense, pas d’effet notable.' },
  ] },
  { id: 'inondation', theme: 'Crise', title: 'L’entrepôt est inondé', text: 'De fortes pluies ont inondé votre entrepôt : une partie du stock est abîmée.', choices: [
    { label: 'Déclarer à l’assurance et redémarrer', effects: e(-6, 2, 3, 0), outcome: 'La franchise coûte, mais l’activité reprend sans drame.' },
    { label: 'Louer en urgence un nouvel entrepôt', effects: e(-12, 1, 0, 4), outcome: 'Aucune rupture pour les clients, mais la dépense est lourde.' },
    { label: 'Travailler à flux tendu, sans stock', effects: e(2, -3, -8, -6), outcome: 'Vous économisez, mais les retards s’accumulent et les équipes s’épuisent.' },
  ] },
  { id: 'digital', theme: 'Innovation', title: 'Passer au numérique et au mobile money', text: 'Vos clients demandent de commander et de payer depuis leur téléphone.', choices: [
    { label: 'Développer votre propre application', effects: e(-10, 2, 3, 9), outcome: 'Une belle vitrine, des clients conquis, mais un gros investissement.' },
    { label: 'Utiliser une plateforme existante', effects: e(-4, 1, 0, 5), outcome: 'Rapide et peu coûteux : vos clients adoptent vite le service.' },
    { label: 'Garder le papier et les espèces', effects: e(3, -2, 0, -7), outcome: 'Vous économisez, mais les clients les plus jeunes se tournent ailleurs.' },
  ] },
  { id: 'cousin', theme: 'Équipes', title: 'Un proche demande un poste', text: 'Un cousin d’un de vos directeurs aimerait rejoindre l’entreprise. Il n’a pas toutes les compétences requises.', choices: [
    { label: 'L’embaucher pour faire plaisir', effects: e(-3, -1, -8, 0), outcome: 'Vos équipes voient le favoritisme et la motivation baisse.' },
    { label: 'Le faire passer par le recrutement habituel', effects: e(-2, 3, 5, 0), outcome: 'Règle équitable pour tous : l’équité est appréciée, mais votre directeur est contrarié.' },
    { label: 'L’orienter vers un partenaire', effects: e(0, 1, 1, 2), outcome: 'Vous préservez la relation et créez même un contact utile.' },
  ] },
  { id: 'fournisseur', theme: 'Finance', title: 'Votre fournisseur augmente ses prix de 20 %', text: 'Votre principal fournisseur annonce une forte hausse de ses tarifs, qui rogne vos marges.', choices: [
    { label: 'Accepter la hausse', effects: e(-8, 0, 0, 2), outcome: 'La relation est stable, mais vos marges fondent.' },
    { label: 'Chercher un fournisseur local', effects: e(-3, 2, 1, 0), outcome: 'Un nouveau partenaire plus proche et moins cher : bonne opération.', risk: { p: 0.35, effects: e(-6, -3, -2, -5), outcome: 'Le nouveau fournisseur est moins fiable : retards et produits irréguliers.' } },
    { label: 'Répercuter la hausse sur vos prix', effects: e(6, -3, 0, -8), outcome: 'Vos marges sont protégées, mais certains clients partent.' },
  ] },
  { id: 'certification', theme: 'Produit', title: 'Viser une certification qualité', text: 'Une certification qualité vous ouvrirait de gros contrats, mais elle demande des efforts et de l’argent.', choices: [
    { label: 'Lancer la démarche complète', effects: e(-10, 6, -2, 8), outcome: 'Un label qui rassure les grands comptes. Un vrai atout.' },
    { label: 'Reporter d’un an', effects: e(3, 0, 1, -3), outcome: 'Vous préservez la trésorerie mais les gros contrats vous échappent.' },
    { label: 'Viser un label moins exigeant', effects: e(-3, 2, 0, 3), outcome: 'Un compromis honorable, bon marché.', risk: { p: 0.3, effects: e(0, -6, 0, -3), outcome: 'Le label est peu reconnu : l’effort ne convainc personne.' } },
  ] },
  { id: 'bad-buzz', theme: 'Crise', title: 'Un client mécontent devient viral', text: 'Un client publie un long message sur vos défauts. Il est partagé des milliers de fois.', choices: [
    { label: 'Répondre avec empathie et réparer', effects: e(-9, 7, 2, 3), outcome: 'Votre réponse est applaudie : un mauvais moment transformé en preuve de sérieux.' },
    { label: 'Ignorer', effects: e(0, -8, -2, -5), outcome: 'Le silence est interprété comme du mépris.' },
    { label: 'Publier votre version des faits', effects: e(0, -4, 3, -2), outcome: 'Vos équipes se sentent défendues, mais le public est partagé.', risk: { p: 0.5, effects: e(0, -11, -3, -6), outcome: 'Le message est perçu comme une attaque et alimente la polémique.' } },
  ] },
  { id: 'subvention', theme: 'Finance', title: 'Une subvention pour jeunes entreprises', text: 'Un programme d’aide offre une subvention, mais le dossier est lourd.', choices: [
    { label: 'Monter le dossier vous-même', effects: e(12, 2, -5, 0), outcome: 'Beaucoup de nuits blanches, mais la subvention est obtenue.', risk: { p: 0.3, effects: e(-2, 0, -4, 0), outcome: 'Le dossier est refusé : du temps perdu pour rien.' } },
    { label: 'Ne pas candidater', effects: e(0, 0, 2, 0), outcome: 'Vous restez concentré sur l’activité, sans gain supplémentaire.' },
    { label: 'Confier le dossier à un consultant', effects: e(6, 1, 1, 0), outcome: 'Moins de travail pour vous, mais les honoraires réduisent le gain.', risk: { p: 0.2, effects: e(-4, 0, 0, 0), outcome: 'Dossier refusé : les honoraires sont perdus.' } },
  ] },
  { id: 'horaires', theme: 'Équipes', title: 'Des horaires plus flexibles', text: 'Vos équipes demandent plus de souplesse dans leurs horaires de travail.', choices: [
    { label: 'Accepter pour tous', effects: e(-2, 1, 10, -2), outcome: 'Les équipes se sentent respectées, mais la coordination se complique un peu.' },
    { label: 'Refuser', effects: e(1, 0, -8, 1), outcome: 'L’organisation reste simple, mais la frustration monte.' },
    { label: 'Tester pendant trois mois', effects: e(0, 1, 4, 0), outcome: 'Une période d’essai qui rassure tout le monde.' },
  ] },
  { id: 'grosse-commande', theme: 'Ventes', title: 'Une commande énorme, un délai impossible', text: 'Un gros client veut une très grosse commande dans un délai que vos équipes jugent intenable.', choices: [
    { label: 'Accepter et faire des heures supplémentaires', effects: e(12, 2, -12, 4), outcome: 'Commande livrée, client ravi, mais les équipes sont à bout.' },
    { label: 'Négocier un délai plus long', effects: e(6, 1, -2, 1), outcome: 'Le client accepte : commande rentable et équipes préservées.', risk: { p: 0.35, effects: e(-2, 0, 0, -8), outcome: 'Le client part chez un concurrent plus rapide.' } },
    { label: 'Refuser la commande', effects: e(0, 0, 3, -4), outcome: 'Vos équipes sont soulagées, mais l’occasion est perdue.' },
  ] },
  { id: 'dechets', theme: 'Éthique', title: 'Vos déchets gênent le quartier', text: 'Les riverains se plaignent des déchets de votre activité. Une association locale s’en mêle.', choices: [
    { label: 'Investir dans un traitement des déchets', effects: e(-10, 8, 4, 2), outcome: 'Un vrai geste pour le quartier : l’image de l’entreprise en sort grandie.' },
    { label: 'Se contenter de payer une éventuelle amende', effects: e(-4, -5, -2, 0), outcome: 'Peu de dépenses, mais une mauvaise image locale.', risk: { p: 0.4, effects: e(-8, -10, -3, -4), outcome: 'La presse locale s’empare du sujet : amende et mauvaise publicité.' } },
    { label: 'Ignorer', effects: e(3, -4, -1, 0), outcome: 'Vous économisez pour l’instant.', risk: { p: 0.5, effects: e(-6, -12, -3, -5), outcome: 'Les riverains saisissent les autorités : sanction et réputation abîmée.' } },
  ] },
  { id: 'formation', theme: 'Équipes', title: 'Former les équipes aux nouveaux outils', text: 'Vos outils évoluent vite. Former vos équipes demande du temps et de l’argent.', choices: [
    { label: 'Un programme de formation complet', effects: e(-8, 2, 7, 5), outcome: 'Les équipes montent en compétence et le service s’améliore.' },
    { label: 'Des formations en ligne gratuites', effects: e(-1, 0, 1, 2), outcome: 'Un petit progrès pour un petit effort.' },
    { label: 'Aucune formation', effects: e(3, 0, -3, -3), outcome: 'Vous économisez, mais la qualité du travail stagne.' },
  ] },
  { id: 'machine', theme: 'Innovation', title: 'Renouveler une machine clé', text: 'Votre équipement vieillit. Un modèle plus performant augmenterait fortement votre capacité de production.', choices: [
    { label: 'Acheter une machine neuve', effects: e(-14, 1, 4, 10), outcome: 'Production boostée et équipes motivées, mais l’investissement est lourd.' },
    { label: 'Acheter d’occasion', effects: e(-6, 0, 0, 5), outcome: 'Un bon compromis, bon marché.', risk: { p: 0.3, effects: e(-5, -1, -3, -3), outcome: 'La machine tombe souvent en panne : réparations et retards.' } },
    { label: 'La louer', effects: e(-3, 0, 1, 3), outcome: 'Peu de capital immobilisé, des bénéfices plus modestes.' },
  ] },
  { id: 'guerre-prix', theme: 'Ventes', title: 'Un concurrent casse les prix', text: 'Un concurrent lance une offensive : ses prix sont 20 % plus bas que les vôtres.', choices: [
    { label: 'Aligner vos prix', effects: e(-8, 0, -2, 6), outcome: 'Vous gardez vos clients, mais vos marges s’effondrent.' },
    { label: 'Miser sur la qualité et le service', effects: e(-3, 4, 3, -2), outcome: 'Vos clients fidèles restent, mais certains partent.' },
    { label: 'Racheter ce concurrent', effects: e(-16, 3, 2, 12), outcome: 'Vous absorbez la concurrence, au prix d’un gros chèque.' },
  ] },
  { id: 'sponsoring', theme: 'Marketing', title: 'Une association de jeunes demande un sponsoring', text: 'Une association locale sollicite votre soutien pour un tournoi de quartier.', choices: [
    { label: 'Sponsoriser généreusement', effects: e(-8, 8, 4, 3), outcome: 'Une belle visibilité et une réelle fierté dans vos équipes.' },
    { label: 'Un sponsoring modeste', effects: e(-3, 3, 1, 1), outcome: 'Un geste apprécié, à moindre coût.' },
    { label: 'Décliner poliment', effects: e(2, -2, 0, 0), outcome: 'Vous préservez la caisse, au prix d’une petite déception.' },
  ] },
  { id: 'placement', theme: 'Finance', title: 'Un placement qui promet monts et merveilles', text: 'Un entrepreneur vous propose d’investir dans un projet « à très haut rendement ».', choices: [
    { label: 'Investir une grosse somme', effects: e(15, 0, 0, 0), outcome: 'Le pari est gagnant : un gain inattendu pour la trésorerie !', risk: { p: 0.55, effects: e(-18, -3, -4, 0), outcome: 'Le projet s’effondre : l’argent est perdu.' } },
    { label: 'Investir une petite somme', effects: e(6, 0, 0, 0), outcome: 'Un petit gain bienvenu.', risk: { p: 0.55, effects: e(-6, 0, -1, 0), outcome: 'Perte limitée, mais perte quand même.' } },
    { label: 'Refuser', effects: e(0, 0, 1, 0), outcome: 'Vous restez concentré sur votre métier.' },
  ] },
  { id: 'depart-cle', theme: 'Équipes', title: 'Votre meilleur commercial reçoit une offre', text: 'Votre meilleur commercial a reçu une offre d’un concurrent. Il hésite à partir.', choices: [
    { label: 'Surenchérir sur son salaire', effects: e(-8, 0, -3, 4), outcome: 'Il reste, mais ses collègues remarquent la faveur.' },
    { label: 'Le laisser partir', effects: e(3, 0, -6, -6), outcome: 'Vous économisez, mais perdez un pilier et ses clients.' },
    { label: 'Lui proposer des parts dans l’entreprise', effects: e(-3, 1, 6, 5), outcome: 'Il devient associé : motivé, il entraîne les équipes.', risk: { p: 0.3, effects: e(-3, -1, -3, -2), outcome: 'Il refuse quand même : vous avez ouvert la porte pour rien.' } },
  ] },
  { id: 'piratage', theme: 'Crise', title: 'Les données clients ont été piratées', text: 'Une partie des fichiers clients a fuité à la suite d’une attaque informatique.', choices: [
    { label: 'Informer les clients et renforcer la sécurité', effects: e(-10, 4, 2, -2), outcome: 'Transparente et coûteuse, votre réaction rassure sur le long terme.' },
    { label: 'Taire l’incident', effects: e(0, -2, -2, 0), outcome: 'Rien ne transparaît, pour l’instant.', risk: { p: 0.5, effects: e(0, -14, -4, -8), outcome: 'La fuite est révélée : les clients se sentent trahis.' } },
    { label: 'Changer de prestataire informatique', effects: e(-6, 0, -2, 1), outcome: 'Un nouveau départ plus sûr, mais sans vraie communication.' },
  ] },
];
