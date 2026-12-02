import type { Story } from './engine';

// « Le Secret de Tombouctou » : enquête dans la cité savante, vers 1590. Le « Livre des étoiles et des eaux » est imaginaire ;
// le décor (mosquées-universités, caravanes de sel, arrivée de l'armée de 1591) est historique. À faire relire avant le lancement.
export const tombouctouStory: Story = {
  slug: 'le-secret-de-tombouctou',
  title: 'Le Secret de Tombouctou',
  intro: 'Tombouctou, vers 1590. Jeune apprenti copiste, vous partez sur la piste d’un manuscrit légendaire. Mais le temps presse : une armée approche. Gagnez la confiance des habitants, trouvez les indices et résolvez les énigmes avant qu’il ne soit trop tard.',
  first: 'arrivee',
  traits: [
    { id: 'jours', label: 'Jours avant l’armée', start: 10 },
    { id: 'savoir', label: 'Savoir' },
    { id: 'confiance', label: 'Confiance' },
    { id: 'prudence', label: 'Prudence' },
  ],
  scenes: {
    arrivee: {
      title: 'La cité des savants',
      text: [
        'Tombouctou, vers 1590. Vous avez seize ans et vous arrivez à la cité des savants, après des semaines de caravane. Un maître copiste, vieil ami de votre famille, vous prend comme apprenti.',
        'Dès le premier soir, on vous parle d’un manuscrit légendaire : « Le Livre des étoiles et des eaux », cherché par tous les savants et jamais retrouvé. Son dernier gardien l’aurait caché avant de mourir.',
      ],
      note: 'Ce livre est imaginaire. Mais Tombouctou a réellement conservé des milliers de manuscrits d’astronomie, de droit, de médecine, d’histoire et de poésie.',
      choices: [
        { label: 'Questionner les marchands sur la place du marché', to: 'marche', points: 15, traits: { savoir: 1 } },
        { label: 'Fouiller la bibliothèque de votre maître', to: 'biblio', points: 15, traits: { savoir: 1 } },
        { label: 'Laisser tomber : ce n’est sans doute qu’une rumeur', to: 'fin_rumeur', points: 0 },
      ],
    },
    marche: {
      title: 'Sel, or et livres',
      text: [
        'Au marché, le sel venu des mines de Taghaza, dans le nord du Sahara, est vendu en grandes plaques. Plus loin, on échange de l’or du Sud, des tissus, des livres.',
        'Un vieux marchand de sel baisse la voix : « Le dernier gardien du livre achetait de la gomme d’acacia pour fabriquer son encre. Il vivait près de la mosquée de Sidi Yahya… »',
      ],
      note: 'Les caravanes de chameaux apportaient le sel du Nord et repartaient chargées d’or et d’autres produits. Tombouctou était un carrefour commercial autant qu’intellectuel.',
      choices: [
        { label: 'Remercier le vieux marchand en lui offrant du thé et en l’écoutant jusqu’au bout', to: 'sankore', points: 20, traits: { confiance: 1 }, flags: ['indice_quartier'] },
        { label: 'Le presser de questions pour gagner du temps', to: 'sankore', points: 5, traits: { jours: -1 } },
      ],
    },
    biblio: {
      title: 'La bibliothèque de votre maître',
      text: [
        'Dans la bibliothèque de votre maître, des milliers de pages sentent la poussière et l’encre. Entre deux volumes, vous trouvez une note en marge, d’une écriture ancienne :',
        '« Là où prie la mosquée de Sidi Yahya, le gardien dormira auprès du savoir. »',
      ],
      choices: [
        { label: 'Recopier la note soigneusement et la remettre à sa place', to: 'sankore', points: 20, traits: { savoir: 1, prudence: 1 }, flags: ['indice_marge'] },
        { label: 'Emporter la page pour la montrer à tout le monde', to: 'sankore', points: 5, traits: { prudence: -1 } },
      ],
    },
    sankore: {
      title: 'Les trois mosquées',
      text: [
        'Vous vous rendez à Sankoré, l’une des trois grandes mosquées-universités de la ville, avec Djinguereber et Sidi Yahya. Une savante vous reçoit.',
        '« Si tu cherches le livre, dit-elle, dis-moi dans laquelle des trois mosquées vivait le dernier gardien. »',
      ],
      variants: [
        { flag: 'indice_quartier', text: 'Vous repensez aux paroles du marchand de sel : « Il vivait près de la mosquée de… »' },
        { flag: 'indice_marge', text: 'Vous repensez à la note retrouvée dans la bibliothèque : « Là où prie la mosquée de… »' },
      ],
      note: 'Sankoré, Djinguereber et Sidi Yahya formaient le cœur intellectuel de Tombouctou. On y enseignait la religion, le droit, la grammaire, l’astronomie et la médecine.',
      choices: [
        { label: 'Sidi Yahya', to: 'sidi_yahya', points: 25 },
        { label: 'Djinguereber', to: 'sidi_yahya', points: 0, traits: { jours: -2 }, flags: ['egare'] },
        { label: 'Sankoré, ici même', to: 'sidi_yahya', points: 0, traits: { jours: -2 }, flags: ['egare'] },
      ],
    },
    sidi_yahya: {
      title: 'Près de Sidi Yahya',
      text: [
        'Près de Sidi Yahya, les maisons de terre serrées abritent des familles de copistes. L’une d’elles garde visiblement un lourd secret : on vous regarde avec méfiance.',
      ],
      variants: [{ flag: 'egare', text: 'Vous avez perdu deux jours à chercher au mauvais endroit : le temps presse.' }],
      choices: [
        { label: 'Saluer les anciens, accepter le thé et parler de votre propre famille avant de poser la moindre question', to: 'maison', points: 25, traits: { confiance: 2, jours: -1 } },
        { label: 'Demander tout de suite à voir la malle du gardien', to: 'refus', points: 0, traits: { confiance: -1 } },
      ],
    },
    refus: {
      title: 'La porte fermée',
      text: ['La porte se ferme. On vous dit que vous vous trompez de maison. Il vous faudra revenir, avec des excuses sincères, pour gagner la confiance de la famille.'],
      choices: [{ label: 'Revenir le lendemain, présenter vos excuses et écouter', to: 'maison', points: 5, traits: { confiance: 1, jours: -2 } }],
    },
    maison: {
      title: 'La malle du gardien',
      text: [
        'La famille vous conduit dans une cour intérieure. Sous une natte, une malle de bois est fermée par une serrure à énigme : trois leviers, trois réponses à trouver.',
        'Une première phrase est gravée sur la plaque : « Je noircis les pages, mais je suis lié par la gomme d’un arbre du Sahel. Lequel ? »',
      ],
      note: 'Les encres des copistes de Tombouctou étaient fabriquées à partir de suie ou de végétaux, liées par de la gomme extraite d’arbres sahéliens comme l’acacia.',
      choices: [
        { label: 'L’acacia', to: 'malle2', points: 20, traits: { savoir: 1 } },
        { label: 'Le baobab', to: 'malle2', points: 0, traits: { jours: -1 }, flags: ['rate1'] },
        { label: 'Le karité', to: 'malle2', points: 0, traits: { jours: -1 }, flags: ['rate1'] },
      ],
    },
    malle2: {
      title: 'Deuxième levier',
      text: [
        'Une deuxième phrase apparaît : « Les caravanes qui m’apportent l’or du Sud rapportent aussi, du Nord, un trésor blanc et lourd. Lequel ? »',
      ],
      variants: [{ flag: 'rate1', text: 'La serrure a résisté un jour entier avant de céder : il a fallu l’aide d’un forgeron.' }],
      choices: [
        { label: 'Le sel', to: 'malle3', points: 20, traits: { savoir: 1 } },
        { label: 'L’ivoire', to: 'malle3', points: 0, traits: { jours: -1 }, flags: ['rate2'] },
        { label: 'Le coton', to: 'malle3', points: 0, traits: { jours: -1 }, flags: ['rate2'] },
      ],
    },
    malle3: {
      title: 'Troisième levier',
      text: [
        'Dernière énigme : « Quel grand empire, gouverné par un souverain appelé askia, a fait de Tombouctou un foyer de savoir au XVIe siècle ? »',
      ],
      variants: [{ flag: 'rate2', text: 'La serrure a de nouveau résisté une journée avant de céder.' }],
      note: 'L’empire songhaï, dont la capitale était Gao, a étendu son autorité sur Tombouctou. Ses souverains, comme Askia Mohammed (fin du XVe siècle), ont encouragé les savants et les écoles.',
      choices: [
        { label: 'L’empire songhaï', to: 'manuscrit', points: 20, traits: { savoir: 1 } },
        { label: 'L’empire du Mali', to: 'manuscrit', points: 0, traits: { jours: -1 }, flags: ['rate3'] },
        { label: 'L’empire du Ghana', to: 'manuscrit', points: 0, traits: { jours: -1 }, flags: ['rate3'] },
      ],
    },
    manuscrit: {
      title: 'Le Livre des étoiles et des eaux',
      text: [
        'La malle s’ouvre dans un souffle de poussière et d’encens. Un livre épais, relié de cuir, s’offre à vous : « Le Livre des étoiles et des eaux ». Il parle des astres pour les saisons, des crues du fleuve et des soins du corps.',
        'Mais une rumeur effraie la ville : une armée venue du Nord, équipée d’armes à feu, approche. On dit qu’elle veut prendre l’or et les savants.',
        'Que faites-vous du livre ?',
      ],
      variants: [{ flag: 'rate3', text: 'La dernière serrure a cédé après une journée de plus. Chaque jour compte désormais.' }],
      note: 'En 1591, une armée marocaine venue du Nord, équipée d’armes à feu, a vaincu les Songhaï à Tondibi puis pris le contrôle de la région. Plusieurs savants de Tombouctou furent emmenés loin de la ville, et de nombreuses familles cachèrent leurs manuscrits pour les protéger.',
      choices: [
        { label: 'Faire copier le livre en plusieurs exemplaires avec votre maître et en confier un à chaque famille de copistes', to: 'fin_copies', points: 40, requires: { trait: ['jours', 4] }, hint: 'Il faut encore au moins 4 jours avant l’arrivée de l’armée.' },
        { label: 'Confier le livre à la famille de Sidi Yahya, qui le cachera dans sa bibliothèque secrète', to: 'fin_famille', points: 30, requires: { trait: ['confiance', 2] }, hint: 'Il faut avoir gagné la confiance de la famille (2 points).' },
        { label: 'Emporter le livre dans le désert avec une caravane de confiance et l’enterrer', to: 'fin_desert', points: 20 },
        { label: 'Présenter le livre aux nouveaux maîtres en espérant leur protection', to: 'fin_perdu', points: 0 },
      ],
    },
    fin_rumeur: {
      title: 'Une simple rumeur',
      text: ['Vous haussez les épaules. Les semaines passent, vous apprenez le métier de copiste, et l’histoire du livre s’éteint comme tant d’autres rumeurs.', 'Quelques années plus tard, vous apprendrez qu’une armée est arrivée et que beaucoup de manuscrits ont disparu.'],
      ending: { kind: 'bad', title: 'Le secret enfoui', bonus: 0 },
    },
    fin_perdu: {
      title: 'Les nouveaux maîtres',
      text: ['Les nouveaux maîtres admirent le livre… puis l’emportent. Il quitte la ville dans un coffre, loin de ceux qui pouvaient le lire et le comprendre.', 'Vous n’en entendrez plus jamais parler.'],
      ending: { kind: 'bad', title: 'Un trésor emporté', bonus: 0 },
    },
    fin_desert: {
      title: 'Sous le sable',
      text: ['La caravane vous conduit loin, à l’abri des regards. Vous enterrez le livre dans une jarre scellée, en notant son emplacement dans la mémoire de quelques personnes de confiance.', 'Il survivra peut-être. Mais il dormira longtemps, loin de ceux qui voudraient l’étudier.'],
      ending: { kind: 'neutral', title: 'Le livre caché', bonus: 80 },
    },
    fin_famille: {
      title: 'La bibliothèque secrète',
      text: ['La famille de Sidi Yahya dissimule le livre dans une cache aménagée au fond de sa bibliothèque, au milieu de milliers d’autres volumes. Les envahisseurs ne le trouveront pas.', 'Des générations plus tard, on le consultera encore, et on racontera comment vous l’avez confié à ceux qui savaient le protéger.'],
      ending: { kind: 'good', title: 'Le gardien de confiance', bonus: 140 },
    },
    fin_copies: {
      title: 'Cent plumes pour un livre',
      text: ['Avec votre maître et des copistes de toute la ville, vous recopiez le livre jour et nuit. Chaque famille en cache un exemplaire dans sa maison : même si l’un est perdu, les autres survivront.', 'Le savoir de Tombouctou ne tient plus à un seul objet : il est partout, dans les mains de ceux qui l’aiment. Votre nom restera attaché à cette sauvegarde.'],
      ending: { kind: 'good', title: 'Le savoir sauvé', bonus: 220 },
    },
  },
};
