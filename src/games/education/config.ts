import type { SimConfig } from '../sim/engine';

export const educationConfig: SimConfig = {
  slug: 'ministre-de-leducation',
  rounds: 10, // 10 années scolaires
  gauges: ['budget', 'qualite', 'enseignants', 'acces'],
  labels: { budget: 'Budget du ministère', qualite: 'Qualité de l’enseignement', enseignants: 'Moral des enseignants', acces: 'Accès à l’école' },
  start: 50,
  // Dépenses courantes, programmes qui vieillissent, fatigue du corps enseignant, jeunes générations toujours plus nombreuses.
  drift: { budget: -2, qualite: -2, enseignants: -2, acces: -2 },
  pointsPerRound: 60, gaugePoints: 2, balanceFloor: 40, balanceBonus: 100,
  fails: {
    budget: { title: 'Ministère en cessation de paiement', text: 'Les caisses sont vides : plus de quoi payer les enseignants ni les fournitures. Le gouvernement vous demande de démissionner.' },
    qualite: { title: 'Système éducatif en crise', text: 'Les élèves n’apprennent plus assez : les résultats s’effondrent et les familles perdent confiance dans l’école.' },
    enseignants: { title: 'Grève générale', text: 'Les enseignants se mettent en grève illimitée. Les écoles ferment et vous n’avez plus d’autre choix que de partir.' },
    acces: { title: 'Écoles désertées', text: 'Trop d’enfants ne vont plus à l’école. Le pays voit sa jeunesse décrocher en masse.' },
  },
  endings: [
    { min: 900, ending: { title: 'Ministre visionnaire', text: 'Des classes pleines, des enseignants motivés, un enseignement de qualité : votre passage a transformé l’école du pays.' } },
    { min: 750, ending: { title: 'Ministre respecté', text: 'Vous avez tenu le système éducatif avec sérieux. D’autres choix auraient pu faire de votre mandat une référence.' } },
  ],
  fallback: { title: 'Ministre en difficulté', text: 'Vous avez tenu jusqu’au bout, mais le système reste fragile. Une seule crise de plus aurait tout fait basculer.' },
};
