import { createFileRoute, Link, notFound } from '@tanstack/react-router';
import { ArrowLeft, ChevronRight, Clock3, Gamepad2, LockKeyhole, Play, Signal, UsersRound } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { FavoriteButton } from '@/components/platform/favorite-button';
import { GameCard } from '@/components/platform/game-card';
import { getUniverse } from '@/data/games';
import { findGame, loadCatalog } from '@/lib/catalog';
export const Route = createFileRoute('/jeux/$slug')({
  loader: async ({params}) => { const catalog = await loadCatalog(); const game = findGame(catalog, params.slug); if (!game) throw notFound(); return {game, catalog}; },
  head: ({loaderData}) => ({meta:[
    {title:`${loaderData?.game.name ?? 'Jeu introuvable'} — YOUNIAF GAMES`},
    {name:'description',content:loaderData?.game.description ?? 'Découvrez les jeux de la collection YOUNIAF GAMES.'},
    {property:'og:title',content:`${loaderData?.game.name ?? 'La collection'} — YOUNIAF GAMES`},
    {property:'og:description',content:loaderData?.game.description ?? 'Les créations africaines de YOUNIAF GAMES.'},
    {property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'},
  ]}), component: GameDetail,
  notFoundComponent: () => <div className="page-container empty-state"><Gamepad2 size={36}/><h1>Ce jeu reste à découvrir.</h1><p>Retrouvez les projets annoncés dans notre collection.</p><Button asChild><Link to="/jeux"><ArrowLeft />Retour à la collection</Link></Button></div>,
});
function GameDetail() {
  const {game, catalog} = Route.useLoaderData(); const universe = game.category ? getUniverse(game.category) : undefined;
  const related = catalog.filter(g => g.active !== false && g.category === game.category && g.id !== game.id && g.name).slice(0,4);
  return <><section className="page-container detail-section"><div className="breadcrumb"><Link to="/">Accueil</Link><ChevronRight size={12}/><Link to="/jeux">La collection</Link><ChevronRight size={12}/><span>{game.name}</span></div><div className="detail-layout">{(game.image ?? universe?.image) && <img className="detail-art" src={game.image ?? universe?.image} alt={`Illustration de ${game.name}`} />}
    <div className="detail-content"><Link to="/univers/$universe" params={{universe:game.category ?? 'world'}} className={`eyebrow universe-text-${game.category ?? 'world'}`}>{universe?.name}</Link><h1>{game.name}</h1><p>{game.description}</p><span className={`status-badge ${game.status === 'En développement' ? 'status-development' : ''}`}><span/>{game.status}</span><div className="game-facts"><div><Signal size={18}/><span>Difficulté</span><strong>{game.difficulty ?? 'À préciser'}</strong></div><div><Clock3 size={18}/><span>Durée moyenne</span><strong>{game.duration ?? 'À préciser'}</strong></div><div><UsersRound size={18}/><span>Joueurs</span><strong>{game.players ?? 'À préciser'}</strong></div></div><div className="detail-actions">{game.status === 'Disponible' ? <Button asChild size="lg"><Link to="/jouer/$slug" params={{slug:game.slug}}><Play size={16} />Jouer</Link></Button> : <><Button variant="secondary" disabled><LockKeyhole size={16} />Jouer · Bientôt disponible</Button><div className="availability-note">Ce jeu n’est pas encore jouable. Sa date de sortie sera annoncée ici.</div></>}{game.status === 'Disponible' && <FavoriteButton slug={game.slug} />}</div></div></div><div className="rules-section"><h2>À propos du jeu & règles</h2><p>{game.rules ?? 'Les règles, les objectifs et les modalités de jeu seront présentés lors de la prochaine étape de développement. Cette fiche évoluera avec le projet : aucune mécanique n’est encore annoncée.'}</p></div></section>{related.length > 0 && <section className="page-container section related-section"><div className="section-heading"><h2>Dans le même univers</h2><Link to="/jeux" className="section-link">Toute la collection <ChevronRight size={15}/></Link></div><div className="games-grid">{related.map(g => <GameCard key={g.id} game={g}/>)}</div></section>}</>;
}
