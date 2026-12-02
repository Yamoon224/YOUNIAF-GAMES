import type { SimConfig } from '../sim/engine';

export const selectionneurConfig: SimConfig = {
  slug: 'selectionneur-national',
  rounds: 10, // 10 matchs, des qualifications au grand tournoi
  gauges: ['forme', 'cohesion', 'federation', 'supporters'],
  labels: { forme: 'Forme physique', cohesion: 'Cohésion du groupe', federation: 'Confiance de la fédération', supporters: 'Soutien des supporters' },
  start: 50,
  // Paliers de fin plus bas que les autres jeux (760 / 680) : l'érosion forte de ce jeu plafonne les scores autour de 800.
  // Fatigue des matchs, jalousies dans le vestiaire, patience des dirigeants, exigence des supporters.
  drift: { forme: -5, cohesion: -5, federation: -4, supporters: -4 },
  pointsPerRound: 60, gaugePoints: 2, balanceFloor: 40, balanceBonus: 100,
  fails: {
    forme: { title: 'Équipe à bout de souffle', text: 'Les joueurs sont épuisés et se blessent les uns après les autres. Impossible d’aligner une équipe compétitive.' },
    cohesion: { title: 'Vestiaire en guerre', text: 'Les clans et les rancœurs ont gagné le groupe. Plus personne ne joue pour l’équipe.' },
    federation: { title: 'Limogé par la fédération', text: 'Les dirigeants ont perdu confiance : on vous remercie, avec effet immédiat.' },
    supporters: { title: 'Les supporters se retournent contre vous', text: 'Les tribunes sifflent et réclament votre départ. La pression devient insoutenable.' },
  },
  endings: [
    { min: 760, ending: { title: 'Sélectionneur légendaire', text: 'Un groupe soudé, des jambes fraîches, des dirigeants confiants et des tribunes en feu : votre nom restera dans l’histoire de la sélection.' } },
    { min: 680, ending: { title: 'Sélectionneur respecté', text: 'Vous avez mené l’équipe avec sérieux. Quelques choix différents auraient pu la mener encore plus haut.' } },
  ],
  fallback: { title: 'Sélectionneur sous pression', text: 'Vous êtes allé au bout, mais l’équilibre reste fragile. Une défaite de plus et tout basculait.' },
};
