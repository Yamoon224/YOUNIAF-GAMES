import type { SimConfig } from '../sim/engine';

export const labelConfig: SimConfig = {
  slug: 'mon-label-musical',
  rounds: 10, // 10 mois
  gauges: ['cash', 'buzz', 'artistes', 'qualite'],
  labels: { cash: 'Trésorerie', buzz: 'Notoriété', artistes: 'Confiance des artistes', qualite: 'Qualité artistique' },
  start: 50,
  // Les coûts s'accumulent, le public oublie vite, les artistes veulent des preuves, les goûts évoluent.
  drift: { cash: -3, buzz: -4, artistes: -1, qualite: -1 },
  pointsPerRound: 60, gaugePoints: 2, balanceFloor: 40, balanceBonus: 100,
  fails: {
    cash: { title: 'Label en faillite', text: 'Les caisses sont vides : plus de quoi payer le studio, les clips ni les artistes. Le label ferme ses portes.' },
    buzz: { title: 'Label oublié', text: 'Le public ne parle plus de vous. Sans notoriété, plus personne n’écoute vos artistes.' },
    artistes: { title: 'Artistes partis', text: 'Vos artistes vous ont quitté pour d’autres labels. Un label sans artistes n’existe plus.' },
    qualite: { title: 'Réputation artistique perdue', text: 'Vos sorties n’ont plus rien de marquant. Le public et la critique vous tournent le dos.' },
  },
  endings: [
    { min: 900, ending: { title: 'Label de légende', text: 'Des artistes épanouis, des tubes qui durent et des finances saines : votre maison de disques fait référence.' } },
    { min: 750, ending: { title: 'Label respecté', text: 'Vous avez construit un label solide. Quelques arbitrages différents l’auraient fait entrer dans la légende.' } },
  ],
  fallback: { title: 'Label fragile', text: 'Le label tient, mais il reste vulnérable. Un seul faux pas pourrait tout faire basculer.' },
};
