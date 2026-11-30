import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight, ChevronRight, Heart, Lightbulb, Sprout } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { UniverseCard } from '@/components/platform/universe-card';
import { heroImage, universes } from '@/data/games';
export const Route = createFileRoute('/a-propos')({
  head: () => ({meta:[
    {title:'Notre vision — YOUNIAF GAMES'},
    {name:'description',content:'YOUNIAF GAMES met la créativité africaine au cœur du jeu. Découvrez notre vision : divertir, transmettre et encourager l’esprit entrepreneurial.'},
    {property:'og:title',content:'Notre vision — YOUNIAF GAMES'},
    {property:'og:description',content:'L’Afrique qui pense, crée et joue : une plateforme ouverte au monde, ancrée dans nos cultures.'},
    {property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'},
  ]}),component: About,
});
function About() {return <div className="page-container"><div className="page-intro"><div className="breadcrumb"><Link to="/">Accueil</Link><ChevronRight size={12}/><span>À propos</span></div><span className="eyebrow">L’AFRIQUE QUI PENSE, CRÉE ET JOUE</span><h1>Nos histoires. Nos terrains de jeu.</h1><p>Une vision simple : faire du jeu un espace de découverte, de créativité et de rencontre autour des cultures africaines.</p></div><section className="about-manifesto"><div><h2>Un continent d’idées.<br/>Une nouvelle façon de jouer.</h2><p>YOUNIAF GAMES est une bibliothèque numérique de jeux africains, culturels, éducatifs, stratégiques, entrepreneuriaux et divertissants.</p><p>Nous souhaitons promouvoir la créativité africaine, divertir intelligemment et faire découvrir nos cultures. En donnant une place à la réflexion et à l’esprit entrepreneurial, nous construisons une communauté ouverte sur le monde.</p><p>La collection se construit progressivement : dix jeux sont annoncés et trente emplacements accueilleront de futures créations.</p><Button asChild variant="hero"><Link to="/jeux">Explorer la collection <ArrowRight/></Link></Button></div><img src={heroImage} alt="Une exploratrice contemple une cité africaine futuriste"/></section><section className="values-grid" aria-label="Nos valeurs"><div className="value-item"><Lightbulb/><div><h3>Penser</h3><p>Développer la réflexion, la stratégie et l’esprit d’entreprise.</p></div></div><div className="value-item"><Sprout/><div><h3>Créer</h3><p>Promouvoir les idées et la créativité africaines dans le numérique.</p></div></div><div className="value-item"><Heart/><div><h3>Jouer</h3><p>Se divertir, découvrir nos cultures et créer des liens.</p></div></div></section><section className="section"><div className="section-heading"><h2>Quatre univers à explorer</h2></div><div className="universes-grid">{universes.map(u => <UniverseCard key={u.slug} universe={u}/>)}</div></section></div>;}
