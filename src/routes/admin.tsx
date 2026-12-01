import { useState } from 'react';
import { createFileRoute, Link } from '@tanstack/react-router';
import { useQuery } from '@tanstack/react-query';
import { ChevronRight, ShieldAlert, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/lib/auth';
import { checkIsAdmin } from '@/lib/admin';
import { useAuthDialog } from '@/components/platform/auth-dialog';
import { DashboardPanel } from '@/components/admin/dashboard-panel';
import { GamesPanel } from '@/components/admin/games-panel';
import { UsersPanel } from '@/components/admin/users-panel';
import { ScoresPanel } from '@/components/admin/scores-panel';
import { ContentPanel } from '@/components/admin/content-panel';

export const Route = createFileRoute('/admin')({
  head: () => ({ meta: [{ title: 'Administration — YOUNIAF GAMES' }, { name: 'robots', content: 'noindex, nofollow' }] }),
  component: Admin,
});

const tabs = [
  { id: 'dashboard', label: 'Tableau de bord' }, { id: 'games', label: 'Jeux' }, { id: 'users', label: 'Joueurs' },
  { id: 'scores', label: 'Scores' }, { id: 'content', label: 'Contenu' },
] as const;
type Tab = typeof tabs[number]['id'];

function Gate({ title, text, action }: { title: string; text: string; action?: React.ReactNode }) {
  return <div className="page-container empty-state"><ShieldAlert size={40} /><h1>{title}</h1><p>{text}</p>{action}</div>;
}

function Admin() {
  const { enabled, loading, user } = useAuth();
  const openAuth = useAuthDialog();
  const [tab, setTab] = useState<Tab>('dashboard');
  // Le serveur est seul juge : même si cette vérification est contournée, chaque action admin est refusée par la base.
  const { data: isAdmin, isLoading } = useQuery({ queryKey: ['admin', 'is-admin', user?.id], queryFn: checkIsAdmin, enabled: enabled && !!user, staleTime: 5 * 60_000 });

  if (!enabled) return <Gate title="Administration indisponible" text="L’espace administrateur s’active avec le backend (voir docs/ADMIN.md)." />;
  if (loading || (user && isLoading)) return <div className="page-container"><p className="board-loading">Vérification des accès…</p></div>;
  if (!user) return <Gate title="Espace réservé" text="Connectez-vous avec le compte administrateur." action={<Button onClick={openAuth}>Connexion</Button>} />;
  if (!isAdmin) return <Gate title="Accès refusé" text="Ce compte n’est pas autorisé à administrer la plateforme." action={<Button asChild variant="outline"><Link to="/">Retour à l’accueil</Link></Button>} />;

  return (
    <div className="page-container admin">
      <div className="breadcrumb"><Link to="/">Accueil</Link><ChevronRight size={12} /><span>Administration</span></div>
      <h1><ShieldCheck size={26} /> Administration</h1>
      <div className="board-tabs" role="tablist" aria-label="Sections">
        {tabs.map(t => <button key={t.id} role="tab" aria-selected={tab === t.id} className={tab === t.id ? 'active' : ''} onClick={() => setTab(t.id)}>{t.label}</button>)}
      </div>
      {tab === 'dashboard' && <DashboardPanel />}
      {tab === 'games' && <GamesPanel />}
      {tab === 'users' && <UsersPanel />}
      {tab === 'scores' && <ScoresPanel />}
      {tab === 'content' && <ContentPanel />}
    </div>
  );
}
