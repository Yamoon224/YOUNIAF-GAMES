import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowLeft, Check, CircleHelp, Play, RotateCcw, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScoreSaver } from '@/components/platform/score-saver';
import { categories } from './data';
import { ROUNDS, ROUND_SECONDS, examples, pickLetters, scoreRound, type RoundResult } from './engine';

const BEST_KEY = 'youniaf:baccalaureat:best';
const readBest = () => { try { return Number(localStorage.getItem(BEST_KEY)) || 0; } catch { return 0; } };
const writeBest = (v: number) => { try { localStorage.setItem(BEST_KEY, String(v)); } catch { /* stockage indisponible */ } };

type Phase = 'ready' | 'playing' | 'review' | 'done';

export function Baccalaureat() {
  const [phase, setPhase] = useState<Phase>('ready');
  const [letters, setLetters] = useState<string[]>([]);
  const [round, setRound] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [left, setLeft] = useState(ROUND_SECONDS);
  const [results, setResults] = useState<RoundResult[]>([]);
  const [history, setHistory] = useState<Record<string, string>[]>([]);
  const [best, setBest] = useState(0);
  const [record, setRecord] = useState(false);
  const answersRef = useRef(answers); answersRef.current = answers;
  const deadline = useRef(0);
  const startedAt = useRef(0);
  const [runId, setRunId] = useState(0);

  useEffect(() => setBest(readBest()), []);

  const start = useCallback(() => {
    setLetters(pickLetters(ROUNDS)); setRound(0); setResults([]); setHistory([]); setRecord(false); startedAt.current = Date.now(); setRunId(n => n + 1); beginRound();
  }, []);
  function beginRound() { setAnswers({}); deadline.current = Date.now() + ROUND_SECONDS * 1000; setLeft(ROUND_SECONDS); setPhase('playing'); }

  const finishRound = useCallback((secondsLeft: number) => {
    setHistory(prev => [...prev, answersRef.current]);
    setResults(prev => [...prev, scoreRound(letters[prev.length] ?? '', answersRef.current, secondsLeft)]);
    setPhase('review');
  }, [letters]);

  // chronomètre basé sur l'horloge (insensible aux onglets en arrière-plan)
  useEffect(() => {
    if (phase !== 'playing') return;
    const id = window.setInterval(() => {
      const s = Math.max(0, Math.ceil((deadline.current - Date.now()) / 1000));
      setLeft(s);
      if (s <= 0) { window.clearInterval(id); finishRound(0); }
    }, 250);
    return () => window.clearInterval(id);
  }, [phase, finishRound]);

  const total = results.reduce((t, r) => t + r.points, 0);
  const next = () => {
    if (round + 1 < ROUNDS) { setRound(round + 1); beginRound(); return; }
    if (total > best) { setBest(total); writeBest(total); setRecord(true); }
    setPhase('done');
  };
  const letter = letters[round] ?? '';
  const last = results[results.length - 1];

  return (
    <section className="page-container game-play bac">
      <div className="game-play-bar">
        <Button asChild variant="ghost" size="sm"><Link to="/jeux/$slug" params={{ slug: 'baccalaureat-des-langues' }}><ArrowLeft size={15} />Fiche du jeu</Link></Button>
        <h1>Baccalauréat des langues</h1>
        <Button variant="outline" size="sm" onClick={() => setPhase('ready')} aria-label="Recommencer"><RotateCcw size={15} /></Button>
      </div>

      {phase === 'ready' && <div className="bac-panel bac-center">
        <h2>Prêt pour {ROUNDS} manches ?</h2>
        <p>Une lettre est tirée au sort. En {ROUND_SECONDS} secondes, trouvez un mot africain commençant par cette lettre dans chaque catégorie : pays, ville, langue, plat et animal.</p>
        {best > 0 && <p>Meilleur score : <strong>{best}</strong></p>}
        <Button size="lg" onClick={start}><Play size={16} />Commencer</Button>
      </div>}

      {phase === 'playing' && <form className="bac-panel" onSubmit={(e) => { e.preventDefault(); finishRound(left); }}>
        <div className="bac-status"><span>Manche {round + 1}/{ROUNDS}</span><span className="bac-letter" aria-label={`Lettre ${letter.toUpperCase()}`}>{letter.toUpperCase()}</span><span className={left <= 10 ? 'bac-time bac-time-low' : 'bac-time'} role="timer">{left}s</span></div>
        <div className="bac-fields">
          {categories.map((c, i) => (
            <label key={c.id}><span>{c.label}<small>{c.hint}</small></span>
              <input autoFocus={i === 0} autoComplete="off" autoCapitalize="words" spellCheck={false} value={answers[c.id] ?? ''} placeholder={`${letter.toUpperCase()}…`} onChange={e => setAnswers({ ...answers, [c.id]: e.target.value })} />
            </label>
          ))}
        </div>
        <Button size="lg" type="submit"><Check size={16} />Valider la manche</Button>
        <p className="bac-bonus">Les 5 catégories justes rapportent en plus 1 point par seconde restante.</p>
      </form>}

      {phase === 'review' && last && <div className="bac-panel">
        <h2>Manche {round + 1} · lettre {last.letter.toUpperCase()} · {last.points} pts{last.bonus > 0 && ` (dont ${last.bonus} de bonus)`}</h2>
        <ul className="bac-review">
          {categories.map(c => { const v = last.verdicts[c.id]; const ok = v === 'valid'; return (
            <li key={c.id} className={ok ? 'ok' : 'ko'}>
              {ok ? <Check size={16} /> : v === 'empty' ? <CircleHelp size={16} /> : <X size={16} />}
              <div><strong>{c.label}</strong>
                <span>{history[history.length - 1]?.[c.id]?.trim() || '—'}</span>
                <small>{ok ? '+10 pts' : v === 'wrong-letter' ? `Ne commence pas par ${last.letter.toUpperCase()}` : v === 'unknown' ? 'Non reconnu dans notre liste' : 'Sans réponse'}{!ok && <> · Exemples : {examples(c, last.letter).join(', ')}</>}</small>
              </div>
            </li>); })}
        </ul>
        <Button size="lg" onClick={next}>{round + 1 < ROUNDS ? 'Manche suivante' : 'Voir mon score final'}</Button>
      </div>}

      {phase === 'done' && <div className="bac-panel bac-center">
        <h2>Partie terminée</h2>
        <p className="game-final">Score : <strong>{total}</strong> / {ROUNDS * (categories.length * 10 + ROUND_SECONDS)}</p>
        {record ? <p className="game-record">Nouveau record !</p> : <p>Record : {best}</p>}
        <ScoreSaver key={runId} game="baccalaureat-des-langues" score={total} durationS={(Date.now() - startedAt.current) / 1000} />
        <div className="game-overlay-buttons"><Button size="lg" onClick={start}><RotateCcw size={16} />Rejouer</Button><Button asChild size="lg" variant="outline"><Link to="/jeux">Retour au catalogue</Link></Button></div>
      </div>}
    </section>
  );
}
