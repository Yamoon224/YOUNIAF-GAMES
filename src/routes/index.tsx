import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight, ArrowUpRight, Blocks, Compass, Flame, Gamepad2, Globe2, Heart, MonitorSmartphone, ShieldCheck, Sparkles, Sprout } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { GameCard } from '@/components/platform/game-card';
import { UniverseCard } from '@/components/platform/universe-card';
import { heroImage, universes, type Game } from '@/data/games';
import { useCatalog } from '@/lib/catalog';

export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'YOUNIAF GAMES — L’Afrique qui pense, crée et joue' },
    { name: 'description', content: 'Découvrez YOUNIAF GAMES : 40 emplacements de jeux, 4 univers et une nouvelle génération de créations africaines. Explorez notre collection.' },
    { property: 'og:title', content: 'YOUNIAF GAMES — L’Afrique qui pense, crée et joue' },
    { property: 'og:description', content: 'Simulation, Challenge, Adventure et World : explorez une collection de jeux inspirés de l’Afrique.' },
    { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' },
  ] }), component: Home,
});
function Home() {
  const { games } = useCatalog();
  const featuredGames = ['africa-food-tycoon', 'abidjan-run', 'baccalaureat-des-langues', 'ceo-boss-ou-catastrophe'].map(slug => games.find(g => g.slug === slug)).filter((g): g is Game => Boolean(g));
  return <>
    <section className="hero">
      <img className="hero-art" src={heroImage} alt="Une exploratrice face à une métropole africaine futuriste, entre lumière dorée et architecture violette" fetchPriority="high" />
      <div className="page-container hero-content"><span className="hero-eyebrow">BIENVENUE DANS L’UNIVERS YOUNIAF GAMES</span><h1>L’Afrique qui pense,<br />crée <em>et joue.</em></h1><p className="hero-description">Des histoires qui nous ressemblent. Des défis qui nous rassemblent. Explorez une nouvelle génération de jeux, inspirée par toute la richesse de l’Afrique.</p><div className="hero-buttons"><Button asChild variant="hero"><Link to="/jeux"><Gamepad2 size={17} />Explorer les jeux <ArrowRight size={16} /></Link></Button><Button asChild variant="glass"><Link to="/univers/$universe" params={{universe:'simulation'}}><Compass size={17} />Découvrir nos univers</Link></Button></div><div className="hero-notes"><span><Globe2 size={12} />Créativité africaine</span><span><MonitorSmartphone size={12} />Mobile, tablette & ordinateur</span></div></div>
      <div className="hero-caption"><span>UNE NOUVELLE VISION DU JEU AFRICAIN</span><strong>Votre prochaine aventure commence ici <ArrowUpRight size={13} /></strong></div>
    </section>
    <div className="page-container platform-stats"><div className="platform-stat"><Gamepad2 /><div><strong>40 jeux</strong><span>UNE COLLECTION EN CONSTRUCTION</span></div></div><div className="platform-stat"><Blocks /><div><strong>4 univers</strong><span>AUTANT DE FAÇONS D’EXPLORER</span></div></div><div className="platform-stat"><Globe2 /><div><strong>100 %</strong><span>INSPIRÉ PAR L’AFRIQUE</span></div></div><div className="platform-stat"><Sparkles /><div><strong>Sans frontières</strong><span>LA CRÉATIVITÉ NOUS RASSEMBLE</span></div></div></div>
    <section className="page-container section"><div className="section-heading"><div><h2><Flame className="heading-icon" />Les jeux à la une</h2><p>De grandes idées. De nouveaux terrains de jeu.</p></div><Link to="/jeux" className="section-link">Voir tous les jeux <ArrowRight size={15} /></Link></div><div className="games-grid featured-games">{featuredGames.map(game => <GameCard key={game.id} game={game} />)}</div></section>
    <section className="page-container section"><div className="section-heading"><div><h2><Compass className="heading-icon" />Quatre univers. Mille possibilités.</h2><p>Stratège, explorateur ou esprit curieux : trouvez votre terrain de jeu.</p></div></div><div className="universes-grid">{universes.map(universe => <UniverseCard key={universe.slug} universe={universe} />)}</div></section>
    <section className="page-container vision-band"><div><span className="eyebrow">PLUS QU’UNE PLATEFORME. UN MOUVEMENT.</span><h2>Nos cultures sont des mondes à explorer.</h2><p>Nous croyons au pouvoir du jeu pour raconter l’Afrique autrement. Pour apprendre, entreprendre et faire grandir les idées qui façonneront demain.</p></div><Button asChild variant="glass"><Link to="/a-propos">Découvrir notre vision <ArrowUpRight /></Link></Button></section>
    <section className="page-container values-grid" aria-label="Nos engagements"><div className="value-item"><Sprout /><div><h3>Jouer avec du sens</h3><p>La réflexion, la découverte et la créativité au cœur de chaque projet.</p></div></div><div className="value-item"><Heart /><div><h3>Des cultures qui nous inspirent</h3><p>Des langues, des histoires et des talents africains à mettre en lumière.</p></div></div><div className="value-item"><ShieldCheck /><div><h3>Une aventure pour tous</h3><p>Une plateforme pensée pour se découvrir sur mobile comme sur ordinateur.</p></div></div></section>
  </>;
}
