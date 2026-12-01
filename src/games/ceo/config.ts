import type { SimConfig } from '../sim/engine';

export const ceoConfig: SimConfig = {
  slug: 'ceo-boss-ou-catastrophe',
  rounds: 10,
  gauges: ['cash', 'rep', 'morale', 'clients'],
  labels: { cash: 'Trésorerie', rep: 'Réputation', morale: 'Moral des équipes', clients: 'Clients' },
  start: 50,
  // Charges courantes, mémoire du public, usure des équipes, concurrence : il faut entretenir toutes les jauges.
  drift: { cash: -3, rep: -1, morale: -1, clients: -2 },
  pointsPerRound: 60, gaugePoints: 2, balanceFloor: 40, balanceBonus: 100,
  fails: {
    cash: { title: 'Faillite', text: 'La caisse est vide : vous ne pouvez plus payer vos fournisseurs ni vos salaires. L’entreprise ferme.' },
    rep: { title: 'Scandale', text: 'Votre réputation est détruite. Partenaires et clients tournent le dos à l’entreprise.' },
    morale: { title: 'Démission collective', text: 'Vos équipes n’en peuvent plus et partent. Plus personne pour faire tourner l’entreprise.' },
    clients: { title: 'Désertion des clients', text: 'Les clients ont disparu. Sans ventes, l’entreprise ne peut pas continuer.' },
  },
  endings: [
    { min: 900, ending: { title: 'Boss !', text: 'Une entreprise solide et équilibrée : vous avez su arbitrer entre argent, image, équipes et clients.' } },
    { min: 750, ending: { title: 'Entrepreneur solide', text: 'Vous avez tenu la barre avec sérieux. Quelques arbitrages différents vous auraient mené encore plus haut.' } },
  ],
  fallback: { title: 'Survivant', text: 'L’entreprise est toujours là, mais fragile. Une jauge trop basse peut tout faire basculer.' },
};
