import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCatalog } from '@/lib/catalog';
import { deleteScore, fetchRecentScores } from '@/lib/admin';

export function ScoresPanel() {
  const qc = useQueryClient();
  const { all } = useCatalog();
  const [game, setGame] = useState('');
  const { data, error, isLoading } = useQuery({ queryKey: ['admin', 'scores', game], queryFn: () => fetchRecentScores(game || null) });
  const del = useMutation({ mutationFn: deleteScore, onSuccess: () => { void qc.invalidateQueries({ queryKey: ['admin'] }); } });
  const nameOf = (slug: string) => all.find(g => g.slug === slug)?.name ?? slug;
  const playable = all.filter(g => g.status === 'Disponible');
  return (
    <div className="bac-panel">
      <h2>Scores récents</h2>
      <label className="admin-field">Jeu
        <select value={game} onChange={e => setGame(e.target.value)}><option value="">Tous les jeux</option>{playable.map(g => <option key={g.slug} value={g.slug}>{g.name}</option>)}</select>
      </label>
      {del.error && <p className="ft-error" role="alert">{(del.error as Error).message}</p>}
      {isLoading ? <p className="board-loading">Chargement…</p> : error ? <p className="ft-error" role="alert">Impossible de charger les scores.</p> :
        !data?.length ? <p>Aucun score enregistré.</p> :
        <div className="admin-scroll"><table className="admin-table"><thead><tr><th>Date</th><th>Joueur</th><th>Jeu</th><th>Score</th><th>Durée</th><th></th></tr></thead>
          <tbody>{data.map(s => <tr key={s.id}>
            <td>{new Date(s.created_at).toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' })}</td><td>{s.pseudo}</td><td>{nameOf(s.game_slug)}</td>
            <td>{s.score.toLocaleString('fr-FR')}</td><td>{s.duration_s} s</td>
            <td><Button size="sm" variant="outline" aria-label={`Supprimer le score de ${s.pseudo}`} onClick={() => { if (window.confirm('Supprimer ce score définitivement ?')) del.mutate(s.id); }}><Trash2 size={14} /></Button></td>
          </tr>)}</tbody></table></div>}
      <p className="admin-note">Supprimez un score suspect ; pour écarter un joueur de façon durable, suspendez son compte dans l’onglet Joueurs.</p>
    </div>
  );
}
