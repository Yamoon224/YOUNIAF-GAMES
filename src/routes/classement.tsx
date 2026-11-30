import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight, ChevronRight, Medal, ShieldCheck, Trophy } from 'lucide-react';
import { Button } from '@/components/ui/button';
export const Route = createFileRoute('/classement')({
  head: () => ({meta:[
    {title:'Classement des joueurs — YOUNIAF GAMES'},
    {name:'description',content:'Les classements YOUNIAF GAMES accueilleront les performances réelles des joueurs dès le lancement des premiers jeux.'},
    {property:'og:title',content:'Le classement — YOUNIAF GAMES'},
    {property:'og:description',content:'Les futurs champions de notre communauté ont rendez-vous ici. Aucun score fictif.'},
    {property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'},
  ]}),component: Leaderboard,
});
function Leaderboard() {return <div className="page-container"><div className="page-intro"><div className="breadcrumb"><Link to="/">Accueil</Link><ChevronRight size={12}/><span>Classement</span></div><div className="intro-title-row"><div><span className="eyebrow">LES TALENTS DE NOTRE COMMUNAUTÉ</span><h1>À vous d’écrire l’histoire.</h1><p>Les grandes performances méritent leur place. Le classement accueillera les scores de nos joueurs au lancement des premiers jeux.</p></div><Trophy size={70} className="text-gold" strokeWidth={1}/></div></div><div className="empty-state"><Medal size={55} strokeWidth={1.3}/><span className="leaderboard-note"><ShieldCheck size={14}/>Uniquement des performances réelles</span><h2>Le podium attend ses premiers joueurs.</h2><p>Aucune partie n’a encore été enregistrée. Les scores, les challenges et les performances individuelles arriveront avec les jeux et les espaces joueurs.</p><Button asChild variant="hero"><Link to="/jeux">Découvrir les jeux en préparation <ArrowRight /></Link></Button></div></div>;}
