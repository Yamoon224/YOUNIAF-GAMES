import { useEffect, useRef, useState } from 'react';
import { Link } from '@tanstack/react-router';
import { submitScore, type SaveResult } from '@/lib/scores';

/** À afficher sur l'écran de fin d'une partie : enregistre le score une seule fois et en indique le résultat. */
export function ScoreSaver({ game, score, durationS }: { game: string; score: number; durationS: number }) {
  const [result, setResult] = useState<SaveResult | null>(null);
  const sent = useRef(false);
  useEffect(() => {
    if (sent.current) return; sent.current = true;
    void submitScore(game, score, durationS).then(setResult).catch(() => setResult({ status: 'error' }));
  }, [game, score, durationS]);

  if (!result || result.status === 'disabled') return null;
  if (result.status === 'guest') return <p className="score-note">Connectez-vous pour enregistrer vos scores et entrer au <Link to="/classement" className="underline">classement</Link>.</p>;
  if (result.status === 'saved') return <p className="score-note score-ok">Score enregistré{result.personalBest ? ' — nouveau record personnel !' : '.'} <Link to="/classement" className="underline">Voir le classement</Link></p>;
  return <p className="score-note">Ce score n’a pas pu être enregistré{result.message ? ` (${result.message})` : ''}.</p>;
}
