import { getSupabase } from './supabase';

export type SaveStatus = 'saved' | 'guest' | 'disabled' | 'error';
export type SaveResult = { status: SaveStatus; personalBest?: boolean; message?: string };

/** Envoie un score au serveur, qui le valide. Sans compte ou sans backend, la partie reste locale. */
export async function submitScore(game: string, score: number, durationS: number): Promise<SaveResult> {
  const sb = getSupabase();
  if (!sb) return { status: 'disabled' };
  const { data: sess } = await sb.auth.getSession();
  if (!sess.session) return { status: 'guest' };
  const { data, error } = await sb.rpc('submit_score', { p_game: game, p_score: Math.round(score), p_duration_s: Math.max(1, Math.round(durationS)) });
  if (error) return { status: 'error', message: error.message };
  return { status: 'saved', personalBest: Boolean((data as { personal_best?: boolean } | null)?.personal_best) };
}

export type BoardRow = { user_id: string; pseudo: string; avatar: string; value: number };

/** `game` = slug d'un jeu, ou « general » pour le classement général. */
export async function fetchLeaderboard(game: string, limit = 20): Promise<BoardRow[]> {
  const sb = getSupabase(); if (!sb) return [];
  if (game === 'general') {
    const { data, error } = await sb.from('leaderboard_general').select('user_id, pseudo, avatar, points').order('points', { ascending: false }).limit(limit);
    if (error) throw error;
    return (data ?? []).map(r => ({ user_id: r.user_id, pseudo: r.pseudo, avatar: r.avatar, value: r.points }));
  }
  const { data, error } = await sb.from('leaderboard_best').select('user_id, pseudo, avatar, score').eq('game_slug', game).order('score', { ascending: false }).limit(limit);
  if (error) throw error;
  return (data ?? []).map(r => ({ user_id: r.user_id, pseudo: r.pseudo, avatar: r.avatar, value: r.score }));
}

export type HistoryRow = { id: number; game_slug: string; score: number; duration_s: number; created_at: string };
export async function fetchHistory(userId: string, limit = 50): Promise<HistoryRow[]> {
  const sb = getSupabase(); if (!sb) return [];
  const { data, error } = await sb.from('scores').select('id, game_slug, score, duration_s, created_at').eq('user_id', userId).order('created_at', { ascending: false }).limit(limit);
  if (error) throw error;
  return (data ?? []) as HistoryRow[];
}

export async function fetchFavorites(userId: string): Promise<string[]> {
  const sb = getSupabase(); if (!sb) return [];
  const { data, error } = await sb.from('favorites').select('game_slug').eq('user_id', userId);
  if (error) throw error;
  return (data ?? []).map(r => r.game_slug as string);
}
export async function setFavorite(userId: string, game: string, on: boolean) {
  const sb = getSupabase(); if (!sb) return;
  const { error } = on ? await sb.from('favorites').insert({ user_id: userId, game_slug: game }) : await sb.from('favorites').delete().eq('user_id', userId).eq('game_slug', game);
  if (error) throw error;
}

export type Badge = { id: string; name: string; desc: string; earned: boolean };
/** Récompenses déduites de l'historique réel du joueur (affichage uniquement). */
export function computeBadges(history: HistoryRow[]): Badge[] {
  const games = new Set(history.map(h => h.game_slug));
  const best = (g: string) => Math.max(0, ...history.filter(h => h.game_slug === g).map(h => h.score));
  return [
    { id: 'first', name: 'Première partie', desc: 'Enregistrer un premier score.', earned: history.length >= 1 },
    { id: 'ten', name: 'Habitué', desc: 'Enregistrer 10 parties.', earned: history.length >= 10 },
    { id: 'explorer', name: 'Explorateur', desc: 'Jouer aux 3 jeux disponibles.', earned: games.size >= 3 },
    { id: 'runner', name: 'Coureur d’Abidjan', desc: 'Atteindre 1 500 points à Abidjan Run.', earned: best('abidjan-run') >= 1500 },
    { id: 'poly', name: 'Polyglotte', desc: 'Atteindre 100 points au Baccalauréat des langues.', earned: best('baccalaureat-des-langues') >= 100 },
    { id: 'chef', name: 'Chef d’entreprise', desc: 'Atteindre 400 000 points à Africa Food Tycoon.', earned: best('africa-food-tycoon') >= 400000 },
  ];
}
