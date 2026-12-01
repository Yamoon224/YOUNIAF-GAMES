import { useQuery } from '@tanstack/react-query';
import { useCatalog } from '@/lib/catalog';
import { fetchStats } from '@/lib/admin';

const fmt = (n: number | null | undefined, suffix = '') => (n === null || n === undefined ? '—' : `${n.toLocaleString('fr-FR')}${suffix}`);
const dur = (s: number | null | undefined) => (s ? (s >= 120 ? `${Math.round(s / 60)} min` : `${s} s`) : '—');

export function DashboardPanel() {
  const { all } = useCatalog();
  const { data: s, error, isLoading } = useQuery({ queryKey: ['admin', 'stats'], queryFn: fetchStats });
  if (isLoading) return <p className="board-loading">Chargement…</p>;
  if (error || !s) return <p className="ft-error" role="alert">Impossible de charger les statistiques.</p>;
  const max = Math.max(1, ...s.daily.map(d => d.plays));
  const nameOf = (slug: string) => all.find(g => g.slug === slug)?.name ?? slug;
  const tiles: [string, string, string?][] = [
    ['Joueurs inscrits', fmt(s.users_total), `+${s.users_7d} sur 7 jours`],
    ['Parties enregistrées', fmt(s.plays_total), `${fmt(s.plays_7d)} sur 7 jours`],
    ['Joueurs actifs', fmt(s.active_players_7d), 'sur 7 jours'],
    ['Durée moyenne', dur(s.avg_duration_s), 'par partie'],
    ['Taux de retour', s.return_rate === null ? '—' : `${s.return_rate} %`, 'joueurs revenus un autre jour'],
  ];
  return (
    <div className="admin-stack">
      <div className="admin-tiles">{tiles.map(([label, value, hint]) => <div key={label}><span>{label}</span><strong>{value}</strong>{hint && <small>{hint}</small>}</div>)}</div>

      <div className="bac-panel">
        <h2>Parties des 14 derniers jours</h2>
        <div className="admin-bars" role="img" aria-label={`Parties par jour, maximum ${max}`}>
          {s.daily.map(d => <div key={d.day} title={`${new Date(d.day).toLocaleDateString('fr-FR')} : ${d.plays}`}><i style={{ height: `${(d.plays / max) * 100}%` }} /><span>{new Date(d.day).getDate()}</span></div>)}
        </div>
      </div>

      <div className="bac-panel">
        <h2>Jeux les plus populaires</h2>
        {s.by_game.length === 0 ? <p>Aucune partie enregistrée pour l’instant.</p> :
          <table className="admin-table"><thead><tr><th>Jeu</th><th>Parties</th><th>Joueurs</th><th>Durée moy.</th><th>Meilleur score</th></tr></thead>
            <tbody>{s.by_game.map(g => <tr key={g.game_slug}><td>{nameOf(g.game_slug)}</td><td>{fmt(g.plays)}</td><td>{fmt(g.players)}</td><td>{dur(g.avg_duration_s)}</td><td>{fmt(g.best_score)}</td></tr>)}</tbody></table>}
      </div>

      <p className="admin-note">Ces chiffres ne comptent que les parties de joueurs connectés. Les visiteurs, les revenus et les partenaires ne sont pas encore mesurés : ils demanderont un outil d’audience et le module de paiement (phase 6).</p>
    </div>
  );
}
