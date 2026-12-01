import { createContext, useContext, useState, type FormEvent, type ReactNode } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowUpRight, UserRound } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { useAuth } from '@/lib/auth';

const DialogCtx = createContext<() => void>(() => {});
export const useAuthDialog = () => useContext(DialogCtx);
/** Fournit `openAuth()` à toute l'application et affiche la fenêtre de connexion. */
export function AuthDialogProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return <DialogCtx.Provider value={() => setOpen(true)}>{children}<AuthDialog open={open} onOpenChange={setOpen} /></DialogCtx.Provider>;
}

function AuthDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (v: boolean) => void }) {
  const { enabled, signIn, signUp } = useAuth();
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState(''); const [password, setPassword] = useState(''); const [pseudo, setPseudo] = useState('');
  const [error, setError] = useState<string | null>(null); const [info, setInfo] = useState<string | null>(null); const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault(); setBusy(true); setError(null); setInfo(null);
    const r = mode === 'login' ? await signIn(email.trim(), password) : await signUp(email.trim(), password, pseudo.trim());
    setBusy(false);
    if (!r.ok) { setError(r.error); return; }
    if (r.info) { setInfo(r.info); setMode('login'); return; }
    setPassword(''); onOpenChange(false);
  }

  if (!enabled) return (
    <Dialog open={open} onOpenChange={onOpenChange}><DialogContent>
      <span className="dialog-emblem"><UserRound size={28} /></span>
      <DialogTitle className="text-2xl">Les comptes arrivent bientôt.</DialogTitle>
      <DialogDescription>La création de compte n’est pas encore ouverte. En attendant, tous les jeux restent accessibles en mode invité : votre meilleur score est gardé sur cet appareil.</DialogDescription>
      <Button asChild onClick={() => onOpenChange(false)}><Link to="/jeux">Découvrir la collection <ArrowUpRight /></Link></Button>
    </DialogContent></Dialog>
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}><DialogContent>
      <span className="dialog-emblem"><UserRound size={28} /></span>
      <DialogTitle className="text-2xl">{mode === 'login' ? 'Connexion' : 'Créer mon compte'}</DialogTitle>
      <DialogDescription>{mode === 'login' ? 'Retrouvez vos scores, vos favoris et votre progression.' : 'Un compte permet d’enregistrer vos scores et d’apparaître au classement. Il reste facultatif pour jouer.'}</DialogDescription>
      <form className="auth-form" onSubmit={submit}>
        {mode === 'signup' && <label>Pseudo<input value={pseudo} onChange={e => setPseudo(e.target.value)} required minLength={3} maxLength={20} autoComplete="nickname" placeholder="Ex. LionDAbidjan" /></label>}
        <label>E-mail<input type="email" value={email} onChange={e => setEmail(e.target.value)} required autoComplete="email" /></label>
        <label>Mot de passe<input type="password" value={password} onChange={e => setPassword(e.target.value)} required minLength={8} autoComplete={mode === 'login' ? 'current-password' : 'new-password'} /></label>
        {error && <p className="ft-error" role="alert">{error}</p>}
        {info && <p className="auth-info" role="status">{info}</p>}
        <Button type="submit" disabled={busy}>{busy ? 'Un instant…' : mode === 'login' ? 'Me connecter' : 'Créer mon compte'}</Button>
      </form>
      <button type="button" className="auth-switch" onClick={() => { setMode(mode === 'login' ? 'signup' : 'login'); setError(null); setInfo(null); }}>
        {mode === 'login' ? 'Pas encore de compte ? Créer un compte' : 'Déjà un compte ? Se connecter'}
      </button>
    </DialogContent></Dialog>
  );
}
