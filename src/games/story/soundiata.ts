import type { Story } from './engine';

// « Sur les traces de Soundiata » : le joueur incarne Soundiata Keïta, fondateur de l'empire du Mali (XIIIe siècle).
// Le récit suit l'épopée du Manden, transmise oralement par les griots (notamment dans la version de Djibril Tamsir Niane).
// Les notes distinguent ce qui relève de l'histoire établie de ce qui relève de la légende. À faire relire avant le lancement.
export const soundiataStory: Story = {
  slug: 'sur-les-traces-de-soundiata',
  title: 'Sur les traces de Soundiata',
  intro: 'Vous êtes Soundiata, le prince qui ne marchait pas. De l’enfance moquée à la bataille de Kirina, chaque choix façonne le destin du Manden. Gagnez du courage, de la sagesse et de l’honneur : ils débloquent de nouveaux chemins.',
  first: 'enfance',
  traits: [{ id: 'courage', label: 'Courage' }, { id: 'sagesse', label: 'Sagesse' }, { id: 'honneur', label: 'Honneur' }],
  scenes: {
    enfance: {
      title: 'Le prince qui ne marche pas',
      text: [
        'Vous êtes Soundiata, fils de Naré Maghan, roi du Manden, et de Sogolon, la « femme-buffle ». À sept ans, vous ne marchez toujours pas.',
        'Les enfants se moquent de vous, et Sassouma, la première épouse du roi, humilie votre mère. Sogolon pleure en silence. Que faites-vous ?',
      ],
      note: 'Selon l’épopée du Manden, transmise par les griots, Soundiata n’a pas marché pendant des années. C’est un récit légendaire, pas un fait historique établi.',
      choices: [
        { label: 'Demander au forgeron du roi des barres de fer pour vous relever', to: 'forge', points: 20, traits: { courage: 1 }, flags: ['forge'] },
        { label: 'Écouter le griot Balla Fasséké, qui vous enseigne l’histoire des rois', to: 'griot', points: 20, traits: { sagesse: 1 }, flags: ['griot'] },
        { label: 'Vous cacher pour échapper aux moqueries', to: 'fin_oubli', points: 0 },
      ],
    },
    forge: {
      title: 'Les barres de fer',
      text: [
        'Le forgeron fond pour vous de lourdes barres de fer. Vous vous agrippez à elles, serrez les dents… et le fer plie sous votre poids.',
        'La foule retient son souffle. Votre mère murmure une prière. Vous ne lâchez pas.',
      ],
      choices: [{ label: 'Rassembler toutes vos forces et vous dresser', to: 'debout', points: 10 }],
    },
    griot: {
      title: 'La mémoire du griot',
      text: [
        'Balla Fasséké, fils du griot de votre père, devient votre ami et votre mémoire. Il vous raconte les rois, les guerres, les alliances. Vous comprenez que la force d’un chef est aussi dans la parole.',
        'Un matin, vous sentez que vos jambes ont changé : le jour est venu de vous lever.',
      ],
      choices: [{ label: 'Vous mettre debout', to: 'debout', points: 10 }],
    },
    debout: {
      title: 'Soundiata se dresse',
      text: ['Vous vous dressez enfin. La foule crie, votre mère pleure de joie et Sassouma pâlit de colère.'],
      variants: [
        { flag: 'forge', text: 'Derrière vous, les barres de fer sont tordues : on raconte que vous les avez pliées comme des roseaux.' },
        { flag: 'griot', text: 'Balla Fasséké chante déjà vos louanges : « Le jeune prince est debout ! »' },
      ],
      note: 'La tradition ajoute que Soundiata aurait ensuite arraché un baobab pour offrir ses feuilles à sa mère. Il s’agit d’une image symbolique de sa force, répétée de griot en griot.',
      choices: [
        { label: 'Déraciner un baobab pour l’offrir à votre mère, preuve éclatante de votre force', to: 'menace', points: 15, traits: { courage: 1, honneur: 1 } },
        { label: 'Remercier votre mère et jurer de vous montrer digne du trône', to: 'menace', points: 15, traits: { honneur: 2 } },
      ],
    },
    menace: {
      title: 'L’ombre du palais',
      text: [
        'Naré Maghan meurt. Contre sa volonté, c’est votre demi-frère Dankaran Touman qui est couronné, sous l’influence de sa mère, Sassouma Bérété.',
        'Sassouma vous veut du mal, à vous et à votre mère. Des hommes rôdent autour de votre case, et votre vie est en danger.',
      ],
      choices: [
        { label: 'Suivre le conseil de Balla Fasséké : quitter la cour discrètement avant l’aube', to: 'route', points: 25, traits: { sagesse: 1 }, requires: { flag: 'griot' }, hint: 'Vous devez avoir écouté Balla Fasséké dans votre enfance.' },
        { label: 'Partir en exil avec votre mère, votre frère et votre sœur', to: 'route', points: 15, traits: { honneur: 1 } },
        { label: 'Rester à la cour et défier publiquement Dankaran', to: 'fin_prison', points: 0 },
      ],
    },
    route: {
      title: 'Les chemins de l’exil',
      text: [
        'Vous traversez des royaumes, de ville en ville, toujours un pas devant vos ennemis. La route est dure : la faim, la soif, le mépris de certains hôtes.',
        'Un soir, votre famille n’a presque plus rien à manger. Que faites-vous ?',
      ],
      choices: [
        { label: 'Chasser dans la brousse avec votre arc pour nourrir les vôtres', to: 'mema_arrivee', points: 15, traits: { courage: 1 } },
        { label: 'Offrir vos services aux habitants du village, en échange d’un repas', to: 'mema_arrivee', points: 15, traits: { sagesse: 1 } },
        { label: 'Mendier auprès des voyageurs fortunés', to: 'mema_arrivee', points: 5 },
      ],
    },
    mema_arrivee: {
      title: 'Le roi de Mema',
      text: [
        'Après des années d’errance, vous arrivez à Mema. Son roi vous accueille avec les honneurs dus à un prince et vous traite comme un fils.',
        'Il vous offre une place à sa cour. Comment la saisir ?',
      ],
      note: 'Selon l’épopée, c’est à Mema que Soundiata achève sa formation de chef. Le royaume de Mema est cité dans plusieurs versions de l’épopée.',
      choices: [
        { label: 'Accepter le commandement d’une partie de son armée', to: 'appel', points: 20, traits: { courage: 1 }, flags: ['mema'] },
        { label: 'Rester à la cour pour apprendre l’art de gouverner', to: 'appel', points: 20, traits: { sagesse: 1 }, flags: ['mema'] },
      ],
    },
    appel: {
      title: 'L’appel du Manden',
      text: [
        'Un jour, des messagers venus du Manden vous cherchent. Le redoutable roi du Sosso, Soumaoro Kanté, a conquis votre pays. Dankaran s’est enfui, et le griot Balla Fasséké est retenu à la cour de Soumaoro.',
        '« Reviens, Soundiata, disent les anciens. Le Manden a besoin de toi. »',
      ],
      choices: [
        { label: 'Rassembler d’abord des alliés avant de repartir', to: 'alliances', points: 25, traits: { sagesse: 1 } },
        { label: 'Rentrer sans attendre avec quelques cavaliers', to: 'retour_rapide', points: 5, traits: { courage: 1 } },
        { label: 'Refuser : vous vous trouvez bien à Mema', to: 'fin_exil', points: 0 },
      ],
    },
    retour_rapide: {
      title: 'Trop tôt',
      text: [
        'Vous galopez vers le Manden avec une petite troupe. Mais l’armée de Soumaoro est immense, et ses sortilèges terrorisent vos hommes.',
        'Du haut d’une colline, vous contemplez les feux de camp ennemis : bien trop nombreux.',
      ],
      choices: [
        { label: 'Reconnaître votre erreur, reculer et rassembler des alliés', to: 'alliances', points: 15, traits: { sagesse: 1, honneur: 1 } },
        { label: 'Attaquer quand même, au nom de l’honneur', to: 'fin_defaite', points: 0 },
      ],
    },
    alliances: {
      title: 'Rassembler les forces',
      text: [
        'Le roi de Mema vous prête une puissante cavalerie, et d’autres chefs de la région rejoignent votre cause. Pourtant, un homme manque encore : Fakoli Koroma, neveu de Soumaoro et redoutable forgeron, que le roi du Sosso a gravement offensé.',
        'Comment le convaincre ?',
      ],
      note: 'Dans l’épopée, Fakoli est l’un des grands chefs du Sosso qui se retourne contre Soumaoro et rejoint Soundiata. Son nom est resté dans la tradition mandingue.',
      choices: [
        { label: 'Lui rappeler vos exploits et l’inviter à rejoindre le futur vainqueur', to: 'secret', points: 25, traits: { honneur: 1 }, flags: ['fakoli'], requires: { trait: ['courage', 2] }, hint: 'Il faut avoir prouvé votre courage (2 points).' },
        { label: 'Envoyer un émissaire négocier avec Fakoli, avec respect', to: 'secret', points: 25, traits: { sagesse: 1 }, flags: ['fakoli'] },
        { label: 'Vous passer de lui : votre armée suffira', to: 'secret', points: 5, traits: { courage: 1 } },
      ],
    },
    secret: {
      title: 'Le secret de Soumaoro',
      text: [
        'Votre sœur Nana Triban, mariée de force à Soumaoro, vous fait passer un message : elle a découvert le secret de la force du roi du Sosso. Il paraît invulnérable… sauf face à une arme très particulière.',
        'Selon l’épopée, il redoute l’éperon d’un coq blanc. Comment agissez-vous ?',
      ],
      choices: [
        { label: 'Faire confiance à votre sœur et faire forger une flèche à l’éperon de coq blanc', to: 'kirina', points: 25, traits: { sagesse: 1 }, flags: ['secret'] },
        { label: 'Vérifier l’information auprès des anciens avant de décider', to: 'kirina', points: 15, traits: { sagesse: 1 }, flags: ['secret'] },
        { label: 'Ignorer ces rumeurs et vous fier à la force des armes', to: 'kirina', points: 5, traits: { courage: 1 } },
      ],
    },
    kirina: {
      title: 'La bataille de Kirina',
      text: [
        'Vers 1235, la plaine de Kirina voit s’affronter deux immenses armées. Soumaoro, couvert de talismans, domine le champ de bataille.',
        'Votre cavalerie attend votre signal. C’est maintenant que tout se joue.',
      ],
      note: 'La bataille de Kirina (vers 1235) est un événement historique majeur : elle marque la naissance de l’empire du Mali. Les détails du combat, eux, relèvent de la légende.',
      choices: [
        { label: 'Viser Soumaoro avec la flèche à l’éperon de coq blanc', to: 'victoire', points: 30, requires: { flag: 'secret' }, hint: 'Il faut avoir découvert le secret de Soumaoro.' },
        { label: 'Lancer Fakoli et sa cavalerie sur le flanc de l’armée du Sosso', to: 'victoire_cher', points: 25, requires: { flag: 'fakoli' }, hint: 'Il faut avoir rallié Fakoli à votre cause.' },
        { label: 'Charger de front, sans plan, en comptant sur votre seul courage', to: 'fin_defaite', points: 0 },
      ],
    },
    victoire: {
      title: 'La flèche du destin',
      text: ['Votre flèche file droit. Touché, Soumaoro vacille : son pouvoir s’évanouit et il s’enfuit vers les montagnes. L’armée du Sosso se disperse.'],
      choices: [{ label: 'Entrer dans le Manden en vainqueur', to: 'triomphe', points: 10 }],
    },
    victoire_cher: {
      title: 'Une victoire coûteuse',
      text: ['La charge de Fakoli brise les lignes du Sosso. La bataille est longue et sanglante, mais l’ennemi cède. Soumaoro disparaît dans la brousse, sans que l’on sache s’il est vaincu ou en fuite.'],
      choices: [{ label: 'Entrer dans le Manden en vainqueur', to: 'triomphe', points: 5 }],
    },
    triomphe: {
      title: 'Le Manden est libre',
      text: [
        'Les chefs et les peuples vous acclament. Dankaran Touman, votre demi-frère, est revenu de son exil, honteux.',
        'Que faites-vous des ennemis d’hier ?',
      ],
      choices: [
        { label: 'Pardonner à votre demi-frère et lui confier une province', to: 'charte', points: 25, traits: { honneur: 2 }, flags: ['pardon'] },
        { label: 'Punir sévèrement ceux qui ont trahi le Manden', to: 'charte', points: 10, traits: { courage: 1 } },
      ],
    },
    charte: {
      title: 'Bâtir un empire',
      text: [
        'Une assemblée immense se réunit : des peuples nombreux attendent vos paroles. Il faut maintenant bâtir quelque chose de durable.',
        'Que proposez-vous aux chefs rassemblés ?',
      ],
      note: 'Selon la tradition, une grande assemblée à Kouroukan Fouga, vers 1236, aurait proclamé la « Charte du Manden », texte oral inscrit par l’UNESCO au patrimoine culturel immatériel de l’humanité en 2009.',
      choices: [
        { label: 'Proclamer une charte pour tous : paix, entraide, respect de la vie et règles communes', to: 'fin_charte', points: 40, requires: { trait: ['sagesse', 3] }, hint: 'Il faut avoir acquis assez de sagesse (3 points).' },
        { label: 'Proposer quelques règles simples puis rentrer chez vous', to: 'fin_charte_simple', points: 20 },
        { label: 'Vous proclamer empereur et seul maître de toutes les terres', to: 'fin_empereur', points: 10 },
      ],
    },
    fin_oubli: {
      title: 'Dans l’ombre',
      text: ['Vous restez caché. Les années passent, les moqueries s’estompent… et avec elles toute chance de devenir celui que le Manden attendait.', 'L’histoire s’écrit sans vous.'],
      ending: { kind: 'bad', title: 'Un destin oublié', bonus: 0 },
    },
    fin_prison: {
      title: 'Un défi trop tôt',
      text: ['Face à Dankaran et à sa cour, votre défi tombe à plat. On vous enferme avant même que vous ayez pu réunir des partisans.', 'Le Manden attendra un autre héros.'],
      ending: { kind: 'bad', title: 'Prisonnier du palais', bonus: 0 },
    },
    fin_exil: {
      title: 'La vie à Mema',
      text: ['Vous choisissez le confort de Mema. Le Manden reste sous la domination de Soumaoro pendant de longues années.', 'On dira que le fils de la femme-buffle n’a pas répondu à l’appel de son peuple.'],
      ending: { kind: 'bad', title: 'L’appel ignoré', bonus: 0 },
    },
    fin_defaite: {
      title: 'La défaite',
      text: ['Votre charge, courageuse mais mal préparée, se brise sur les lignes du Sosso. Beaucoup de vos hommes tombent et vous devez fuir.', 'Il faudra des années, et d’autres choix, pour reprendre le combat.'],
      ending: { kind: 'bad', title: 'Courage sans stratégie', bonus: 0 },
    },
    fin_empereur: {
      title: 'Le maître seul',
      text: ['Vous vous faites proclamer empereur, sans partager le pouvoir. Le Manden est uni, mais par la contrainte.', 'Des chefs murmurent, et l’histoire retiendra surtout la force de votre armée.'],
      ending: { kind: 'neutral', title: 'Un empire par la force', bonus: 60 },
    },
    fin_charte_simple: {
      title: 'Quelques règles, une paix fragile',
      text: ['Vos règles simples apaisent les tensions. Le pays retrouve la paix, mais sans institutions solides : la prochaine génération devra tout reconstruire.', 'On vous honore comme un libérateur.'],
      ending: { kind: 'good', title: 'Le libérateur du Manden', bonus: 120 },
    },
    fin_charte: {
      title: 'La charte du Manden',
      text: ['Devant les chefs rassemblés, vous énoncez des règles pour tous : la paix entre les peuples, l’entraide, le respect de la vie et de chacun. Les griots les retiennent et les transmettent de génération en génération.', 'Votre nom ne sera pas seulement celui d’un vainqueur : ce sera celui du fondateur d’une civilisation.'],
      ending: { kind: 'good', title: 'Le fondateur de l’empire du Mali', bonus: 220 },
    },
  },
};
