import type { SimConfig } from '../sim/engine';

export const startupConfig: SimConfig = {
  slug: 'ma-startup-africaine',
  rounds: 10, // 10 mois
  gauges: ['cash', 'produit', 'equipe', 'traction'],
  labels: { cash: 'Trésorerie', produit: 'Qualité du produit', equipe: 'Équipe', traction: 'Utilisateurs' },
  start: 50,
  // Les dépenses se consomment vite, le produit vieillit, l'équipe se fatigue, les utilisateurs s'en vont si rien ne bouge.
  drift: { cash: -5, produit: -2, equipe: -4, traction: -3 },
  pointsPerRound: 60, gaugePoints: 2, balanceFloor: 40, balanceBonus: 100,
  fails: {
    cash: { title: 'Plus de trésorerie', text: 'La caisse est vide : impossible de payer l’équipe et les serveurs. La startup s’arrête.' },
    produit: { title: 'Produit abandonné', text: 'Le produit n’est plus à la hauteur : bugs, retards, manque de nouveautés. Les utilisateurs et l’équipe n’y croient plus.' },
    equipe: { title: 'Équipe dispersée', text: 'Épuisée ou déçue, l’équipe est partie. Sans elle, le projet s’éteint.' },
    traction: { title: 'Plus d’utilisateurs', text: 'Les utilisateurs ont disparu. Sans clients, aucun investisseur ne vous suivra.' },
  },
  endings: [
    { min: 900, ending: { title: 'Licorne en vue !', text: 'Un produit solide, une équipe soudée, des utilisateurs qui adorent et de l’argent pour grandir : les investisseurs se bousculent.' } },
    { min: 750, ending: { title: 'Startup solide', text: 'Vous avez bâti quelque chose de crédible. Quelques choix différents auraient pu vous faire changer d’échelle.' } },
  ],
  fallback: { title: 'Startup survivante', text: 'La startup est toujours là, mais fragile. Une jauge trop basse peut tout faire basculer.' },
};
