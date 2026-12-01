import { Briefcase, Landmark, Scale, Smile, Star, TrendingUp, Users, Wallet, HeartHandshake, Coins } from 'lucide-react';
import { SimGame } from './SimGame';
import { ceoConfig } from '../ceo/config';
import { ceoScenarios } from '../ceo/scenarios';
import { presidentConfig } from '../president/config';
import { presidentScenarios } from '../president/scenarios';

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
