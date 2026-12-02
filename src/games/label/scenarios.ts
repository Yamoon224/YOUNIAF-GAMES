import type { Effects, Scenario } from '../sim/engine';

// Dilemmes de « Mon label musical ». Label, artistes et morceaux fictifs, sans référence à des personnes ou des marques réelles.
// Chaque choix a un coût et un bénéfice : aucune option ne doit être évidente.
const e = (cash = 0, buzz = 0, artistes = 0, qualite = 0): Effects =>
  Object.fromEntries(([['cash', cash], ['buzz', buzz], ['artistes', artistes], ['qualite', qualite]] as const).filter(([, v]) => v !== 0));

export const labelScenarios: Scenario[] = [
  { id: 'talent', theme: 'Artistes', title: 'Un jeune talent frappe à votre porte', text: 'Une jeune chanteuse inconnue vous fait écouter une maquette bouleversante. Elle n’a ni expérience ni réseau.', choices: [
    { label: 'La signer et investir sur elle', effects: e(-9, 3, 5, 8), outcome: 'Son premier titre séduit la critique : votre pari est gagnant.', risk: { p: 0.3, effects: e(-5, -2, 0, 1), outcome: 'Le public ne suit pas : l’investissement ne rapporte pas.' } },
    { label: 'Produire un simple single pour la tester', effects: e(-3, 2, 2, 4), outcome: 'Un test peu risqué qui donne de bonnes indications.' },
    { label: 'Passer votre tour', effects: e(0, -2, -3, 0), outcome: 'Une autre maison de disques la signera à votre place.' },
  ] },
  { id: 'clip', theme: 'Promotion', title: 'Un clip pour le prochain single', text: 'Le titre est prêt. Un réalisateur propose un clip ambitieux, mais très cher.', choices: [
    { label: 'Tourner un clip soigné avec de gros moyens', effects: e(-11, 9, 3, 4), outcome: 'Le clip tourne partout et le titre explose.', risk: { p: 0.3, effects: e(-6, 1, 0, 0), outcome: 'Le clip passe inaperçu : un gros budget pour peu de vues.' } },
    { label: 'Faire un clip simple, tourné en quelques heures', effects: e(-3, 4, 1, 1), outcome: 'Un clip sobre mais authentique.' },
    { label: 'Se passer de clip', effects: e(0, -3, 0, 0), outcome: 'Vous économisez, mais le titre reste confidentiel.' },
  ] },
  { id: 'streaming', theme: 'Diffusion', title: 'Une plateforme de streaming vous contacte', text: 'Une grande plateforme propose de diffuser tout votre catalogue, mais paie très peu par écoute.', choices: [
    { label: 'Accepter l’accord complet', effects: e(5, 8, -3, 0), outcome: 'Votre musique est partout, mais les revenus sont maigres.' },
    { label: 'Y mettre seulement quelques titres', effects: e(3, 4, 0, 0), outcome: 'Un bon équilibre entre visibilité et revenus.' },
    { label: 'Refuser et vendre en direct', effects: e(-2, -3, 2, 1), outcome: 'Vous gardez la main sur vos revenus, au prix d’une petite audience.' },
  ] },
  { id: 'piratage', theme: 'Droits', title: 'Votre album est piraté', text: 'Un nouvel album circule gratuitement dans les téléphones, avant même sa sortie officielle.', choices: [
    { label: 'Lancer une riposte juridique', effects: e(-8, 1, 0, 0), outcome: 'Les sites fautifs sont fermés, mais cela coûte cher.' },
    { label: 'Sortir l’album plus tôt avec une offre spéciale', effects: e(2, 5, 2, 0), outcome: 'Vous prenez le public de vitesse et transformez la fuite en buzz.' },
    { label: 'Laisser faire, l’important est qu’on écoute', effects: e(-4, 6, -3, 0), outcome: 'La notoriété grimpe, mais vos artistes se sentent lésés.' },
  ] },
  { id: 'featuring', theme: 'Artistes', title: 'Un duo avec une star étrangère', text: 'Une star internationale propose de chanter avec votre artiste vedette, mais veut des conditions très avantageuses.', choices: [
    { label: 'Accepter les conditions', effects: e(-9, 11, 4, 2), outcome: 'Le morceau fait le tour du monde et votre artiste est propulsé.' },
    { label: 'Négocier des conditions plus équitables', effects: e(-4, 6, 3, 2), outcome: 'Le duo se fait, de façon plus équilibrée.', risk: { p: 0.35, effects: e(0, -1, -2, 0), outcome: 'La star se retire : un duo manqué.' } },
    { label: 'Refuser, vous préférez construire votre propre son', effects: e(0, -2, 1, 3), outcome: 'Vous restez fidèle à votre identité.' },
  ] },
  { id: 'tournee', theme: 'Scène', title: 'Une tournée nationale', text: 'Un promoteur propose une tournée dans une dizaine de villes. C’est une belle vitrine, mais l’organisation est lourde.', choices: [
    { label: 'Lancer la tournée complète', effects: e(-8, 9, 3, 1), outcome: 'La salle est comble partout : le buzz est au sommet.', risk: { p: 0.3, effects: e(-6, 3, -3, 0), outcome: 'Des dates sont annulées faute de public : un trou dans la caisse.' } },
    { label: 'Se limiter à quatre villes', effects: e(-3, 5, 1, 1), outcome: 'Une tournée plus sûre, bien reçue.' },
    { label: 'Refuser pour se concentrer sur le studio', effects: e(1, -3, 0, 3), outcome: 'Le travail en studio avance, mais la scène vous manque.' },
  ] },
  { id: 'scandale', theme: 'Image', title: 'Un artiste fait polémique', text: 'Une phrase de votre artiste vedette, sortie de son contexte, fait scandale en ligne.', choices: [
    { label: 'Défendre publiquement votre artiste', effects: e(0, 3, 6, -2), outcome: 'Votre artiste se sent soutenu, mais la polémique dure.', risk: { p: 0.35, effects: e(-3, -4, 3, -2), outcome: 'La défense envenime les choses.' } },
    { label: 'Demander à l’artiste de s’excuser', effects: e(0, -2, -6, 1), outcome: 'La polémique s’éteint, au prix de tensions avec l’artiste.' },
    { label: 'Se taire et attendre', effects: e(0, -4, -2, 0), outcome: 'La tempête passe lentement.' },
  ] },
  { id: 'studio', theme: 'Production', title: 'Moderniser le studio', text: 'Votre matériel d’enregistrement vieillit. Du nouveau matériel améliorerait le son, mais coûte cher.', choices: [
    { label: 'Acheter un équipement professionnel', effects: e(-12, 1, 4, 10), outcome: 'Le son est irréprochable : les artistes sont ravis.' },
    { label: 'Renouveler le plus urgent', effects: e(-5, 0, 2, 5), outcome: 'Un bon compromis pour passer un cap.' },
    { label: 'Continuer avec le matériel actuel', effects: e(1, 0, -3, -4), outcome: 'Vous économisez, mais le son stagne.' },
  ] },
  { id: 'droits', theme: 'Droits', title: 'La société de gestion des droits d’auteur', text: 'Une société de gestion collective demande que vous déclariez toutes vos œuvres pour reverser des droits aux artistes.', choices: [
    { label: 'Déclarer tout le catalogue', effects: e(-3, 1, 7, 2), outcome: 'Vos artistes sont rémunérés correctement et vous faites confiance.' },
    { label: 'Déclarer seulement les titres les plus diffusés', effects: e(-1, 0, 1, 0), outcome: 'Un effort partiel, avec des reproches sur les titres oubliés.' },
    { label: 'Retarder les démarches', effects: e(2, 0, -6, 0), outcome: 'Vous gardez de l’argent, mais vos artistes s’impatientent.', risk: { p: 0.4, effects: e(-7, -2, -8, 0), outcome: 'Un artiste vous accuse publiquement de ne pas le payer.' } },
  ] },
  { id: 'defi', theme: 'Promotion', title: 'Un défi de danse devient viral', text: 'Une danse sur votre dernier titre fait le buzz auprès des jeunes. Il faut décider de l’exploiter.', choices: [
    { label: 'Lancer un concours officiel avec des prix', effects: e(-6, 10, 2, 0), outcome: 'Des milliers de jeunes participent : le titre devient un tube.' },
    { label: 'Relayer le défi sur vos pages', effects: e(0, 5, 1, 0), outcome: 'Peu coûteux, et le défi continue de grandir.' },
    { label: 'Ne pas s’en occuper', effects: e(0, -4, -1, 0), outcome: 'La vague passe sans vous.' },
  ] },
  { id: 'sample', theme: 'Droits', title: 'Un sample sans autorisation', text: 'Votre producteur a utilisé un extrait d’un vieux morceau sans autorisation. Le titre est excellent.', choices: [
    { label: 'Contacter l’ayant droit et payer', effects: e(-7, 0, 1, 3), outcome: 'Le morceau sort légalement et votre réputation reste intacte.' },
    { label: 'Refaire la mélodie à la place', effects: e(-3, -2, -2, 1), outcome: 'Vous évitez le problème, mais le titre perd un peu de son charme.' },
    { label: 'Sortir le titre en espérant que personne ne remarque', effects: e(1, 4, 0, 0), outcome: 'Le titre cartonne.', risk: { p: 0.45, effects: e(-9, -5, -3, -4), outcome: 'L’ayant droit se manifeste : procès et retrait du titre.' } },
  ] },
  { id: 'radio', theme: 'Diffusion', title: 'Passer en boucle sur les radios', text: 'Un animateur radio vous propose de diffuser vos titres en boucle, en échange de « cadeaux » discrets.', choices: [
    { label: 'Refuser net', effects: e(0, -3, 2, 3), outcome: 'Vous gardez les mains propres, mais perdez une voie de promotion.' },
    { label: 'Offrir des places de concert et des invitations', effects: e(-3, 5, 0, 0), outcome: 'Une promotion honnête et conviviale.' },
    { label: 'Payer pour la diffusion', effects: e(-6, 9, -2, -2), outcome: 'Vos titres passent partout, mais l’affaire est un peu sale.', risk: { p: 0.4, effects: e(-3, -6, -3, -4), outcome: 'L’affaire éclate : vous perdez votre crédibilité.' } },
  ] },
  { id: 'concept', theme: 'Création', title: 'Un album concept risqué', text: 'Un de vos artistes veut sortir un album très expérimental, sans tube évident.', choices: [
    { label: 'Lui laisser une totale liberté', effects: e(-6, -2, 8, 9), outcome: 'L’album est salué par la critique, même si les ventes sont modestes.', risk: { p: 0.3, effects: e(-4, -4, 2, 2), outcome: 'L’album fait un flop commercial.' } },
    { label: 'Demander d’ajouter quelques titres plus accessibles', effects: e(0, 3, -2, 2), outcome: 'Un compromis qui plaît à plus de monde.' },
    { label: 'Refuser le projet', effects: e(2, 0, -7, -2), outcome: 'Vous restez sur vos acquis, et l’artiste est déçu.' },
  ] },
  { id: 'cachet', theme: 'Artistes', title: 'Un artiste réclame une meilleure part', text: 'Votre artiste vedette trouve sa part sur les ventes trop faible et menace de partir.', choices: [
    { label: 'Augmenter sa part', effects: e(-8, 0, 8, 0), outcome: 'L’artiste reste et vous le remercie.' },
    { label: 'Proposer une avance sur le prochain album', effects: e(-4, 0, 4, 1), outcome: 'Un compromis qui apaise la situation.' },
    { label: 'Refuser de renégocier', effects: e(2, -2, -9, 0), outcome: 'Vous économisez, mais l’artiste se sent trahi.', risk: { p: 0.45, effects: e(0, -7, -12, -4), outcome: 'L’artiste part chez un concurrent, avec une partie de votre public.' } },
  ] },
  { id: 'festival', theme: 'Scène', title: 'Un festival vous invite', text: 'Un grand festival veut programmer deux de vos artistes. Il faut financer le transport et le matériel.', choices: [
    { label: 'Y emmener tous vos artistes en grand', effects: e(-9, 8, 5, 1), outcome: 'La vitrine est superbe, et vos artistes rayonnent.' },
    { label: 'Envoyer seulement deux artistes', effects: e(-4, 5, 1, 0), outcome: 'Un bon compromis.' },
    { label: 'Décliner pour économiser', effects: e(1, -4, -2, 0), outcome: 'Une occasion manquée.' },
  ] },
  { id: 'producteur', theme: 'Création', title: 'Un producteur très demandé', text: 'Un producteur à la mode propose de travailler avec vous, mais il impose son style et ses horaires.', choices: [
    { label: 'Lui confier un album entier', effects: e(-8, 8, -3, 5), outcome: 'L’album a un son très actuel et plaît.', risk: { p: 0.3, effects: e(-4, 2, -5, -3), outcome: 'Le résultat ressemble à tout le reste et déçoit les fans.' } },
    { label: 'Lui confier un seul titre', effects: e(-3, 4, 0, 3), outcome: 'Un bon essai, sans trop d’engagement.' },
    { label: 'Continuer avec votre équipe habituelle', effects: e(0, -2, 2, 1), outcome: 'Vous restez dans votre zone de confort.' },
  ] },
  { id: 'caritatif', theme: 'Image', title: 'Un concert caritatif', text: 'Une association vous propose d’organiser un concert pour soutenir une école.', choices: [
    { label: 'Organiser le concert gratuitement', effects: e(-6, 6, 5, 1), outcome: 'La soirée est mémorable et votre label est applaudi.' },
    { label: 'Offrir seulement un artiste', effects: e(-2, 3, 2, 0), outcome: 'Un geste apprécié, à petit coût.' },
    { label: 'Décliner poliment', effects: e(1, -2, -1, 0), outcome: 'Une petite déception.' },
  ] },
  { id: 'pub', theme: 'Finance', title: 'Une marque veut utiliser un titre dans une publicité', text: 'Une grande marque de boissons veut utiliser un de vos titres dans une campagne. Le chèque est généreux.', choices: [
    { label: 'Accepter la publicité', effects: e(9, 5, -2, -2), outcome: 'L’argent et l’audience arrivent, mais certains fans parlent de trahison.' },
    { label: 'Accepter avec un droit de regard sur l’image', effects: e(5, 3, 1, 0), outcome: 'Un compromis qui préserve l’esprit du titre.', risk: { p: 0.3, effects: e(0, 0, -2, 0), outcome: 'La marque refuse vos conditions.' } },
    { label: 'Refuser pour préserver l’intégrité de l’œuvre', effects: e(-2, -1, 4, 3), outcome: 'Vos artistes saluent votre choix.' },
  ] },
  { id: 'mauvaise-voix', theme: 'Artistes', title: 'Un artiste n’est plus à la hauteur', text: 'Un de vos artistes de longue date enchaîne des sorties décevantes, mais il compte beaucoup pour le public.', choices: [
    { label: 'Le coacher et investir dans son retour', effects: e(-6, 1, 5, 5), outcome: 'Un nouveau départ prometteur.', risk: { p: 0.3, effects: e(-4, -2, 0, -2), outcome: 'Le retour ne prend pas.' } },
    { label: 'Mettre fin à son contrat', effects: e(3, -3, -6, 2), outcome: 'Vous libérez du budget, mais le message passe mal auprès des autres artistes.' },
    { label: 'Continuer comme avant', effects: e(0, -2, 0, -4), outcome: 'La qualité du catalogue s’en ressent.' },
  ] },
  { id: 'vinyle', theme: 'Production', title: 'Éditer une série limitée', text: 'Des collectionneurs demandent une édition physique limitée de votre meilleur album.', choices: [
    { label: 'Produire une édition de luxe', effects: e(-7, 4, 3, 5), outcome: 'L’édition s’arrache et valorise l’album.', risk: { p: 0.25, effects: e(-4, 0, 0, 0), outcome: 'Les ventes sont plus faibles que prévu.' } },
    { label: 'Faire une petite série numérotée', effects: e(-2, 2, 1, 2), outcome: 'Un joli objet à moindre coût.' },
    { label: 'Rester sur le numérique', effects: e(1, 0, 0, -1), outcome: 'Vous économisez.' },
  ] },
  { id: 'ecoles', theme: 'Avenir', title: 'Une école de musique propose un partenariat', text: 'Une école de musique veut vous envoyer ses meilleurs élèves en stage et organiser un concours de jeunes talents.', choices: [
    { label: 'Accepter et organiser le concours', effects: e(-5, 5, 4, 5), outcome: 'Vous dénichez de futurs talents et gagnez en visibilité.' },
    { label: 'Accueillir quelques stagiaires', effects: e(-1, 1, 2, 2), outcome: 'Un coup de main utile et peu coûteux.' },
    { label: 'Décliner, pas le temps', effects: e(0, 0, -1, 0), outcome: 'Vous restez concentré sur vos sorties.' },
  ] },
];
