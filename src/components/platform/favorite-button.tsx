import { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/lib/auth';
import { useAuthDialog } from './auth-dialog';
import { fetchFavorites, setFavorite } from '@/lib/scores';

export function FavoriteButton({ slug }: { slug: string }) {
  const { enabled, user } = useAuth();
  const openAuth = useAuthDialog();
  const [fav, setFav] = useState(false);
  const [busy, setBusy] = useState(false);
  useEffect(() => { if (!user) { setFav(false); return; } void fetchFavorites(user.id).then(f => setFav(f.includes(slug))).catch(() => {}); }, [user, slug]);
  if (!enabled) return null;
  const toggle = async () => {
    if (!user) { openAuth(); return; }
    setBusy(true);
    try { await setFavorite(user.id, slug, !fav); setFav(!fav); } finally { setBusy(false); }
  };
  return <Button variant="outline" onClick={toggle} disabled={busy} aria-pressed={fav}><Heart size={16} fill={fav ? 'currentColor' : 'none'} />{fav ? 'Dans mes favoris' : 'Ajouter aux favoris'}</Button>;
}
