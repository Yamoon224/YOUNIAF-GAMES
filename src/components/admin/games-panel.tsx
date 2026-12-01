import { useEffect, useState, type FormEvent } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { games as baseGames, playableSlugs, universes, type Game, type GameStatus } from '@/data/games';
import { useCatalog } from '@/lib/catalog';
import { COVER_MAX_BYTES, resetOverride, saveOverride, uploadCover } from '@/lib/admin';

type Form = { name: string; description: string; category: string; status: GameStatus; difficulty: string; duration: string; players: string; rules: string; cover: string | null; active: boolean };
const toForm = (g: Game): Form => ({
  name: g.name ?? '', description: g.name ? g.description : '', category: g.category ?? '', status: g.status,
  difficulty: g.difficulty ?? '', duration: g.duration ?? '', players: g.players ?? '', rules: g.rules ?? '',
  cover: g.image?.startsWith('https://') ? g.image : null, active: g.active !== false,
});

export function GamesPanel() {
  const qc = useQueryClient();
  const { all } = useCatalog();
  const [slug, setSlug] = useState<string | null>(null);
  const game = all.find(g => g.slug === slug);
  const base = baseGames.find(g => g.slug === slug);
  const [form, setForm] = useState<Form | null>(null);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);
  const [uploading, setUploading] = useState(false);

  useEffect(() => { setForm(game ? toForm(game) : null); setMessage(null); }, [slug]); // eslint-disable-line react-hooks/exhaustive-deps

  const refresh = () => { void qc.invalidateQueries({ queryKey: ['catalog'] }); };
  const save = useMutation({
    mutationFn: async () => {
      if (!form || !base || !slug) return;
      const reserved = base.name === null;
      if (reserved && (form.name.trim().length < 2 || !form.category)) throw new Error('Pour définir un nouvel emplacement, renseignez au moins un nom et un univers.');
      // On n'enregistre que ce qui diffère du catalogue de base : le reste continue de suivre le code.
      const diff = (v: string, b: string | null) => { const t = v.trim(); return t === (b ?? '') ? null : t || null; };
      await saveOverride(slug, {
        name: diff(form.name, base.name), description: diff(form.description, reserved ? '' : base.description),
        category: form.category && form.category !== base.category ? (form.category as Form['category'] & Game['category']) : null,
        status: form.status !== base.status ? form.status : null,
        difficulty: diff(form.difficulty, base.difficulty), duration: diff(form.duration, base.duration), players: diff(form.players, base.players), rules: diff(form.rules, base.rules),
        cover_url: form.cover, is_active: form.active,
      });
    },
    onSuccess: () => { refresh(); setMessage({ ok: true, text: 'Modifications enregistrées.' }); },
    onError: (e: Error) => setMessage({ ok: false, text: e.message }),
  });
  const reset = useMutation({
    mutationFn: async () => { if (slug) await resetOverride(slug); },
    onSuccess: () => { refresh(); setMessage({ ok: true, text: 'Jeu rétabli aux valeurs d’origine.' }); },
    onError: (e: Error) => setMessage({ ok: false, text: e.message }),
  });

  const set = <K extends keyof Form>(k: K, v: Form[K]) => setForm(f => (f ? { ...f, [k]: v } : f));
  const onFile = async (file: File | undefined) => {
    if (!file || !slug) return;
    setUploading(true); setMessage(null);
    try { set('cover', await uploadCover(slug, file)); setMessage({ ok: true, text: 'Image envoyée. Enregistrez pour la publier.' }); }
    catch (e) { setMessage({ ok: false, text: (e as Error).message }); }
    finally { setUploading(false); }
  };
  const submit = (e: FormEvent) => { e.preventDefault(); save.mutate(); };

  return (
    <div className="admin-games">
      <div className="bac-panel">
        <h2>Collection ({all.length} emplacements)</h2>
        <ul className="admin-gamelist">
          {all.map(g => (
            <li key={g.slug} className={slug === g.slug ? 'selected' : ''}>
              <button type="button" onClick={() => setSlug(g.slug)}>
                <strong>{g.name ?? `Emplacement ${String(g.id).padStart(2, '0')}`}</strong>
                <small>{g.name ? g.status : 'À définir'}{g.active === false ? ' · désactivé' : ''}</small>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="bac-panel">
        {!game || !form || !base ? <p>Choisissez un jeu à modifier, ou un emplacement « À définir » pour ajouter un nouveau jeu.</p> : (
          <form className="admin-form" onSubmit={submit}>
            <h2>{base.name === null ? 'Définir un nouveau jeu' : `Modifier : ${base.name}`}</h2>
            <label className="admin-field">Nom<input value={form.name} onChange={e => set('name', e.target.value)} maxLength={80} /></label>
            <label className="admin-field">Description courte<textarea rows={2} value={form.description} onChange={e => set('description', e.target.value)} maxLength={600} /></label>
            <div className="admin-row">
              <label className="admin-field">Univers<select value={form.category} onChange={e => set('category', e.target.value)}><option value="">— choisir —</option>{universes.map(u => <option key={u.slug} value={u.slug}>{u.name}</option>)}</select></label>
              <label className="admin-field">Statut<select value={form.status} onChange={e => set('status', e.target.value as GameStatus)}>
                <option>En développement</option><option>Bientôt disponible</option><option disabled={!playableSlugs.includes(game.slug)}>Disponible</option></select></label>
            </div>
            {!playableSlugs.includes(game.slug) && <p className="admin-note">« Disponible » est réservé aux jeux réellement jouables : il sera proposé une fois le jeu développé et ajouté au site.</p>}
            <div className="admin-row">
              <label className="admin-field">Difficulté<input value={form.difficulty} onChange={e => set('difficulty', e.target.value)} maxLength={40} /></label>
              <label className="admin-field">Durée<input value={form.duration} onChange={e => set('duration', e.target.value)} maxLength={40} /></label>
              <label className="admin-field">Joueurs<input value={form.players} onChange={e => set('players', e.target.value)} maxLength={40} /></label>
            </div>
            <label className="admin-field">Règles<textarea rows={5} value={form.rules} onChange={e => set('rules', e.target.value)} maxLength={3000} /></label>
            <div className="admin-field">Couverture (WebP, PNG ou JPEG, {COVER_MAX_BYTES / 1024 / 1024} Mo max)
              {(form.cover ?? game.image) && <img className="admin-cover" src={form.cover ?? game.image ?? ''} alt="Aperçu de la couverture" />}
              <input type="file" accept="image/webp,image/png,image/jpeg" disabled={uploading} onChange={e => void onFile(e.target.files?.[0])} />
              {form.cover && <button type="button" className="auth-switch" onClick={() => set('cover', null)}>Revenir à l’image d’origine</button>}
            </div>
            <label className="ft-ad"><input type="checkbox" checked={form.active} onChange={e => set('active', e.target.checked)} /> Jeu actif (décochez pour le masquer au public et suspendre ses scores)</label>
            {message && <p className={message.ok ? 'auth-info' : 'ft-error'} role="status">{message.text}</p>}
            <div className="game-overlay-buttons" style={{ justifyContent: 'flex-start' }}>
              <Button type="submit" disabled={save.isPending || uploading}>Enregistrer</Button>
              <Button type="button" variant="outline" disabled={reset.isPending} onClick={() => { if (window.confirm('Rétablir toutes les valeurs d’origine de ce jeu ?')) reset.mutate(); }}>Rétablir l’original</Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
