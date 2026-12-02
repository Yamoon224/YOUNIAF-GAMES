import { Link } from '@tanstack/react-router';
import { ArrowUpRight, Clock3, Gamepad2, LockKeyhole, Sparkles } from 'lucide-react';
import type { Game } from '@/data/games';
import { getUniverse } from '@/data/games';

export function GameCard({ game }: { game: Game }) {
  if (!game.name) return (
    <article className="game-card reserved-card">
      <div className="reserved-art"><Gamepad2 /><span>LA SUITE S’ÉCRIT…</span><span className="slot-number">{String(game.id).padStart(2, '0')}</span></div>
      <div className="game-card-body"><span className="eyebrow text-muted-foreground">FUTURE COLLECTION</span><h3>Un nouvel univers à venir</h3><p className="text-sm text-muted-foreground">Un emplacement réservé aux prochaines créations.</p><div className="game-card-footer"><span><LockKeyhole size={13} /> À dévoiler</span></div></div>
    </article>
  );
  const universe = game.category ? getUniverse(game.category) : undefined;
  return (
    <Link to="/jeux/$slug" params={{ slug: game.slug }} className="game-card group" aria-label={`Découvrir ${game.name}`}>
      <div className="game-cover">
        {(game.image ?? universe?.image) && <img src={game.image ?? universe?.image} alt={`Illustration de ${game.name}`} loading="lazy" />}
        <span className={`status-badge ${game.status === 'En développement' ? 'status-development' : ''}`}><span />{game.status}</span>
        <span className="cover-arrow"><ArrowUpRight size={20} /></span>
      </div>
      <div className="game-card-body">
        <span className={`eyebrow universe-text-${universe?.slug ?? 'world'}`}>{universe?.name}</span>
        <h3>{game.name}</h3>
        <p>{game.description}</p>
        <div className="game-card-footer"><span><Gamepad2 size={14} />{universe?.slug === 'simulation' ? 'Gestion & stratégie' : universe?.slug === 'world' ? 'Langues & culture' : universe?.slug === 'challenge' ? 'Quiz & découverte' : 'Exploration & aventure'}</span><span>{game.status === 'En développement' ? <Sparkles size={14} /> : <Clock3 size={14} />}</span></div>
      </div>
    </Link>
  );
}
