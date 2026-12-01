import { useEffect, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { fetchAnnouncement } from '@/lib/catalog';
import { saveAnnouncement } from '@/lib/admin';

const MAX = 280;

export function ContentPanel() {
  const qc = useQueryClient();
  const { data } = useQuery({ queryKey: ['announcement'], queryFn: fetchAnnouncement });
  const [text, setText] = useState('');
  useEffect(() => { setText(data ?? ''); }, [data]);
  const save = useMutation({ mutationFn: (v: string | null) => saveAnnouncement(v), onSuccess: () => { void qc.invalidateQueries({ queryKey: ['announcement'] }); } });
  return (
    <div className="bac-panel">
      <h2>Bandeau d’annonce</h2>
      <p>Ce message s’affiche en haut de toutes les pages du site (tournoi, nouveau jeu, maintenance…). Laissez vide pour le retirer.</p>
      <label className="admin-field">Message ({text.length}/{MAX})
        <textarea rows={3} maxLength={MAX} value={text} onChange={e => setText(e.target.value)} placeholder="Ex. Le tournoi d’Abidjan Run commence samedi !" />
      </label>
      {save.error && <p className="ft-error" role="alert">{(save.error as Error).message}</p>}
      {save.isSuccess && <p className="auth-info" role="status">Enregistré.</p>}
      <div className="game-overlay-buttons" style={{ justifyContent: 'flex-start' }}>
        <Button onClick={() => save.mutate(text.trim() || null)} disabled={save.isPending}>Publier</Button>
        {data && <Button variant="outline" onClick={() => { setText(''); save.mutate(null); }} disabled={save.isPending}>Retirer le bandeau</Button>}
      </div>
    </div>
  );
}
