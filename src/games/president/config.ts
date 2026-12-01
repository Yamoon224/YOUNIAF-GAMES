import type { SimConfig } from '../sim/engine';

export const presidentConfig: SimConfig = {
  slug: 'president-mon-pays-mes-regles',
  rounds: 10, // 10 semestres = un mandat de 5 ans
  gauges: ['eco', 'social', 'pop', 'stab'],
  labels: { eco: 'Économie', social: 'Social', pop: 'Popularité', stab: 'Stabilité' },
  start: 50,
  // Inflation et dette, besoins qui grandissent, usure du pouvoir, tensions qui montent.
  drift: { eco: -3, social: -2, pop: -2, stab: -1 },
  pointsPerRound: 60, gaugePoints: 2, balanceFloor: 40, balanceBonus: 100,
  fails: {
    eco: { title: 'Banqueroute', text: 'Les caisses de l’État sont vides : plus de quoi payer les fonctionnaires ni les créanciers. Votre gouvernement tombe.' },
    social: { title: 'Effondrement social', text: 'Hôpitaux, écoles et services publics s’effondrent. Le pays est paralysé par la colère et la détresse.' },
    pop: { title: 'Rejet populaire', text: 'La population ne vous soutient plus. Face à la rue, vous n’avez d’autre choix que de quitter le pouvoir.' },
    stab: { title: 'Chaos institutionnel', text: 'Les institutions se délitent et le pouvoir vous échappe. Le pays bascule dans l’incertitude.' },
  },
  endings: [
    { min: 900, ending: { title: 'Une présidence mémorable', text: 'Un pays plus solide, des citoyens entendus, des institutions respectées : vous avez su gouverner en équilibre.' } },
    { min: 750, ending: { title: 'Un mandat honorable', text: 'Vous avez tenu le cap dans la tempête. D’autres arbitrages auraient pu faire de ce mandat un grand mandat.' } },
  ],
  fallback: { title: 'Un mandat difficile', text: 'Vous êtes allé au bout, mais le pays reste fragile. Une seule crise de plus aurait pu tout faire basculer.' },
};
