import { BookOpen, Briefcase, Code2, Coins, Disc3, GraduationCap, Handshake, HeartHandshake, HeartPulse, Home, Landmark, Megaphone, Mic2, Music, PiggyBank, Rocket, Scale, School, Smile, Sprout, Star, TrendingUp, Trophy, Users, Wallet, Wheat } from 'lucide-react';
import { SimGame } from './SimGame';
import { ceoConfig } from '../ceo/config';
import { ceoScenarios } from '../ceo/scenarios';
import { presidentConfig } from '../president/config';
import { presidentScenarios } from '../president/scenarios';
import { maireConfig } from '../maire/config';
import { maireScenarios } from '../maire/scenarios';
import { fermeConfig } from '../ferme/config';
import { fermeScenarios } from '../ferme/scenarios';
import { startupConfig } from '../startup/config';
import { startupScenarios } from '../startup/scenarios';
import { labelConfig } from '../label/config';
import { labelScenarios } from '../label/scenarios';
import { educationConfig } from '../education/config';
import { educationScenarios } from '../education/scenarios';
import { selectionneurConfig } from '../selectionneur/config';
import { selectionneurScenarios } from '../selectionneur/scenarios';

// Une simulation par décisions = une configuration + une banque de dilemmes + une présentation.
// Pour en ajouter une : créer config.ts et scenarios.ts, l'ajouter ici, dans la route /jouer, dans playableSlugs et dans les règles de score.
export const CeoBossOuCatastrophe = () => <SimGame ui={{
  config: ceoConfig, bank: ceoScenarios, title: 'CEO : Boss ou Catastrophe ?', startLabel: 'Vous êtes aux commandes', roundWord: 'Trimestre', headerIcon: Briefcase,
  intro: 'Pendant 10 trimestres, vous dirigez l’entreprise. À chaque dilemme, trois choix : chacun a un coût et un bénéfice. Gardez en équilibre la trésorerie, la réputation, le moral des équipes et les clients : si l’une de ces jauges tombe à zéro, c’est la catastrophe. Et attention : elles s’usent toutes seules à chaque trimestre.',
  icons: { cash: Wallet, rep: Star, morale: Smile, clients: TrendingUp },
}} />;

export const PresidentMonPays = () => <SimGame ui={{
  config: presidentConfig, bank: presidentScenarios, title: 'Président : Mon pays, mes règles', startLabel: 'Le pouvoir vous est confié', roundWord: 'Semestre', headerIcon: Landmark,
  intro: 'Vous êtes élu président d’un pays imaginaire pour un mandat de 5 ans, soit 10 semestres. À chaque dilemme, trois choix : chacun a un coût et un bénéfice. Gardez en équilibre l’économie, le social, la popularité et la stabilité : si l’une de ces jauges tombe à zéro, votre mandat s’effondre. Elles s’usent toutes seules à chaque semestre. Ce pays est fictif : toute ressemblance avec un État ou un dirigeant réel est fortuite.',
  icons: { eco: Coins, social: HeartHandshake, pop: Users, stab: Scale },
}} />;

export const MaireDeMonVillage = () => <SimGame ui={{
  config: maireConfig, bank: maireScenarios, title: 'Maire de mon village', startLabel: 'Les habitants vous ont élu', roundWord: 'Saison', headerIcon: Home,
  intro: 'Vous venez d’être élu maire d’un village imaginaire pour 10 saisons. À chaque dilemme, trois choix : chacun a un coût et un bénéfice. Gardez en équilibre le budget communal, le bien-être des habitants, leur confiance et l’harmonie entre les quartiers : si l’une de ces jauges tombe à zéro, votre mandat s’achève. Elles s’usent toutes seules à chaque saison. Ce village est fictif : toute ressemblance avec un lieu ou une personne réels est fortuite.',
  icons: { budget: PiggyBank, bienetre: HeartPulse, confiance: Handshake, harmonie: Users },
}} />;

export const MonExploitationAgricole = () => <SimGame ui={{
  config: fermeConfig, bank: fermeScenarios, title: 'Mon exploitation agricole', startLabel: 'La saison des semis approche', roundWord: 'Saison', headerIcon: Wheat,
  intro: 'Vous dirigez une exploitation agricole pendant 10 saisons. À chaque dilemme, trois choix : chacun a un coût et un bénéfice. Gardez en équilibre la trésorerie, les récoltes, la fertilité du sol et l’entente avec le voisinage : si l’une de ces jauges tombe à zéro, l’exploitation est perdue. Elles s’usent toutes seules à chaque saison. L’exploitation est imaginaire et sans localisation précise.',
  icons: { cash: Wallet, recolte: Wheat, sol: Sprout, communaute: Users },
}} />;

export const MaStartupAfricaine = () => <SimGame ui={{
  config: startupConfig, bank: startupScenarios, title: 'Ma startup africaine', startLabel: 'Votre idée devient une entreprise', roundWord: 'Mois', headerIcon: Rocket,
  intro: 'Vous lancez une startup pendant 10 mois. À chaque dilemme, trois choix : chacun a un coût et un bénéfice. Gardez en équilibre la trésorerie, la qualité du produit, l’équipe et les utilisateurs : si l’une de ces jauges tombe à zéro, l’aventure s’arrête. Elles s’usent toutes seules à chaque mois. La startup est imaginaire, sans secteur ni pays imposé.',
  icons: { cash: Wallet, produit: Code2, equipe: Users, traction: TrendingUp },
}} />;

export const MonLabelMusical = () => <SimGame ui={{
  config: labelConfig, bank: labelScenarios, title: 'Mon label musical', startLabel: 'Votre maison de disques ouvre ses portes', roundWord: 'Mois', headerIcon: Music,
  intro: 'Vous dirigez un label musical pendant 10 mois. À chaque dilemme, trois choix : chacun a un coût et un bénéfice. Gardez en équilibre la trésorerie, la notoriété, la confiance des artistes et la qualité artistique : si l’une de ces jauges tombe à zéro, le label s’effondre. Elles s’usent toutes seules à chaque mois. Le label, les artistes et les morceaux sont imaginaires.',
  icons: { cash: Wallet, buzz: Megaphone, artistes: Mic2, qualite: Disc3 },
}} />;

export const MinistreDeLEducation = () => <SimGame ui={{
  config: educationConfig, bank: educationScenarios, title: 'Ministre de l’Éducation', startLabel: 'Le président vous confie l’école', roundWord: 'Année', headerIcon: GraduationCap,
  intro: 'Le chef de l’État vous nomme ministre de l’Éducation d’un pays imaginaire pour 10 années scolaires. À chaque dilemme, trois choix : chacun a un coût et un bénéfice. Gardez en équilibre le budget du ministère, la qualité de l’enseignement, le moral des enseignants et l’accès à l’école : si l’une de ces jauges tombe à zéro, vous quittez le ministère. Elles s’usent toutes seules à chaque année. Ce pays est fictif : toute ressemblance avec un État, un syndicat ou une personne réels est fortuite.',
  icons: { budget: PiggyBank, qualite: BookOpen, enseignants: Smile, acces: School },
}} />;

export const SelectionneurNational = () => <SimGame ui={{
  config: selectionneurConfig, bank: selectionneurScenarios, title: 'Sélectionneur national', startLabel: 'La fédération vous confie la sélection', roundWord: 'Match', headerIcon: Trophy,
  intro: 'Vous prenez en main la sélection nationale de football d’un pays imaginaire pendant 10 matchs, des qualifications au grand tournoi. À chaque dilemme, trois choix : chacun a un coût et un bénéfice. Gardez en équilibre la forme physique, la cohésion du groupe, la confiance de la fédération et le soutien des supporters : si l’une de ces jauges tombe à zéro, c’est la fin de l’aventure. Elles s’usent vite à chaque match. L’équipe, les joueurs et les dirigeants sont imaginaires.',
  icons: { forme: HeartPulse, cohesion: Users, federation: Landmark, supporters: Megaphone },
}} />;
