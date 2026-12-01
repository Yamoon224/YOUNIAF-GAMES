import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { avatarEmoji } from '@/lib/auth';
import { fetchUsers, setBan, type AdminUser } from '@/lib/admin';

export function UsersPanel() {
  const qc = useQueryClient();
  const [search, setSearch] = useState('');
  const [term, setTerm] = useState('');
  const { data, error, isLoading } = useQuery({ queryKey: ['admin', 'users', term], queryFn: () => fetchUsers(term) });
  const ban = useMutation({
    mutationFn: ({ u, banned }: { u: AdminUser; banned: boolean }) => setBan(u.id, banned),
    onSuccess: () => { void qc.invalidateQueries({ queryKey: ['admin'] }); void qc.invalidateQueries({ queryKey: ['board'] }); },
  });
  const toggle = (u: AdminUser) => {
    const banned = !u.is_banned;
    if (window.confirm(banned ? `Suspendre ${u.pseudo} ? Ses scores disparaîtront du classement et il ne pourra plus en enregistrer.` : `Réactiver ${u.pseudo} ?`)) ban.mutate({ u, banned });
  };
  return (
    <div className="bac-panel">
      <h2>Joueurs</h2>
      <form className="admin-search" onSubmit={e => { e.preventDefault(); setTerm(search); }}>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Rechercher un pseudo ou un e-mail" aria-label="Rechercher un joueur" />
        <Button type="submit" variant="outline">Rechercher</Button>
      </form>
      {ban.error && <p className="ft-error" role="alert">{(ban.error as Error).message}</p>}
      {isLoading ? <p className="board-loading">Chargement…</p> : error ? <p className="ft-error" role="alert">Impossible de charger les joueurs.</p> :
        !data?.length ? <p>Aucun joueur trouvé.</p> :
        <div className="admin-scroll"><table className="admin-table"><thead><tr><th>Joueur</th><th>E-mail</th><th>Inscrit le</th><th>Parties</th><th>Dernière partie</th><th></th></tr></thead>
          <tbody>{data.map(u => <tr key={u.id} className={u.is_banned ? 'admin-banned' : ''}>
            <td><span aria-hidden>{avatarEmoji(u.avatar)}</span> {u.pseudo}{u.is_banned && <em> · suspendu</em>}</td>
            <td>{u.email}</td><td>{new Date(u.created_at).toLocaleDateString('fr-FR')}</td><td>{u.plays}</td>
            <td>{u.last_play ? new Date(u.last_play).toLocaleDateString('fr-FR') : '—'}</td>
            <td><Button size="sm" variant="outline" onClick={() => toggle(u)} disabled={ban.isPending}>{u.is_banned ? 'Réactiver' : 'Suspendre'}</Button></td>
          </tr>)}</tbody></table></div>}
    </div>
  );
}
