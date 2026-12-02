import { createFileRoute, Link, notFound } from '@tanstack/react-router';
import { ArrowLeft, Gamepad2 } from 'lucide-react';
import type { ComponentType } from 'react';
import { Button } from '@/components/ui/button';
import { playableSlugs } from '@/data/games';
import { findGame, loadCatalog } from '@/lib/catalog';
import { AbidjanRun } from '@/games/abidjan-run/AbidjanRun';
import { DrapeauxDAfrique, DisBonjour, ProverbesEtExpressions, BusinessBattle, GrandQuizMixte, InventeursAfricains, QuiEstCePersonnalites, CapitalesDAfrique, CinemaEtLitterature, FauneEtFlore, FleuvesLacsEtMontagnes, HistoireDeLAfrique, LesPlatsDuContinent, MusiquesEtDanses, SportAfricain, TuConnaisLAfrique } from '@/games/quiz/configs';
import { VillaGame } from '@/games/villa/VillaGame';
import { GbakaExpress, MotoTaxiRush } from '@/games/lanes/configs';
import { AnagrammesDAfrique, CalculMentalEclair, MemoireDesCultures, MotsMelesDAfrique, PenduAfricain } from '@/games/mots/configs';
import { LeSecretDeTombouctou, SurLesTracesDeSoundiata } from '@/games/story/configs';
import { LabyrinthGame } from '@/games/labyrinth/LabyrinthGame';
import { CityGame } from '@/games/city/CityGame';
import { CeoBossOuCatastrophe, MaStartupAfricaine, MaireDeMonVillage, MonExploitationAgricole, MinistreDeLEducation, MonLabelMusical, PresidentMonPays, SelectionneurNational } from '@/games/sim/configs';
import { AttrapeMangues } from '@/games/catch/configs';
import { FoodTycoon } from '@/games/food-tycoon/FoodTycoon';
import { Baccalaureat } from '@/games/baccalaureat/Baccalaureat';

// Registre des jeux réellement jouables : un jeu n'y figure que s'il est terminé.
const playable: Record<string, ComponentType> = { 'abidjan-run': AbidjanRun, 'baccalaureat-des-langues': Baccalaureat, 'africa-food-tycoon': FoodTycoon, 'tu-connais-lafrique': TuConnaisLAfrique, 'business-battle': BusinessBattle, 'ceo-boss-ou-catastrophe': CeoBossOuCatastrophe, 'president-mon-pays-mes-regles': PresidentMonPays, 'ma-cite-africaine': CityGame, 'sur-les-traces-de-soundiata': SurLesTracesDeSoundiata, 'le-secret-de-tombouctou': LeSecretDeTombouctou, 'grand-quiz-mixte': GrandQuizMixte, 'qui-est-ce-personnalites': QuiEstCePersonnalites, 'inventeurs-africains': InventeursAfricains, 'mots-meles-dafrique': MotsMelesDAfrique, 'attrape-mangues': AttrapeMangues, 'ministre-de-leducation': MinistreDeLEducation, 'selectionneur-national': SelectionneurNational, 'moto-taxi-rush': MotoTaxiRush, 'gbaka-express': GbakaExpress, 'pendu-africain': PenduAfricain, 'anagrammes-dafrique': AnagrammesDAfrique, 'calcul-mental-eclair': CalculMentalEclair, 'memoire-des-cultures': MemoireDesCultures, 'maire-de-mon-village': MaireDeMonVillage, 'mon-exploitation-agricole': MonExploitationAgricole, 'ma-startup-africaine': MaStartupAfricaine, 'mon-label-musical': MonLabelMusical, 'the-bible-labyrinth': LabyrinthGame, 'la-villa-des-secrets': VillaGame, 'capitales-dafrique': CapitalesDAfrique, 'fleuves-lacs-et-montagnes': FleuvesLacsEtMontagnes, 'faune-et-flore': FauneEtFlore, 'les-plats-du-continent': LesPlatsDuContinent, 'histoire-de-lafrique': HistoireDeLAfrique, 'musiques-et-danses': MusiquesEtDanses, 'sport-africain': SportAfricain, 'cinema-et-litterature': CinemaEtLitterature, 'drapeaux-dafrique': DrapeauxDAfrique, 'dis-bonjour': DisBonjour, 'proverbes-et-expressions': ProverbesEtExpressions };

export const Route = createFileRoute('/jouer/$slug')({
  loader: async ({ params }) => { const game = findGame(await loadCatalog(), params.slug); if (!game || !playable[params.slug] || !playableSlugs.includes(params.slug)) throw notFound(); return { game }; },
  head: ({ loaderData }) => ({ meta: [{ title: `Jouer à ${loaderData?.game.name ?? 'un jeu'} — YOUNIAF GAMES` }, { name: 'description', content: loaderData?.game.description ?? 'Jouez en ligne avec YOUNIAF GAMES.' }] }),
  component: PlayPage,
  notFoundComponent: () => <div className="page-container empty-state"><Gamepad2 size={36} /><h1>Ce jeu n’est pas encore jouable.</h1><p>Retrouvez les jeux disponibles dans la collection.</p><Button asChild><Link to="/jeux"><ArrowLeft />Retour à la collection</Link></Button></div>,
});
function PlayPage() { const { game } = Route.useLoaderData(); const Game = playable[game.slug]; return Game ? <Game /> : null; }
