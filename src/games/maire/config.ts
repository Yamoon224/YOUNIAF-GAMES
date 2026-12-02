import type { SimConfig } from '../sim/engine';

export const maireConfig: SimConfig = {
  slug: 'maire-de-mon-village',
  rounds: 10, // 10 saisons
  gauges: ['budget', 'bienetre', 'confiance', 'harmonie'],
  labels: { budget: 'Budget communal', bienetre: 'Bien-être des habitants', confiance: 'Confiance', harmonie: 'Harmonie' },
  start: 50,
  // Dépenses courantes, besoins qui grandissent, patience des habitants, tensions entre quartiers.
  drift: { budget: -3, bienetre: -3, confiance: -2, harmonie: -2 },
  pointsPerRound: 60, gaugePoints: 2, balanceFloor: 40, balanceBonus: 100,
  fails: {
    budget: { title: 'Commune en faillite', text: 'Les caisses sont vides : plus de quoi payer les ouvriers, les fournitures ni les projets. La commune est placée sous tutelle.' },
    bienetre: { title: 'Village déserté', text: 'Les conditions de vie sont devenues trop dures : les familles partent vers la ville et le village se vide.' },
    confiance: { title: 'Mandat retiré', text: 'Les habitants ne vous font plus confiance : le conseil vous retire votre mandat avant la fin.' },
    harmonie: { title: 'Village divisé', text: 'Les tensions entre quartiers ont éclaté. Le village est coupé en camps qui ne se parlent plus.' },
  },
  endings: [
    { min: 900, ending: { title: 'Maire exemplaire', text: 'Un village plus prospère, des habitants entendus et réconciliés : on parlera longtemps de votre mandat.' } },
    { min: 750, ending: { title: 'Maire respecté', text: 'Vous avez tenu la commune avec sérieux. D’autres arbitrages auraient pu faire de ce mandat un grand mandat.' } },
  ],
  fallback: { title: 'Maire en difficulté', text: 'Vous êtes allé au bout, mais le village reste fragile. Une seule crise de plus aurait tout fait basculer.' },
};
