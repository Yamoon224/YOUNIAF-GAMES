import type { SimConfig } from '../sim/engine';

export const fermeConfig: SimConfig = {
  slug: 'mon-exploitation-agricole',
  rounds: 10, // 10 saisons agricoles
  gauges: ['cash', 'recolte', 'sol', 'communaute'],
  labels: { cash: 'Trésorerie', recolte: 'Récoltes', sol: 'Fertilité du sol', communaute: 'Entente avec le voisinage' },
  start: 50,
  // Charges, aléas du climat, épuisement des terres, oubli des services rendus.
  drift: { cash: -4, recolte: -4, sol: -4, communaute: -3 },
  pointsPerRound: 60, gaugePoints: 2, balanceFloor: 40, balanceBonus: 100,
  fails: {
    cash: { title: 'Ruinée par les dettes', text: 'Les dettes ont tout englouti : vous ne pouvez plus acheter semences ni payer les ouvriers. L’exploitation est saisie.' },
    recolte: { title: 'Récoltes perdues', text: 'Saison après saison, les récoltes ont diminué jusqu’à ne plus rien rapporter. L’exploitation n’est plus viable.' },
    sol: { title: 'Terres épuisées', text: 'À force d’être exploités, vos sols sont devenus stériles. Plus rien ne pousse.' },
    communaute: { title: 'Isolé de la communauté', text: 'Vos voisins ne vous aident plus et ne vous parlent plus. Sans entraide, impossible de continuer.' },
  },
  endings: [
    { min: 900, ending: { title: 'Grande exploitation', text: 'Des terres fertiles, de belles récoltes et un voisinage soudé : votre ferme est un modèle pour toute la région.' } },
    { min: 750, ending: { title: 'Exploitant solide', text: 'Vous avez bien conduit votre ferme. Quelques choix différents auraient fait de vous un exemple.' } },
  ],
  fallback: { title: 'Saison après saison', text: 'Vous tenez, mais la ferme reste fragile. Une année de sécheresse de plus pourrait tout faire basculer.' },
};
