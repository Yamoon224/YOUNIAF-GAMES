import { createFileRoute, Link, notFound } from '@tanstack/react-router';
import { ChevronRight } from 'lucide-react';
import { Catalog } from '@/components/platform/catalog';
import { getUniverse } from '@/data/games';
export const Route = createFileRoute('/univers/$universe')({
  loader: ({params}) => {const universe = getUniverse(params.universe); if (!universe) throw notFound(); return {universe};},
  head: ({loaderData}) => ({meta:[
    {title:`${loaderData?.universe.name ?? 'Univers introuvable'} — YOUNIAF GAMES`},
    {name:'description',content:loaderData?.universe.description ?? 'Explorez les quatre univers YOUNIAF GAMES.'},
    {property:'og:title',content:`Univers ${loaderData?.universe.name ?? 'YOUNIAF'} — YOUNIAF GAMES`},
    {property:'og:description',content:loaderData?.universe.description ?? 'Simulation, Challenge, Adventure et World.'},
    {property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'},
  ]}),component: Universe,
});
function Universe() {const {universe} = Route.useLoaderData(); return <><div className={`universe-hero universe-${universe.slug}`}><img src={universe.image} alt={`L’univers ${universe.name}`} /><div className="page-container page-intro"><div className="breadcrumb"><Link to="/">Accueil</Link><ChevronRight size={12}/><Link to="/jeux">Les univers</Link><ChevronRight size={12}/><span>{universe.name}</span></div><span className={`eyebrow universe-text-${universe.slug}`}>UN UNIVERS YOUNIAF GAMES</span><h1>{universe.name}<span className={`universe-text-${universe.slug}`}>.</span></h1><p>{universe.description}</p></div></div><div className="page-container"><Catalog key={universe.slug} initialCategory={universe.slug}/></div></>;}
