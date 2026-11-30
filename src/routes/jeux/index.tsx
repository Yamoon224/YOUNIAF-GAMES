import { createFileRoute, Link } from '@tanstack/react-router';
import { ChevronRight } from 'lucide-react';
import { Catalog } from '@/components/platform/catalog';
export const Route = createFileRoute('/jeux/')({
  head: () => ({meta:[
    {title:'Tous les jeux — La collection YOUNIAF GAMES'},
    {name:'description',content:'Explorez la collection de 40 emplacements YOUNIAF GAMES. Recherchez un jeu, filtrez par univers et découvrez les projets en développement.'},
    {property:'og:title',content:'La collection — YOUNIAF GAMES'},
    {property:'og:description',content:'10 jeux annoncés et 30 créations à dévoiler : trouvez votre prochain univers africain.'},
    {property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'},
  ]}), component: Games,
});
function Games() {return <div className="page-container"><div className="page-intro"><div className="breadcrumb"><Link to="/">Accueil</Link><ChevronRight size={12}/><span>Tous les jeux</span></div><div className="intro-title-row"><div><span className="eyebrow">VOTRE PROCHAINE DÉCOUVERTE</span><h1>La collection.</h1><p>Des saveurs d’Abidjan aux défis de demain. Explorez nos jeux et les nouvelles aventures qui prennent vie.</p></div><span className="collection-number" aria-hidden="true">40</span></div></div><Catalog /></div>;}
