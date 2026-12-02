import { useEffect, useRef, useState } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowLeft, Play, RotateCcw, Timer } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScoreSaver } from '@/components/platform/score-saver';
import { MEMORY_PAIRS, flipCard, hideMismatch, memoryDone, memoryScore, newMemory, type MemoryState } from './engines';
import { memoryKinds } from './wordbank';

const SLUG = 'memoire-des-cultures';
const BEST_KEY = `youniaf:${SLUG}:best`;
const readBest = () => { try { return Number(localStorage.getItem(BEST_KEY)) || 0; } catch { return 0; } };
const writeBest = (v: number) => { try { localStorage.setItem(BEST_KEY, String(v)); } catch { /* stockage indisponible */ } };

export function MemoryGame() {
  const game = useRef<MemoryState>(newMemory());
  const [, bump] = useState(0);
  const [mode, setMode] = useState<'ready' | 'playing' | 'done'>('ready');
  const [seconds, setSeconds] = useState(0);
  const [best, setBest] = useState(0);
  const [record, setRecord] = useState(false);
  const [runId, setRunId] = useState(0);
  const startedAt = useRef(0);
  const refresh = () => bump(n => n + 1);

  useEffect(() => setBest(readBest()), []);
  const start = () => { game.current = newMemory(); setSeconds(0); setRecord(false); startedAt.current = Date.now(); setRunId(n => n + 1); setMode('playing'); refresh(); };

  useEffect(() => {
    if (mode !== 'playing') return;
    const id = window.setInterval(() => setSeconds(Math.floor((Date.now() - startedAt.current) / 1000)), 500);
    return () => window.clearInterval(id);
  }, [mode]);

  const flip = (id: number) => {
    const s = game.current; if (mode !== 'playing') return;
    const r = flipCard(s, id); refresh();
    if (r === 'mismatch') window.setTimeout(() => { hideMismatch(s); refresh(); }, 900);
    if (r === 'match' && memoryDone(s)) {
      const secs = Math.round((Date.now() - startedAt.current) / 1000); setSeconds(secs); const sc = memoryScore(s.moves, secs);
      if (sc > readBest()) { writeBest(sc); setBest(sc); setRecord(true); } setMode('done');
    }
  };

  const s = game.current; const kind = memoryKinds.find(k => k.id === s.kind)!; const finalSecs = seconds; const finalScore = memoryScore(s.moves, finalSecs);
  return (
    <section className="page-container game-play bac">
      <div className="game-play-bar">
        <Button asChild variant="ghost" size="sm"><Link to="/jeux/$slug" params={{ slug: SLUG }}><ArrowLeft size={15} />Fiche du jeu</Link></Button>
        <h1>Mémoire des cultures</h1>
        <Button variant="outline" size="sm" onClick={() => setMode('ready')} aria-label="Recommencer"><RotateCcw size={15} /></Button>
      </div>

      {mode === 'ready' && <div className="bac-panel bac-center"><h2>Retrouvez toutes les paires</h2>
        <p>16 cartes cachées, {MEMORY_PAIRS} paires à retrouver : un pays et sa capitale, ou un plat et son pays d’origine, tiré au hasard. Retournez deux cartes à la fois. Moins vous faites de coups et plus vous êtes rapide, meilleur est votre score (1 000 points au maximum).</p>
        {best > 0 && <p>Meilleur score : <strong>{best}</strong></p>}<Button size="lg" onClick={start}><Play size={16} />Commencer</Button></div>}

      {(mode === 'playing' || mode === 'done') && <div className="bac-panel">
        <div className="bac-status"><span className="sim-theme">{kind.title}</span><span className="quiz-score">Coups : {s.moves}</span><span className="bac-time"><Timer size={14} style={{ display: 'inline' }} /> {seconds}s</span></div>
        <div className="mem-grid" role="group" aria-label="Cartes">
          {s.cards.map(c => { const up = s.open.includes(c.id) || s.matched.includes(c.id); const ok = s.matched.includes(c.id);
            return <button key={c.id} type="button" className={`mem-card ${up ? 'up' : ''} ${ok ? 'ok' : ''} ${c.side}`} onClick={() => flip(c.id)} disabled={mode === 'done'} aria-label={up ? c.text : 'Carte cachée'}><span>{up ? c.text : '?'}</span></button>; })}
        </div>
      </div>}

      {mode === 'done' && <div className="bac-panel bac-center"><h2>Bravo, toutes les paires trouvées !</h2>
        <p className="game-final">Score : <strong>{finalScore}</strong> · {s.moves} coups · {finalSecs} s</p>
        {record ? <p className="game-record">Nouveau record !</p> : <p>Record : {best}</p>}
        <ScoreSaver key={runId} game={SLUG} score={finalScore} durationS={Math.max(1, finalSecs)} />
        <div className="game-overlay-buttons"><Button size="lg" onClick={start}><RotateCcw size={16} />Rejouer</Button><Button asChild size="lg" variant="outline"><Link to="/jeux">Retour au catalogue</Link></Button></div></div>}
    </section>
  );
}
