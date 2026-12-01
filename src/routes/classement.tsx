import { useEffect, useState } from 'react';
import { createFileRoute, Link } from '@tanstack/react-router';
import { ChevronRight, Medal, ShieldCheck, Trophy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCatalog } from '@/lib/catalog';
import { avatarEmoji, useAuth } from '@/lib/auth';
import { fetchLeaderboard, type BoardRow } from '@/lib/scores';

export const Route = createFileRoute('/classement')({
  head: () => ({ meta: [
    { title: 'Classement des joueurs — YOUNIAF GAMES' },
    { name: 'description', content: 'Le classement général et les meilleurs scores de chaque jeu YOUNIAF GAMES, fondés sur des parties réellement enregistrées.' },
    { property: 'og:title', content: 'Le classement — YOUNIAF GAMES' },
    { property: 'og:description', content: 'Les meilleurs joueurs de la communauté. Uniquement des performances réelles.' },
    { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: Leaderboard,
});

function Leaderboard() {
  const { enabled, user } = useAuth();
  const { games } = useCatalog();
  const playable = games.filter(g => g.status === 'Disponible' && g.name);
  const [tab, setTab] = useState('general');
  const [rows, setRows] = useState<BoardRow[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    let active = true; setRows(null); setFailed(false);
    fetchLeaderboard(tab).then(r => active && setRows(r)).catch(() => active && setFailed(true));
    return () => { active = false; };
  }, [tab, enabled]);

  const unit = tab === 'general' ? 'pts' : 'pts';
  return (
    <div className="page-container">
      <div className="page-intro">
        <div className="breadcrumb"><Link to="/">Accueil</Link><ChevronRight size={12} /><span>Classement</span></div>
        <div className="intro-title-row"><div><span className="eyebrow">LES TALENTS DE NOTRE COMMUNAUTÉ</span><h1>À vous d’écrire l’histoire.</h1><p>Le classement général additionne les meilleures performances de chaque joueur sur tous les jeux. Chaque jeu a aussi son propre podium.</p></div><Trophy size={70} className="text-gold" strokeWidth={1} /></div>
      </div>

      {!enabled ? (
        <div className="empty-state"><Medal size={55} strokeWidth={1.3} /><span className="leaderboard-note"><ShieldCheck size={14} />Uniquement des performances réelles</span><h2>Le classement ouvre avec les comptes joueurs.</h2><p>Les scores sont pour l’instant gardés sur votre appareil. Dès l’ouverture des comptes, vos meilleures parties apparaîtront ici.</p><Button asChild variant="hero"><Link to="/jeux">Jouer en attendant</Link></Button></div>
      ) : (
        <>
          <div className="board-tabs" role="tablist" aria-label="Choisir un classement">
            <button role="tab" aria-selected={tab === 'general'} className={tab === 'general' ? 'active' : ''} onClick={() => setTab('general')}>Général</button>
            {playable.map(g => <button key={g.slug} role="tab" aria-selected={tab === g.slug} className={tab === g.slug ? 'active' : ''} onClick={() => setTab(g.slug)}>{g.name}</button>)}
          </div>
          {failed ? <div className="empty-state"><h2>Classement indisponible</h2><p>Impossible de charger les scores pour le moment. Réessayez dans un instant.</p></div>
            : rows === null ? <p className="board-loading">Chargement…</p>
            : rows.length === 0 ? <div className="empty-state"><Medal size={55} strokeWidth={1.3} /><h2>Le podium attend ses premiers joueurs.</h2><p>Aucune partie n’a encore été enregistrée ici. Soyez le premier.</p><Button asChild variant="hero"><Link to="/jeux">Choisir un jeu</Link></Button></div>
            : <ol className="board" aria-label="Classement">
                {rows.map((r, i) => <li key={r.user_id} className={r.user_id === user?.id ? 'board-me' : ''}>
                  <span className="board-rank">{i + 1}</span><span className="board-avatar" aria-hidden>{avatarEmoji(r.avatar)}</span><span className="board-name">{r.pseudo}</span><strong>{r.value.toLocaleString('fr-FR')} {unit}</strong>
                </li>)}
              </ol>}
        </>
      )}
    </div>
  );
}
