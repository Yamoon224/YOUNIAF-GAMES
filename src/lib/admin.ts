import { getSupabase } from './supabase';
import type { GameOverride } from './catalog';

const sb = () => { const c = getSupabase(); if (!c) throw new Error('Backend non configuré.'); return c; };
const unwrap = <T,>(r: { data: T | null; error: { message: string } | null }): T => { if (r.error) throw new Error(r.error.message); return r.data as T; };

/** Le serveur décide : cette réponse ne sert qu'à afficher ou non l'interface. */
export async function checkIsAdmin(): Promise<boolean> {
  const c = getSupabase(); if (!c) return false;
  const { data, error } = await c.rpc('is_admin');
  return !error && data === true;
}

export type Stats = {
  users_total: number; users_7d: number; plays_total: number; plays_7d: number; active_players_7d: number;
  avg_duration_s: number | null; return_rate: number | null;
  by_game: { game_slug: string; plays: number; players: number; avg_duration_s: number; best_score: number }[];
  daily: { day: string; plays: number }[];
};
export const fetchStats = async () => unwrap(await sb().rpc('admin_stats')) as Stats;

export type AdminUser = { id: string; pseudo: string; avatar: string; email: string; created_at: string; is_banned: boolean; plays: number; last_play: string | null };
export const fetchUsers = async (search: string) => unwrap(await sb().rpc('admin_users', { p_search: search.trim(), p_limit: 100, p_offset: 0 })) as AdminUser[];
export const setBan = async (id: string, banned: boolean) => { unwrap(await sb().rpc('admin_set_ban', { p_user: id, p_banned: banned })); };

export type AdminScore = { id: number; user_id: string; pseudo: string; game_slug: string; score: number; duration_s: number; created_at: string };
export const fetchRecentScores = async (game: string | null) => unwrap(await sb().rpc('admin_recent_scores', { p_game: game, p_limit: 100 })) as AdminScore[];
export const deleteScore = async (id: number) => { const r = await sb().from('scores').delete().eq('id', id); if (r.error) throw new Error(r.error.message); };

export type OverrideInput = Omit<GameOverride, 'slug'>;
export async function saveOverride(slug: string, o: OverrideInput) {
  const r = await sb().from('game_overrides').upsert({ slug, ...o }, { onConflict: 'slug' }); if (r.error) throw new Error(r.error.message);
}
export async function resetOverride(slug: string) { const r = await sb().from('game_overrides').delete().eq('slug', slug); if (r.error) throw new Error(r.error.message); }

export const COVER_MAX_BYTES = 2 * 1024 * 1024;
export const COVER_TYPES = ['image/webp', 'image/png', 'image/jpeg'];
export async function uploadCover(slug: string, file: File): Promise<string> {
  if (!COVER_TYPES.includes(file.type)) throw new Error('Format accepté : WebP, PNG ou JPEG.');
  if (file.size > COVER_MAX_BYTES) throw new Error('Image trop lourde (2 Mo maximum).');
  const ext = file.type === 'image/png' ? 'png' : file.type === 'image/jpeg' ? 'jpg' : 'webp';
  const path = `${slug}-${Date.now()}.${ext}`;
  const c = sb();
  const up = await c.storage.from('covers').upload(path, file, { contentType: file.type, upsert: false });
  if (up.error) throw new Error(up.error.message);
  return c.storage.from('covers').getPublicUrl(path).data.publicUrl;
}

export async function saveAnnouncement(text: string | null) {
  const c = sb();
  const r = text ? await c.from('site_content').upsert({ key: 'announcement', value: text, updated_at: new Date().toISOString() }, { onConflict: 'key' }) : await c.from('site_content').delete().eq('key', 'announcement');
  if (r.error) throw new Error(r.error.message);
}
