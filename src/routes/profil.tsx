import { useEffect, useState } from 'react';
import { createFileRoute, Link } from '@tanstack/react-router';
import { Award, ChevronRight, Heart, LogOut, UserRound } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCatalog, findGame } from '@/lib/catalog';
import { avatarEmoji, avatars, useAuth } from '@/lib/auth';
import { useAuthDialog } from '@/components/platform/auth-dialog';
import { computeBadges, fetchFavorites, fetchHistory, type HistoryRow } from '@/lib/scores';

export const Route = createFileRoute('/profil')({
  head: () => ({ meta: [{ title: 'Mon espace joueur — YOUNIAF GAMES' }, { name: 'description', content: 'Votre profil, vos scores, vos favoris et vos récompenses sur YOUNIAF GAMES.' }, { name: 'robots', content: 'noindex' }] }),
  component: Profile,
});

function Profile() {
  const { enabled, loading, user, profile, signOut, updateProfile } = useAuth();
  const openAuth = useAuthDialog();
  const { games } = useCatalog();
  const getGame = (slug: string) => findGame(games, slug);
  const [history, setHistory] = useState<HistoryRow[]>([]);
  const [favs, setFavs] = useState<string[]>([]);
  const [pseudo, setPseudo] = useState('');
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  useEffect(() => { if (profile) setPseudo(profile.pseudo); }, [profile]);
  useEffect(() => {
    if (!user) return;
    void fetchHistory(user.id).then(setHistory).catch(() => {});
    void fetchFavorites(user.id).then(setFavs).catch(() => {});
  }, [user]);

  const head = <div className="breadcrumb"><Link to="/">Accueil</Link><ChevronRight size={12} /><span>Mon espace</span></div>;
  if (!enabled) return <div className="page-container empty-state">{head}<UserRound size={40} /><h1>Les comptes arrivent bientôt.</h1><p>Vous pouvez déjà jouer à tous les jeux en mode invité.</p><Button asChild><Link to="/jeux">Découvrir les jeux</Link></Button></div>;
  if (loading) return <div className="page-container"><p className="board-loading">Chargement…</p></div>;
  if (!user || !profile) return <div className="page-container empty-state">{head}<UserRound size={40} /><h1>Connectez-vous pour accéder à votre espace.</h1><p>Retrouvez vos scores, vos favoris et vos récompenses.</p><Button onClick={openAuth}>Connexion</Button></div>;

  const badges = computeBadges(history);
  const bestByGame = games.filter(g => g.status === 'Disponible' && g.name).map(g => ({ g, best: Math.max(0, ...history.filter(h => h.game_slug === g.slug).map(h => h.score)), plays: history.filter(h => h.game_slug === g.slug).length }));
  const save = async (patch: { pseudo?: string; avatar?: string }) => { const r = await updateProfile(patch); setMsg(r.ok ? { ok: true, text: 'Profil mis à jour.' } : { ok: false, text: r.error }); };

  return (
    <div className="page-container profile">
      {head}
      <div className="profile-head"><span className="profile-avatar" aria-hidden>{avatarEmoji(profile.avatar)}</span><div><h1>{profile.pseudo}</h1><p>{history.length} partie{history.length > 1 ? 's' : ''} enregistrée{history.length > 1 ? 's' : ''}</p></div><Button variant="outline" onClick={() => void signOut()}><LogOut size={15} />Déconnexion</Button></div>

      <div className="bac-panel"><h2>Mon profil</h2>
        <div className="avatar-picker" role="radiogroup" aria-label="Avatar">{avatars.map(a => <button key={a.id} type="button" role="radio" aria-checked={profile.avatar === a.id} aria-label={a.label} className={profile.avatar === a.id ? 'active' : ''} onClick={() => void save({ avatar: a.id })}>{a.emoji}</button>)}</div>
        <form className="profile-form" onSubmit={e => { e.preventDefault(); void save({ pseudo: pseudo.trim() }); }}>
          <label>Pseudo<input value={pseudo} onChange={e => setPseudo(e.target.value)} minLength={3} maxLength={20} /></label>
          <Button type="submit" disabled={pseudo.trim() === profile.pseudo}>Enregistrer</Button>
        </form>
        {msg && <p className={msg.ok ? 'auth-info' : 'ft-error'} role="status">{msg.text}</p>}
      </div>

      <div className="bac-panel"><h2>Progression</h2>
        <ul className="ft-report">{bestByGame.map(({ g, best, plays }) => <li key={g.slug}><span>{g.name}</span><strong>{plays ? `Record ${best.toLocaleString('fr-FR')} · ${plays} partie${plays > 1 ? 's' : ''}` : 'Pas encore joué'}</strong></li>)}</ul>
      </div>

      <div className="bac-panel"><h2><Award size={20} /> Récompenses</h2>
        <ul className="badges">{badges.map(b => <li key={b.id} className={b.earned ? 'earned' : ''}><strong>{b.name}</strong><small>{b.desc}</small></li>)}</ul>
      </div>

      <div className="bac-panel"><h2><Heart size={20} /> Jeux favoris</h2>
        {favs.length === 0 ? <p>Ajoutez un jeu à vos favoris depuis sa fiche.</p> : <ul className="ft-report">{favs.map(slug => { const g = getGame(slug); return g ? <li key={slug}><span>{g.name}</span><Link to="/jeux/$slug" params={{ slug }} className="underline">Voir</Link></li> : null; })}</ul>}
      </div>

      <div className="bac-panel"><h2>Historique des parties</h2>
        {history.length === 0 ? <p>Aucune partie enregistrée pour l’instant.</p> : <ul className="ft-report">{history.slice(0, 20).map(h => <li key={h.id}><span>{getGame(h.game_slug)?.name ?? h.game_slug} · {new Date(h.created_at).toLocaleDateString('fr-FR')}</span><strong>{h.score.toLocaleString('fr-FR')} pts</strong></li>)}</ul>}
      </div>
    </div>
  );
}
