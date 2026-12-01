import { Link, useRouterState } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { ArrowUpRight, Gamepad2, Menu, UserRound, X, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useQuery } from '@tanstack/react-query';
import { useAuth, avatarEmoji } from '@/lib/auth';
import { fetchAnnouncement } from '@/lib/catalog';
import { backendEnabled } from '@/lib/supabase';
import { useAuthDialog } from './auth-dialog';
import { universes } from '@/data/games';

export function Brand() { return <span className="brand"><span className="brand-symbol"><Gamepad2 size={25} strokeWidth={2.2} /></span><span>YOUNIAF<span className="brand-games">GAMES<span className="brand-dot">.</span></span></span></span>; }
export function AnnouncementBar() {
  const { data } = useQuery({ queryKey: ['announcement'], queryFn: fetchAnnouncement, enabled: backendEnabled, staleTime: 60_000 });
  if (!data) return null;
  return <div className="announcement" role="status"><Sparkles size={14} aria-hidden /> {data}</div>;
}
export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { enabled, user, profile } = useAuth();
  const openAuth = useAuthDialog();
  const path = useRouterState({ select: state => state.location.pathname });
  useEffect(() => { setMobileOpen(false); }, [path]);
  return <><header className="site-header"><div className="header-inner"><Link to="/" aria-label="YOUNIAF GAMES — Accueil"><Brand /></Link><nav className="desktop-nav" aria-label="Navigation principale"><Link to="/" activeOptions={{exact:true}} activeProps={{className:'nav-active'}}>Accueil</Link><Link to="/jeux" activeProps={{className:'nav-active'}}>Tous les jeux</Link><span className="nav-divider" />{universes.map(u => <Link key={u.slug} to="/univers/$universe" params={{ universe: u.slug }} activeProps={{className:'nav-active'}}>{u.name}</Link>)}<Link to="/classement" activeProps={{className:'nav-active'}}>Classement</Link><Link to="/a-propos" activeProps={{className:'nav-active'}}>À propos</Link></nav><div className="header-actions">{enabled && user ? <Button asChild variant="outline" className="login-button"><Link to="/profil"><span aria-hidden>{avatarEmoji(profile?.avatar)}</span><span>{profile?.pseudo ?? 'Mon profil'}</span></Link></Button> : <Button variant="outline" className="login-button" onClick={openAuth}><UserRound size={15} /><span>Connexion</span></Button>}<Button variant="ghost" size="icon" className="mobile-menu-toggle" aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={mobileOpen} onClick={() => setMobileOpen(value => !value)}>{mobileOpen ? <X /> : <Menu />}</Button></div></div>{mobileOpen && <nav className="mobile-nav" aria-label="Navigation mobile"><Link to="/">Accueil</Link><Link to="/jeux">Tous les jeux</Link>{universes.map(u => <Link key={u.slug} to="/univers/$universe" params={{universe:u.slug}}>{u.name}</Link>)}<Link to="/classement">Classement</Link><Link to="/a-propos">À propos</Link></nav>}</header>

  </>;
}
export function SiteFooter() {
  return <footer className="site-footer"><div className="page-container footer-top"><div><Link to="/" aria-label="Accueil YOUNIAF GAMES"><Brand /></Link><p>L’Afrique qui pense, crée et joue.</p><span className="footer-origin"><Sparkles size={13} /> Imaginé pour l’Afrique. Ouvert au monde.</span></div><div className="footer-links"><div><h3>EXPLORER</h3><Link to="/jeux">Tous les jeux</Link><Link to="/classement">Classement</Link><Link to="/a-propos">Notre vision</Link></div><div><h3>NOS UNIVERS</h3>{universes.map(u => <Link key={u.slug} to="/univers/$universe" params={{universe:u.slug}}>{u.name}</Link>)}</div><div><h3>RESTONS CONNECTÉS</h3><span>Contact et réseaux sociaux</span><span className="text-muted-foreground">Bientôt annoncés</span></div></div></div><div className="page-container footer-bottom"><span>© 2026 YOUNIAF GAMES. Tous droits réservés.</span><span>La créativité n’a pas de frontières.<span className="tiny-mark">✳</span></span></div></footer>;
}
