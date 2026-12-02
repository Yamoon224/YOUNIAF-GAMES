import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowLeft, Check, Play, RotateCcw, SkipForward, Timer } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScoreSaver } from '@/components/platform/score-saver';
import { ANAGRAM_SECONDS, newAnagram, skipAnagram, submitAnagram, tickAnagram, type AnagramState } from './engines';

const SLUG = 'anagrammes-dafrique';
const BEST_KEY = `youniaf:${SLUG}:best`;
const readBest = () => { try { return Number(localStorage.getItem(BEST_KEY)) || 0; } catch { return 0; } };
const writeBest = (v: number) => { try { localStorage.setItem(BEST_KEY, String(v)); } catch { /* stockage indisponible */ } };

export function AnagramGame() {
  const game = useRef<AnagramState>(newAnagram());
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
  const start = () => { game.current = newAnagram(); setInput(''); setFlash(null); setRecord(false); startedAt.current = Date.now(); setRunId(n => n + 1); setMode('playing'); refresh(); setTimeout(() => inputRef.current?.focus(), 50); };

  useEffect(() => {
    if (mode !== 'playing') return; let last = performance.now();
    const id = window.setInterval(() => {
      const now = performance.now(); const s = game.current; tickAnagram(s, (now - last) / 1000); last = now;
      if (s.over) { if (s.points > readBest()) { writeBest(s.points); setBest(s.points); setRecord(true); } setMode('done'); }
      refresh();
    }, 250);
    return () => window.clearInterval(id);
  }, [mode]);

  const submit = (e: FormEvent) => { e.preventDefault(); const ok = submitAnagram(game.current, input); setFlash(ok ? 'ok' : 'ko'); if (ok) setInput(''); refresh(); inputRef.current?.focus(); };
  const skip = () => { skipAnagram(game.current); setInput(''); setFlash(null); refresh(); inputRef.current?.focus(); };

  const s = game.current;
  return (
    <section className="page-container game-play bac">
      <div className="game-play-bar">
        <Button asChild variant="ghost" size="sm"><Link to="/jeux/$slug" params={{ slug: SLUG }}><ArrowLeft size={15} />Fiche du jeu</Link></Button>
        <h1>Anagrammes d’Afrique</h1>
        <Button variant="outline" size="sm" onClick={() => setMode('ready')} aria-label="Recommencer"><RotateCcw size={15} /></Button>
      </div>

      {mode === 'ready' && <div className="bac-panel bac-center"><h2>Remettez les lettres dans l’ordre</h2>
        <p>Les lettres d’un pays, d’une ville, d’une langue, d’un plat ou d’un animal d’Afrique sont mélangées. Retrouvez le mot ! Vous avez {ANAGRAM_SECONDS} secondes : chaque mot trouvé rapporte 100 points, plus un bonus pour les enchaînements. Vous pouvez passer un mot sans pénalité (mais cela brise la série).</p>
        {best > 0 && <p>Meilleur score : <strong>{best}</strong></p>}<Button size="lg" onClick={start}><Play size={16} />Commencer</Button></div>}

      {mode === 'playing' && <form className="bac-panel" onSubmit={submit}>
        <div className="bac-status"><span className="sim-theme">{s.current.hint}</span><span className="quiz-score">{s.points} pts · série {s.streak}</span><span className={s.timeLeft <= 10 ? 'bac-time bac-time-low' : 'bac-time'} role="timer"><Timer size={14} style={{ display: 'inline' }} /> {Math.ceil(s.timeLeft)}s</span></div>
        <div className="ana-tiles" aria-label={`Lettres mélangées : ${s.scrambled.split('').join(' ')}`}>{[...s.scrambled].map((l, i) => <span key={i}>{l}</span>)}</div>
        <input ref={inputRef} className="ana-input" value={input} onChange={e => { setInput(e.target.value); setFlash(null); }} autoComplete="off" autoCapitalize="characters" spellCheck={false} placeholder="Votre réponse" aria-label="Votre réponse" />
        {flash === 'ko' && <p className="ft-error" role="alert">Ce n’est pas le bon mot, essayez encore.</p>}
        {flash === 'ok' && <p className="auth-info" role="status">Bien joué !</p>}
        <div className="game-overlay-buttons" style={{ justifyContent: 'flex-start' }}><Button type="submit" size="lg"><Check size={16} />Valider</Button><Button type="button" variant="outline" size="lg" onClick={skip}><SkipForward size={16} />Passer</Button></div>
      </form>}

      {mode === 'done' && <div className="bac-panel bac-center"><h2>Temps écoulé !</h2>
        <p className="game-final">Score : <strong>{s.points}</strong> · {s.solved} mot{s.solved > 1 ? 's' : ''} trouvé{s.solved > 1 ? 's' : ''}</p>
        {record ? <p className="game-record">Nouveau record !</p> : <p>Record : {best}</p>}
        <ScoreSaver key={runId} game={SLUG} score={s.points} durationS={(Date.now() - startedAt.current) / 1000} />
        <div className="game-overlay-buttons"><Button size="lg" onClick={start}><RotateCcw size={16} />Rejouer</Button><Button asChild size="lg" variant="outline"><Link to="/jeux">Retour au catalogue</Link></Button></div></div>}
    </section>
  );
}
