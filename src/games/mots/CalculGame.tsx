import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowLeft, Play, RotateCcw, Timer } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScoreSaver } from '@/components/platform/score-saver';
import { CALCUL_SECONDS, newCalcul, submitCalcul, tickCalcul, type CalculState } from './engines';

const SLUG = 'calcul-mental-eclair';
const BEST_KEY = `youniaf:${SLUG}:best`;
const readBest = () => { try { return Number(localStorage.getItem(BEST_KEY)) || 0; } catch { return 0; } };
const writeBest = (v: number) => { try { localStorage.setItem(BEST_KEY, String(v)); } catch { /* stockage indisponible */ } };

export function CalculGame() {
  const game = useRef<CalculState>(newCalcul());
  const [, bump] = useState(0);
  const [mode, setMode] = useState<'ready' | 'playing' | 'done'>('ready');
  const [input, setInput] = useState('');
  const [flash, setFlash] = useState<'ok' | 'ko' | null>(null);
  const [best, setBest] = useState(0);
  const [record, setRecord] = useState(false);
  const [runId, setRunId] = useState(0);
  const startedAt = useRef(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const refresh = () => bump(n => n + 1);

  useEffect(() => setBest(readBest()), []);
  const start = () => { game.current = newCalcul(); setInput(''); setFlash(null); setRecord(false); startedAt.current = Date.now(); setRunId(n => n + 1); setMode('playing'); refresh(); setTimeout(() => inputRef.current?.focus(), 50); };

  useEffect(() => {
    if (mode !== 'playing') return; let last = performance.now();
    const id = window.setInterval(() => {
      const now = performance.now(); const s = game.current; tickCalcul(s, (now - last) / 1000); last = now;
      if (s.over) { if (s.points > readBest()) { writeBest(s.points); setBest(s.points); setRecord(true); } setMode('done'); }
      refresh();
    }, 250);
    return () => window.clearInterval(id);
  }, [mode]);

  const submit = (e: FormEvent) => { e.preventDefault(); if (!input.trim()) return; const ok = submitCalcul(game.current, input); setFlash(ok ? 'ok' : 'ko'); setInput(''); refresh(); inputRef.current?.focus(); };

  const s = game.current;
  return (
    <section className="page-container game-play bac">
      <div className="game-play-bar">
        <Button asChild variant="ghost" size="sm"><Link to="/jeux/$slug" params={{ slug: SLUG }}><ArrowLeft size={15} />Fiche du jeu</Link></Button>
        <h1>Calcul mental éclair</h1>
        <Button variant="outline" size="sm" onClick={() => setMode('ready')} aria-label="Recommencer"><RotateCcw size={15} /></Button>
      </div>

      {mode === 'ready' && <div className="bac-panel bac-center"><h2>Calculez le plus vite possible</h2>
        <p>Vous avez {CALCUL_SECONDS} secondes pour résoudre un maximum d’opérations, de plus en plus difficiles. Tapez la réponse puis appuyez sur Entrée. Chaque bonne réponse rapporte 100 points, avec un bonus quand vous enchaînez sans erreur. Une erreur ne retire rien, mais brise la série.</p>
        {best > 0 && <p>Meilleur score : <strong>{best}</strong></p>}<Button size="lg" onClick={start}><Play size={16} />Commencer</Button></div>}

      {mode === 'playing' && <form className="bac-panel bac-center" onSubmit={submit}>
        <div className="bac-status" style={{ width: '100%' }}><span className="quiz-score">{s.points} pts</span><span>Série {s.streak}</span><span className={s.timeLeft <= 10 ? 'bac-time bac-time-low' : 'bac-time'} role="timer"><Timer size={14} style={{ display: 'inline' }} /> {Math.ceil(s.timeLeft)}s</span></div>
        <div className="calc-question" aria-live="polite">{s.q.text} = ?</div>
        <input ref={inputRef} className="ana-input calc-input" value={input} onChange={e => { setInput(e.target.value.replace(/[^0-9-]/g, '')); setFlash(null); }} inputMode="numeric" autoComplete="off" aria-label="Votre réponse" placeholder="Réponse" />
        {flash === 'ko' && <p className="ft-error" role="alert">Raté ! Nouvelle chance avec la même opération.</p>}
        {flash === 'ok' && <p className="auth-info" role="status">Juste !</p>}
        <Button type="submit" size="lg">Valider</Button>
      </form>}

      {mode === 'done' && <div className="bac-panel bac-center"><h2>Temps écoulé !</h2>
        <p className="game-final">Score : <strong>{s.points}</strong> · {s.solved} bonne{s.solved > 1 ? 's' : ''} réponse{s.solved > 1 ? 's' : ''} · {s.wrong} erreur{s.wrong > 1 ? 's' : ''}</p>
        {record ? <p className="game-record">Nouveau record !</p> : <p>Record : {best}</p>}
        <ScoreSaver key={runId} game={SLUG} score={s.points} durationS={(Date.now() - startedAt.current) / 1000} />
        <div className="game-overlay-buttons"><Button size="lg" onClick={start}><RotateCcw size={16} />Rejouer</Button><Button asChild size="lg" variant="outline"><Link to="/jeux">Retour au catalogue</Link></Button></div></div>}
    </section>
  );
}
