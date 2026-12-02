import type { Effects, Scenario } from '../sim/engine';

// Dilemmes de « Sélectionneur national ». Sélection fictive : aucun pays, joueur, club ni dirigeant réel.
// Chaque choix a un coût et un bénéfice : aucune option ne doit être évidente.
const e = (forme = 0, cohesion = 0, federation = 0, supporters = 0): Effects =>
  Object.fromEntries(([['forme', forme], ['cohesion', cohesion], ['federation', federation], ['supporters', supporters]] as const).filter(([, v]) => v !== 0));

export const selectionneurScenarios: Scenario[] = [
  { id: 'star-blessee', theme: 'Effectif', title: 'Votre meilleur joueur revient de blessure', text: 'Votre attaquant vedette est de retour, mais il n’est pas à 100 %. Le match est capital.', choices: [
    { label: 'Le titulariser pour 90 minutes', effects: e(-6, 1, 2, 7), outcome: 'Il décide du match, mais sort épuisé.', risk: { p: 0.35, effects: e(-12, -2, -2, -3), outcome: 'Il se blesse à nouveau : un coup dur pour toute l’équipe.' } },
    { label: 'Le faire entrer en seconde période', effects: e(-2, 0, 1, 3), outcome: 'Un bon compromis : il change le match sans trop se fatiguer.' },
    { label: 'Le ménager sur le banc', effects: e(3, -3, -1, -4), outcome: 'Vous préservez le joueur, mais les supporters s’étonnent.' },
  ] },
  { id: 'jeune-talent', theme: 'Effectif', title: 'Un jeune surdoué réclame sa chance', text: 'Un joueur de 18 ans enchaîne les performances en club. Les supporters réclament sa sélection.', choices: [
    { label: 'Le titulariser tout de suite', effects: e(0, -4, 0, 8), outcome: 'Le public est ravi, mais les anciens se sentent bousculés.', risk: { p: 0.3, effects: e(0, -3, -3, -3), outcome: 'Le jeune est dépassé par l’enjeu et rate son match.' } },
    { label: 'L’intégrer progressivement', effects: e(0, 2, 1, 3), outcome: 'Une intégration en douceur qui rassure tout le monde.' },
    { label: 'Faire confiance aux joueurs expérimentés', effects: e(0, 3, 2, -5), outcome: 'Le vestiaire est calme, mais les supporters râlent.' },
  ] },
  { id: 'indiscipline', theme: 'Discipline', title: 'Un joueur arrive en retard à l’entraînement', text: 'Un cadre de l’équipe a manqué la séance du matin, sans excuse valable.', choices: [
    { label: 'Le sanctionner devant tout le groupe', effects: e(0, 5, 2, 0), outcome: 'Le message est clair : la règle s’applique à tous. Le joueur boude.', risk: { p: 0.3, effects: e(0, -4, 0, -2), outcome: 'Le joueur le prend très mal et monte son clan contre vous.' } },
    { label: 'Lui parler en privé', effects: e(0, 2, 0, 0), outcome: 'La situation s’apaise, sans éclat.' },
    { label: 'Fermer les yeux, c’est une star', effects: e(0, -6, -2, 1), outcome: 'Les autres joueurs voient la différence de traitement.' },
  ] },
  { id: 'tactique', theme: 'Tactique', title: 'Jouer à l’attaque ou verrouiller le jeu ?', text: 'Face à une équipe plus forte sur le papier, vous devez choisir votre philosophie de jeu.', choices: [
    { label: 'Jouer à l’attaque, quitte à prendre des risques', effects: e(-5, 1, 0, 8), outcome: 'Un spectacle apprécié, mais très fatigant.', risk: { p: 0.4, effects: e(-7, -3, -3, -3), outcome: 'L’équipe se fait piéger en contre-attaque et s’incline lourdement.' } },
    { label: 'Se replier et jouer la contre-attaque', effects: e(0, 2, 2, -3), outcome: 'Un résultat solide, mais un jeu jugé frileux.' },
    { label: 'Adapter le jeu selon les moments du match', effects: e(-2, 2, 1, 2), outcome: 'Une équipe flexible, qui tient bien son rang.' },
  ] },
  { id: 'stage', theme: 'Préparation', title: 'Où préparer le grand tournoi ?', text: 'La fédération vous propose un stage de préparation à l’étranger, coûteux mais de très haut niveau.', choices: [
    { label: 'Partir en stage à l’étranger', effects: e(7, 4, -3, 2), outcome: 'Les joueurs reviennent affûtés et soudés.' },
    { label: 'Rester au pays dans un centre modeste', effects: e(2, 3, 3, 1), outcome: 'Un stage sobre qui plaît aux dirigeants.' },
    { label: 'Réduire la préparation pour laisser les joueurs en club', effects: e(-3, -3, 1, 0), outcome: 'Les joueurs gardent leur rythme, mais l’équipe manque de repères.' },
  ] },
  { id: 'primes', theme: 'Fédération', title: 'Les joueurs réclament leurs primes', text: 'Les joueurs menacent de boycotter l’entraînement si leurs primes de match ne sont pas payées.', choices: [
    { label: 'Défendre les joueurs auprès de la fédération', effects: e(0, 7, -5, 2), outcome: 'Le groupe vous remercie, les dirigeants moins.', risk: { p: 0.3, effects: e(0, 2, -7, 0), outcome: 'La fédération vous reproche de prendre le parti des joueurs.' } },
    { label: 'Servir de médiateur entre les deux camps', effects: e(0, 3, 3, 0), outcome: 'Un compromis apaise la situation.' },
    { label: 'Demander aux joueurs de patienter', effects: e(0, -7, 4, 0), outcome: 'Les dirigeants sont rassurés, les joueurs bougonnent.' },
  ] },
  { id: 'presse', theme: 'Médias', title: 'Une polémique dans la presse', text: 'Un journaliste affirme que vous avez perdu le contrôle du vestiaire.', choices: [
    { label: 'Répondre calmement en conférence de presse', effects: e(0, 2, 2, 4), outcome: 'Votre calme rassure et fait taire les rumeurs.' },
    { label: 'Contre-attaquer en démentant avec force', effects: e(0, 1, -2, 2), outcome: 'Vous marquez des points, mais la tension monte.', risk: { p: 0.35, effects: e(0, -2, -3, -5), outcome: 'Votre colère est mal perçue et alimente la polémique.' } },
    { label: 'Ne pas répondre', effects: e(0, 0, -1, -4), outcome: 'La rumeur grossit sans réponse.' },
  ] },
  { id: 'capitaine', theme: 'Effectif', title: 'Qui doit porter le brassard ?', text: 'Le capitaine historique ne joue plus beaucoup. Un autre joueur est plus performant, mais plus jeune.', choices: [
    { label: 'Garder le capitaine historique', effects: e(0, 5, 1, -2), outcome: 'Le vestiaire apprécie la loyauté.' },
    { label: 'Nommer le joueur le plus performant', effects: e(0, -3, 0, 4), outcome: 'Les supporters applaudissent, l’ancien capitaine boude.' },
    { label: 'Instaurer un conseil de capitaines', effects: e(0, 3, 0, 1), outcome: 'Un partage des responsabilités qui apaise tout le monde.' },
  ] },
  { id: 'pelouse', theme: 'Logistique', title: 'La pelouse du stade est en mauvais état', text: 'À quelques jours du match, le terrain est dur et irrégulier : un risque de blessure.', choices: [
    { label: 'Exiger un changement de stade', effects: e(4, 0, -4, -3), outcome: 'Les joueurs sont protégés, mais la fédération grogne et les supporters râlent.' },
    { label: 'Faire réparer le terrain en urgence', effects: e(2, 0, 2, 1), outcome: 'La pelouse est passable, et les dirigeants vous remercient.' },
    { label: 'Jouer quand même, c’est le même pour les deux équipes', effects: e(-5, 0, 2, 0), outcome: 'Aucun conflit, mais la fatigue s’accumule.', risk: { p: 0.35, effects: e(-10, -2, 0, 0), outcome: 'Deux joueurs se blessent sur le terrain.' } },
  ] },
  { id: 'diaspora', theme: 'Effectif', title: 'Un joueur de la diaspora veut rejoindre l’équipe', text: 'Un excellent joueur, né à l’étranger, accepte de représenter votre sélection.', choices: [
    { label: 'L’intégrer immédiatement', effects: e(0, -3, 2, 6), outcome: 'Le niveau de l’équipe monte, mais certains y voient un concurrent.' },
    { label: 'Le laisser d’abord rencontrer le groupe', effects: e(0, 3, 1, 2), outcome: 'L’intégration se fait en douceur.' },
    { label: 'Refuser, vous préférez les joueurs du pays', effects: e(0, 4, 0, -5), outcome: 'Le groupe est soudé, mais les supporters s’impatientent.' },
  ] },
  { id: 'tirs', theme: 'Tactique', title: 'La séance de tirs au but', text: 'Le match se joue aux tirs au but. À vous de désigner les tireurs.', choices: [
    { label: 'Faire confiance aux joueurs les plus expérimentés', effects: e(0, 2, 2, 3), outcome: 'Les nerfs tiennent : vous passez.', risk: { p: 0.35, effects: e(0, -2, -3, -6), outcome: 'Deux tireurs craquent : l’élimination est cruelle.' } },
    { label: 'Laisser les joueurs se proposer', effects: e(0, 4, 0, 2), outcome: 'La responsabilité est partagée et le groupe se soude.', risk: { p: 0.4, effects: e(0, -3, -2, -5), outcome: 'Des volontaires manquent de lucidité et ratent.' } },
    { label: 'Tirer au sort les tireurs', effects: e(0, -2, -1, -1), outcome: 'Une méthode très critiquée.' },
  ] },
  { id: 'nutrition', theme: 'Préparation', title: 'Un nutritionniste propose un régime strict', text: 'Un nutritionniste affirme que l’équipe gagnerait en énergie avec un régime strict, mais les joueurs aiment leurs habitudes.', choices: [
    { label: 'Imposer le régime à tout le monde', effects: e(7, -4, 1, 0), outcome: 'Les joueurs retrouvent de l’énergie, mais râlent.' },
    { label: 'Le proposer sous forme de conseils individuels', effects: e(4, 1, 0, 0), outcome: 'Le groupe suit volontiers, avec de bons résultats.' },
    { label: 'Ne rien changer', effects: e(-3, 2, 0, 0), outcome: 'Le groupe est tranquille, mais les performances stagnent.' },
  ] },
  { id: 'federation-impose', theme: 'Fédération', title: 'La fédération vous impose un joueur', text: 'Un dirigeant influent insiste pour que son protégé soit convoqué, même s’il n’a pas le niveau.', choices: [
    { label: 'Résister et refuser la convocation', effects: e(0, 3, -9, 1), outcome: 'Vous gardez votre liberté, mais vous vous faites un ennemi.', risk: { p: 0.35, effects: e(0, 2, -13, 0), outcome: 'Le dirigeant mène campagne pour votre départ.' } },
    { label: 'Le convoquer mais ne pas le faire jouer', effects: e(0, -3, 3, 0), outcome: 'Un compromis qui apaise les dirigeants, au détriment du groupe.' },
    { label: 'Le convoquer pour apaiser', effects: e(0, -5, 5, -1), outcome: 'La fédération est satisfaite, le vestiaire moins.' },
  ] },
  { id: 'voyage', theme: 'Logistique', title: 'Un voyage éprouvant pour le match à l’extérieur', text: 'Pour rejoindre le lieu du match, l’équipe doit enchaîner deux escales et une longue route.', choices: [
    { label: 'Affréter un vol direct, plus cher', effects: e(6, 2, -4, 0), outcome: 'L’équipe arrive fraîche, mais la facture fait grincer des dents.' },
    { label: 'Partir un jour plus tôt', effects: e(3, 1, 0, 0), outcome: 'Un bon compromis, qui limite la fatigue.' },
    { label: 'Voyager le jour même', effects: e(-6, 0, 2, 0), outcome: 'Les économies plaisent aux dirigeants, mais les joueurs sont lessivés.' },
  ] },
  { id: 'remplacant', theme: 'Effectif', title: 'Un remplaçant frustré', text: 'Un joueur qui n’a pas joué depuis trois matchs menace de quitter le groupe.', choices: [
    { label: 'Lui donner sa chance pour le prochain match', effects: e(0, 4, 0, -1), outcome: 'Il retrouve le sourire, mais l’équipe est un peu moins solide.' },
    { label: 'Lui expliquer son rôle dans le projet', effects: e(0, 2, 0, 0), outcome: 'Il comprend, et reste.' },
    { label: 'Le laisser partir', effects: e(0, -4, 0, 1), outcome: 'Le message passe mal dans le vestiaire.' },
  ] },
  { id: 'arbitrage', theme: 'Médias', title: 'Une décision d’arbitre vous prive de la victoire', text: 'Un but a été refusé à tort. L’équipe est furieuse et les supporters aussi.', choices: [
    { label: 'Dénoncer ouvertement l’arbitrage', effects: e(0, 4, -4, 5), outcome: 'Vous prenez la défense de votre groupe, mais la fédération est gênée.' },
    { label: 'Rester digne et regarder devant', effects: e(0, 1, 3, -2), outcome: 'La fédération salue votre sang-froid, les supporters moins.' },
    { label: 'Porter réclamation officiellement', effects: e(0, 2, 1, 1), outcome: 'Une démarche posée, qui n’aboutira sans doute pas.' },
  ] },
  { id: 'fatigue', theme: 'Préparation', title: 'Trop de matchs en trop peu de temps', text: 'Le calendrier est chargé : les joueurs enchaînent clubs et sélection sans repos.', choices: [
    { label: 'Faire tourner l’effectif', effects: e(6, 0, 0, -3), outcome: 'Les joueurs récupèrent, mais l’équipe change tout le temps.' },
    { label: 'Aligner les mêmes joueurs pour garder des repères', effects: e(-6, 3, 1, 2), outcome: 'L’équipe est stable, mais de plus en plus fatiguée.' },
    { label: 'Réduire la durée des entraînements', effects: e(4, -1, 0, 0), outcome: 'Les corps respirent, au prix d’un peu de préparation tactique.' },
  ] },
  { id: 'cadeau-supporters', theme: 'Supporters', title: 'Les supporters veulent rencontrer les joueurs', text: 'Un groupe de supporters organise une fête pour rencontrer les joueurs avant le match.', choices: [
    { label: 'Y emmener toute l’équipe', effects: e(-3, 3, 0, 8), outcome: 'Une belle fête : la ferveur est au rendez-vous, mais la fatigue aussi.' },
    { label: 'Y envoyer quelques joueurs', effects: e(0, 1, 0, 4), outcome: 'Un bon équilibre entre contact et repos.' },
    { label: 'Refuser pour rester concentré', effects: e(2, 1, 1, -5), outcome: 'L’équipe reste au calme, mais les supporters se sentent mis de côté.' },
  ] },
  { id: 'entrainement', theme: 'Préparation', title: 'Changer la méthode d’entraînement ?', text: 'Un préparateur physique propose une méthode moderne, plus intense, très différente des habitudes de l’équipe.', choices: [
    { label: 'L’adopter pour tout le groupe', effects: e(6, -3, 2, 1), outcome: 'L’équipe gagne en puissance, mais les anciens renâclent.', risk: { p: 0.3, effects: e(-6, -2, 0, 0), outcome: 'La charge est trop forte : plusieurs joueurs se blessent.' } },
    { label: 'Tester avec quelques joueurs', effects: e(3, 1, 0, 0), outcome: 'Une adoption progressive, qui rassure tout le monde.' },
    { label: 'Garder la méthode habituelle', effects: e(-2, 3, 0, 0), outcome: 'Le groupe garde ses repères, au prix d’une petite stagnation.' },
  ] },
  { id: 'veterans', theme: 'Effectif', title: 'Les vétérans demandent à être respectés', text: 'Les joueurs âgés estiment qu’on ne compte plus sur eux malgré leurs années de service.', choices: [
    { label: 'Leur confier un rôle de leaders dans le vestiaire', effects: e(0, 6, 1, 0), outcome: 'Leur expérience soude le groupe.' },
    { label: 'Leur garder une place de titulaire', effects: e(-2, 3, 0, -3), outcome: 'Ils sont apaisés, mais le jeu en pâtit.' },
    { label: 'Faire confiance aux plus jeunes', effects: e(2, -4, 0, 3), outcome: 'L’équipe rajeunit, au prix de tensions.' },
  ] },
  { id: 'sponsor', theme: 'Fédération', title: 'Un sponsor veut changer le maillot', text: 'Un sponsor exige que le maillot soit remanié, au grand dam de certains joueurs et supporters.', choices: [
    { label: 'Accepter pour l’argent', effects: e(0, -2, 6, -4), outcome: 'La fédération se réjouit, les supporters se plaignent.' },
    { label: 'Négocier un compromis sur le design', effects: e(0, 1, 2, 1), outcome: 'Tout le monde y trouve son compte.', risk: { p: 0.3, effects: e(0, 0, -3, 0), outcome: 'Le sponsor se vexe et réduit son soutien.' } },
    { label: 'Refuser pour défendre l’identité de l’équipe', effects: e(0, 3, -5, 4), outcome: 'Le public vous applaudit, les dirigeants moins.' },
  ] },
];
