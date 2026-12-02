import type { RawQuestion } from '../engine';

// Banque « Dis bonjour ! » : salutations et formules de politesse. Les mots sont rattachés à une langue, jamais à un seul peuple ou pays.
// À faire relire (idéalement par des locuteurs) avant le lancement. d : 1 = facile, 2 = moyen, 3 = difficile.
export const bonjourBank: RawQuestion[] = [
  // ---------- Faciles ----------
  { d: 1, q: 'Dans quelle langue dit-on « Jambo » pour saluer ?', a: 'Le swahili', w: ['Le wolof', 'Le zoulou', 'Le haoussa'] },
  { d: 1, q: 'Que signifie « Akwaaba », que l’on entend notamment au Ghana ?', a: 'Bienvenue', w: ['Merci', 'Au revoir', 'Bonne nuit'] },
  { d: 1, q: 'Que signifie « Karibu » en swahili ?', a: 'Bienvenue', w: ['Merci', 'Au revoir', 'Excusez-moi'] },
  { d: 1, q: 'Que signifie « Asante » en swahili ?', a: 'Merci', w: ['Bienvenue', 'Bonjour', 'S’il vous plaît'] },
  { d: 1, q: 'Que signifie « Salam aleykoum », salutation très répandue en Afrique du Nord et de l’Ouest ?', a: 'Que la paix soit sur vous', w: ['Bonne chance', 'Bon voyage', 'Bon appétit'] },
  { d: 1, q: 'Dans quelle langue dit-on « Marhaba » pour dire bonjour ou bienvenue ?', a: 'L’arabe', w: ['Le swahili', 'Le wolof', 'Le zoulou'] },
  { d: 1, q: 'Dans quelle langue dit-on « Mbote » pour dire bonjour ?', a: 'Le lingala', w: ['Le swahili', 'Le zoulou', 'Le haoussa'] },
  { d: 1, q: 'Que signifie l’expression swahili « Hakuna matata » ?', a: 'Pas de souci', w: ['À bientôt', 'Bonne chance', 'Bon voyage'] },
  { d: 1, q: 'Dans quelle langue dit-on « Dankie » pour remercier ?', a: 'L’afrikaans', w: ['Le swahili', 'Le zoulou', 'Le lingala'] },
  { d: 1, q: 'Comment dit-on « au revoir » en swahili ?', a: 'Kwaheri', w: ['Karibu', 'Asante', 'Jambo'] },
  { d: 1, q: 'Comment dit-on « merci » en arabe ?', a: 'Choukran', w: ['Asante', 'Jërëjëf', 'Enkosi'] },
  { d: 1, q: 'Comment dit-on « oui » en swahili ?', a: 'Ndiyo', w: ['Hapana', 'Karibu', 'Asante'] },
  { d: 1, q: 'Comment dit-on « non » en swahili ?', a: 'Hapana', w: ['Ndiyo', 'Karibu', 'Kwaheri'] },
  { d: 1, q: 'Quelle langue sert de langue commune dans une grande partie de l’Afrique de l’Est et dans laquelle on dit « Jambo » ?', a: 'Le swahili', w: ['Le lingala', 'Le haoussa', 'L’amharique'] },

  // ---------- Moyens ----------
  { d: 2, q: 'Dans quelle langue dit-on « Sawubona », littéralement « je te vois », pour saluer ?', a: 'Le zoulou', w: ['Le wolof', 'Le swahili', 'Le haoussa'] },
  { d: 2, q: 'Dans quelle langue dit-on « Molo » pour dire bonjour ?', a: 'Le xhosa', w: ['Le swahili', 'Le wolof', 'Le lingala'] },
  { d: 2, q: 'Dans quelle langue dit-on « Ndewo » pour saluer ?', a: 'L’igbo', w: ['Le yoruba', 'Le haoussa', 'Le twi'] },
  { d: 2, q: 'Dans quelle langue dit-on « Sannu » pour saluer ?', a: 'Le haoussa', w: ['L’igbo', 'Le yoruba', 'Le wolof'] },
  { d: 2, q: 'Dans quelle langue dit-on « Bawo ni » pour saluer ?', a: 'Le yoruba', w: ['L’igbo', 'Le haoussa', 'Le twi'] },
  { d: 2, q: 'Que signifie « Habari ? » en swahili ?', a: 'Quelles nouvelles ?', w: ['Où vas-tu ?', 'Comment t’appelles-tu ?', 'As-tu faim ?'] },
  { d: 2, q: 'Dans quelle langue demande-t-on « Nanga def ? » pour dire « comment ça va ? »', a: 'Le wolof', w: ['Le lingala', 'Le swahili', 'Le zoulou'] },
  { d: 2, q: 'Dans quelle langue, parlée notamment par les Berbères, dit-on « Azul » pour saluer ?', a: 'Le tamazight', w: ['Le wolof', 'Le haoussa', 'Le swahili'] },
  { d: 2, q: 'Dans quelle langue dit-on « Muraho » pour dire bonjour ?', a: 'Le kinyarwanda', w: ['Le swahili', 'Le lingala', 'Le zoulou'] },
  { d: 2, q: 'Dans quelle langue, parlée à Madagascar, dit-on « Manao ahoana » pour saluer ?', a: 'Le malgache', w: ['Le swahili', 'Le comorien', 'Le zoulou'] },
  { d: 2, q: 'Dans quelle langue d’Éthiopie dit-on « Selam » pour saluer ?', a: 'L’amharique', w: ['Le swahili', 'Le haoussa', 'Le lingala'] },
  { d: 2, q: 'Dans quelle langue dit-on « Dumela » pour saluer ?', a: 'Le setswana', w: ['Le wolof', 'Le lingala', 'Le haoussa'] },
  { d: 2, q: 'Que signifie « Ngiyabonga », en zoulou ?', a: 'Merci', w: ['Bonjour', 'Bienvenue', 'Au revoir'] },
  { d: 2, q: 'Que signifie « Enkosi », en xhosa ?', a: 'Merci', w: ['Bonjour', 'Bienvenue', 'Au revoir'] },
  { d: 2, q: 'Dans quelle langue dit-on « Na gode » pour remercier ?', a: 'Le haoussa', w: ['L’igbo', 'Le wolof', 'Le zoulou'] },
  { d: 2, q: 'Dans quelle langue dit-on « Imela » pour remercier ?', a: 'L’igbo', w: ['Le haoussa', 'Le wolof', 'Le zoulou'] },
  { d: 2, q: 'Que signifie « Sawubona », que l’on dit en zoulou pour saluer ?', a: 'Je te vois', w: ['Je t’attends', 'Je te suis', 'Je t’appelle'] },

  // ---------- Difficiles ----------
  { d: 3, q: 'Dans quelle langue dit-on « Medaase » pour remercier ?', a: 'Le twi', w: ['Le yoruba', 'Le haoussa', 'Le zoulou'] },
  { d: 3, q: 'Dans quelle langue dit-on « Jërëjëf » pour remercier ?', a: 'Le wolof', w: ['Le twi', 'Le lingala', 'Le haoussa'] },
  { d: 3, q: 'Dans quelle langue d’Ouganda dit-on « Webale » pour remercier ?', a: 'Le luganda', w: ['Le swahili', 'Le kinyarwanda', 'Le zoulou'] },
  { d: 3, q: 'Dans quelle langue dit-on « I ni ce » pour saluer ?', a: 'Le bambara', w: ['Le wolof', 'Le twi', 'Le haoussa'] },
  { d: 3, q: 'Dans quelle langue dit-on « Ekaabo » pour souhaiter la bienvenue ?', a: 'Le yoruba', w: ['L’igbo', 'Le haoussa', 'Le twi'] },
  { d: 3, q: 'En swahili, que dit-on en criant « Hodi ! » devant une maison ?', a: 'On demande la permission d’entrer', w: ['On annonce son départ', 'On remercie son hôte', 'On souhaite une bonne nuit'] },
  { d: 3, q: 'Dans quelle langue dit-on « Tenayistilign » pour saluer avec respect ?', a: 'L’amharique', w: ['Le swahili', 'Le haoussa', 'Le lingala'] },
  { d: 3, q: 'Dans quelle langue dit-on « Dalal ak jàmm » pour souhaiter la bienvenue ?', a: 'Le wolof', w: ['Le bambara', 'Le lingala', 'Le swahili'] },
  { d: 3, q: 'Dans quelle langue demande-t-on « Kedu ? » pour dire « comment vas-tu ? »', a: 'L’igbo', w: ['Le yoruba', 'Le haoussa', 'Le twi'] },
  { d: 3, q: 'Dans quelle langue dit-on « Ina kwana ? » pour demander « as-tu bien dormi ? »', a: 'Le haoussa', w: ['L’igbo', 'Le yoruba', 'Le wolof'] },
  { d: 3, q: 'Dans quelle langue, parlée au Lesotho, dit-on « Lumela » pour saluer ?', a: 'Le sesotho', w: ['Le zoulou', 'Le xhosa', 'Le swahili'] },
  { d: 3, q: 'Dans quelle langue dit-on « Goeie môre » pour dire bonjour le matin ?', a: 'L’afrikaans', w: ['Le zoulou', 'Le xhosa', 'Le swahili'] },
  { d: 3, q: 'Que signifie « Medaase » en twi ?', a: 'Merci', w: ['Bonjour', 'Bienvenue', 'À demain'] },
  { d: 3, q: 'En swahili, quel mot dit-on à quelqu’un qui a un souci ou une peine, pour lui témoigner de la compassion ?', a: 'Pole', w: ['Karibu', 'Kwaheri', 'Hodi'] },
];
