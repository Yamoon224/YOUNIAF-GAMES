import { useQuery } from '@tanstack/react-query';
import { games as baseGames, playableSlugs, type Game, type GameStatus, type UniverseSlug } from '@/data/games';
import { getSupabase } from './supabase';

/** Réglage d'un jeu saisi par l'administrateur (ligne de la table game_overrides). */
export type GameOverride = {
  slug: string; name: string | null; description: string | null; category: UniverseSlug | null; status: GameStatus | null;
  difficulty: string | null; duration: string | null; players: string | null; rules: string | null; cover_url: string | null; is_active: boolean;
};

/**
 * Fusionne le catalogue du code avec les réglages de l'administrateur.
 * - Les champs renseignés remplacent ceux du code ; les champs vides sont conservés.
 * - Un jeu ne peut s'afficher « Disponible » que s'il est réellement jouable (présent dans playableSlugs).
 * - Un jeu désactivé reçoit `active: false`.
 */
export function mergeCatalog(base: Game[], overrides: GameOverride[]): Game[] {
  const bySlug = new Map(overrides.map(o => [o.slug, o]));
  return base.map(game => {
    const o = bySlug.get(game.slug);
    if (!o) return { ...game, active: true };
    let status = o.status ?? game.status;
    if (status === 'Disponible' && !playableSlugs.includes(game.slug)) status = 'Bientôt disponible';
    return {
      ...game,
      name: o.name ?? game.name,
      description: o.description ?? game.description,
      category: o.category ?? game.category,
      status,
      image: o.cover_url ?? game.image,
      difficulty: o.difficulty ?? game.difficulty,
      duration: o.duration ?? game.duration,
      players: o.players ?? game.players,
      rules: o.rules ?? game.rules,
      active: o.is_active,
    };
  });
}

/** Jeux visibles par le public : actifs, et nommés (les emplacements sans nom restent des cartes « à venir »). */
export const visibleGames = (list: Game[]) => list.filter(g => g.active !== false);
export const findGame = (list: Game[], slug: string) => list.find(g => g.slug === slug && g.name !== null && g.active !== false);

const COLUMNS = 'slug, name, description, category, status, difficulty, duration, players, rules, cover_url, is_active';
export async function fetchOverrides(): Promise<GameOverride[]> {
  const sb = getSupabase(); if (!sb) return [];
  const { data, error } = await sb.from('game_overrides').select(COLUMNS);
  if (error) throw error;
  return (data ?? []) as GameOverride[];
}

/** Catalogue côté serveur ou dans un loader : se rabat sur le catalogue du code si le backend ne répond pas. */
export async function loadCatalog(): Promise<Game[]> {
  try { return mergeCatalog(baseGames, await fetchOverrides()); } catch { return mergeCatalog(baseGames, []); }
}

/** Catalogue côté interface. Sans backend, c'est exactement le catalogue du code. */
export function useCatalog() {
  const { data } = useQuery({ queryKey: ['catalog'], queryFn: loadCatalog, staleTime: 60_000, enabled: getSupabase() !== null });
  const all = data ?? mergeCatalog(baseGames, []);
  return { all, games: visibleGames(all) };
}

export type SiteContent = { announcement: string | null };
export async function fetchAnnouncement(): Promise<string | null> {
  const sb = getSupabase(); if (!sb) return null;
  const { data } = await sb.from('site_content').select('value').eq('key', 'announcement').maybeSingle();
  return (data?.value as string | undefined)?.trim() || null;
}
