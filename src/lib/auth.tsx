import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { User } from '@supabase/supabase-js';
import { backendEnabled, getSupabase } from './supabase';

export const avatars = [
  { id: 'lion', emoji: '🦁', label: 'Lion' }, { id: 'elephant', emoji: '🐘', label: 'Éléphant' },
  { id: 'girafe', emoji: '🦒', label: 'Girafe' }, { id: 'zebre', emoji: '🦓', label: 'Zèbre' },
  { id: 'guepard', emoji: '🐆', label: 'Guépard' }, { id: 'aigle', emoji: '🦅', label: 'Aigle' },
  { id: 'crocodile', emoji: '🐊', label: 'Crocodile' }, { id: 'hippopotame', emoji: '🦛', label: 'Hippopotame' },
] as const;
export const avatarEmoji = (id?: string) => avatars.find(a => a.id === id)?.emoji ?? '🦁';

export const PSEUDO_RE = /^[A-Za-z0-9_-]{3,20}$/;
export type Profile = { id: string; pseudo: string; avatar: string };
type Result = { ok: true; info?: string } | { ok: false; error: string };

type AuthValue = {
  enabled: boolean; loading: boolean; user: User | null; profile: Profile | null;
  signUp: (email: string, password: string, pseudo: string) => Promise<Result>;
  signIn: (email: string, password: string) => Promise<Result>;
  signOut: () => Promise<void>;
  updateProfile: (patch: Partial<Pick<Profile, 'pseudo' | 'avatar'>>) => Promise<Result>;
};

const Ctx = createContext<AuthValue>({
  enabled: false, loading: false, user: null, profile: null,
  signUp: async () => ({ ok: false, error: 'Les comptes ne sont pas encore activés.' }),
  signIn: async () => ({ ok: false, error: 'Les comptes ne sont pas encore activés.' }),
  signOut: async () => {}, updateProfile: async () => ({ ok: false, error: 'Les comptes ne sont pas encore activés.' }),
});
export const useAuth = () => useContext(Ctx);

const friendly = (message: string) => {
  if (/invalid login/i.test(message)) return 'E-mail ou mot de passe incorrect.';
  if (/already registered|already been registered/i.test(message)) return 'Un compte existe déjà avec cet e-mail.';
  if (/password/i.test(message)) return 'Mot de passe trop faible (8 caractères minimum).';
  if (/rate limit/i.test(message)) return 'Trop de tentatives. Réessayez dans quelques minutes.';
  if (/duplicate|unique/i.test(message)) return 'Ce pseudo est déjà pris.';
  return 'Une erreur est survenue. Réessayez.';
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(backendEnabled);

  const loadProfile = useCallback(async (u: User | null) => {
    const sb = getSupabase();
    if (!sb || !u) { setProfile(null); return; }
    const { data } = await sb.from('profiles').select('id, pseudo, avatar').eq('id', u.id).maybeSingle();
    setProfile((data as Profile | null) ?? null);
  }, []);

  useEffect(() => {
    const sb = getSupabase(); if (!sb) return;
    let active = true;
    sb.auth.getSession().then(({ data }) => { if (!active) return; setUser(data.session?.user ?? null); void loadProfile(data.session?.user ?? null).finally(() => active && setLoading(false)); });
    const { data: sub } = sb.auth.onAuthStateChange((_e, session) => { setUser(session?.user ?? null); void loadProfile(session?.user ?? null); });
    return () => { active = false; sub.subscription.unsubscribe(); };
  }, [loadProfile]);

  const value = useMemo<AuthValue>(() => ({
    enabled: backendEnabled, loading, user, profile,
    async signUp(email, password, pseudo) {
      const sb = getSupabase(); if (!sb) return { ok: false, error: 'Les comptes ne sont pas encore activés.' };
      if (!PSEUDO_RE.test(pseudo)) return { ok: false, error: 'Pseudo : 3 à 20 caractères (lettres, chiffres, - et _).' };
      if (password.length < 8) return { ok: false, error: 'Mot de passe : 8 caractères minimum.' };
      const { data: free } = await sb.rpc('pseudo_available', { p_pseudo: pseudo });
      if (free === false) return { ok: false, error: 'Ce pseudo est déjà pris.' };
      const { data, error } = await sb.auth.signUp({ email, password, options: { data: { pseudo } } });
      if (error) return { ok: false, error: friendly(error.message) };
      return data.session ? { ok: true } : { ok: true, info: 'Compte créé. Confirmez votre adresse e-mail grâce au lien reçu, puis connectez-vous.' };
    },
    async signIn(email, password) {
      const sb = getSupabase(); if (!sb) return { ok: false, error: 'Les comptes ne sont pas encore activés.' };
      const { error } = await sb.auth.signInWithPassword({ email, password });
      return error ? { ok: false, error: friendly(error.message) } : { ok: true };
    },
    async signOut() { await getSupabase()?.auth.signOut(); },
    async updateProfile(patch) {
      const sb = getSupabase(); if (!sb || !user) return { ok: false, error: 'Connexion requise.' };
      if (patch.pseudo !== undefined && !PSEUDO_RE.test(patch.pseudo)) return { ok: false, error: 'Pseudo : 3 à 20 caractères (lettres, chiffres, - et _).' };
      const { error } = await sb.from('profiles').update(patch).eq('id', user.id);
      if (error) return { ok: false, error: friendly(error.message) };
      await loadProfile(user); return { ok: true };
    },
  }), [loading, user, profile, loadProfile]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
