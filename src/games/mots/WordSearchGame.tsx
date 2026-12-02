import { useEffect, useRef, useState } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowLeft, Play, RotateCcw, Timer } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScoreSaver } from '@/components/platform/score-saver';
import { GRID, SECONDS, WORD_COUNT, complete, line, newGame, score, select, tick, type State } from './wordsearch';

const SLUG = 'mots-meles-dafrique';
const BEST_KEY = `youniaf:${SLUG}:best`;
const readBest = () => { try { return Number(localStorage.getItem(BEST_KEY)) || 0; } catch { return 0; } };
const writeBest = (v: number) => { try { localStorage.setItem(BEST_KEY, String(v)); } catch { /* stockage indisponible */ } };
const HUES = [18, 48, 140, 190, 260, 300, 340, 100];

export function WordSearchGame() {
  const game = useRef<State>(newGame());
  const [, bump] = useState(0);
  const [mode, setMode] = useState<'ready' | 'playing' | 'done'>('ready');
  const [from, setFrom] = useState<number | null>(null);
  const [hover, setHover] = useState<number | null>(null);
  const [shake, setShake] = useState(false);
  const [best, setBest] = useState(0);
  const [record, setRecord] = useState(false);
  const [runId, setRunId] = useState(0);
  const startedAt = useRef(0);
  const refresh = () => bump(n => n + 1);

  useEffect(() => setBest(readBest()), []);
  const start = () => { game.current = newGame(); setFrom(null); setHover(null); setRecord(false); startedAt.current = Date.now(); setRunId(n => n + 1); setMode('playing'); refresh(); };

  const finish = () => { const sc = score(game.current); if (sc > readBest()) { writeBest(sc); setBest(sc); setRecord(true); } setMode('done'); };
  useEffect(() => {
    if (mode !== 'playing') return; let last = performance.now();
    const id = window.setInterval(() => { const now = performance.now(); tick(game.current, (now - last) / 1000); last = now; if (game.current.over) finish(); refresh(); }, 250);
    return () => window.clearInterval(id);
  }, [mode]);

  const tap = (cell: number) => {
    if (mode !== 'playing') return;
    if (from === null || from === cell) { setFrom(from === cell ? null : cell); return; }
    const hit = select(game.current, from, cell);
    if (hit === null) { setShake(true); window.setTimeout(() => setShake(false), 300); }
    setFrom(null); setHover(null); refresh();
    if (game.current.over) finish();
  };

  const s = game.current;
  const colorOf = new Map<number, number>(); s.found.forEach(k => s.placements[k]!.cells.forEach(c => colorOf.set(c, k)));
  const preview = new Set(from !== null && hover !== null ? (line(from, hover) ?? [from]) : from !== null ? [from] : []);
  return (
    <section className="page-container game-play bac">
      <div className="game-play-bar">
        <Button asChild variant="ghost" size="sm"><Link to="/jeux/$slug" params={{ slug: SLUG }}><ArrowLeft size={15} />Fiche du jeu</Link></Button>
        <h1>Mots mêlés d’Afrique</h1>
        <Button variant="outline" size="sm" onClick={() => setMode('ready')} aria-label="Recommencer"><RotateCcw size={15} /></Button>
      </div>

      {mode === 'ready' && <div className="bac-panel bac-center"><h2>Retrouvez les mots cachés</h2>
        <p>{WORD_COUNT} mots (pays, villes, langues, plats, animaux d’Afrique) sont cachés dans la grille, en ligne, en colonne ou en diagonale, à l’endroit ou à l’envers. Touchez la première lettre d’un mot, puis sa dernière lettre. Vous avez {SECONDS / 60} minutes : chaque mot rapporte 100 points, et si vous les trouvez tous, vous gagnez 2 points par seconde restante.</p>
        {best > 0 && <p>Meilleur score : <strong>{best}</strong></p>}<Button size="lg" onClick={start}><Play size={16} />Commencer</Button></div>}

      {(mode === 'playing' || mode === 'done') && <div className="ws-layout">
        <div className="bac-panel">
          <div className="bac-status"><span className="quiz-score">{score(s)} pts</span><span>{s.found.length}/{WORD_COUNT} mots</span><span className={s.timeLeft <= 20 ? 'bac-time bac-time-low' : 'bac-time'} role="timer"><Timer size={14} style={{ display: 'inline' }} /> {Math.ceil(s.timeLeft)}s</span></div>
          <div className={`ws-grid ${shake ? 'shake' : ''}`} style={{ gridTemplateColumns: `repeat(${GRID}, 1fr)` }} role="group" aria-label="Grille de mots mêlés">
            {s.grid.map((ch, i) => { const k = colorOf.get(i); const style = k !== undefined ? { background: `hsl(${HUES[k]} 70% 45%)`, color: '#fff' } : undefined;
              return <button key={i} type="button" style={style} className={`ws-cell ${preview.has(i) ? 'sel' : ''} ${from === i ? 'start' : ''}`} onClick={() => tap(i)} onMouseEnter={() => setHover(i)} onFocus={() => setHover(i)} disabled={mode === 'done'} aria-label={`Lettre ${ch}, ligne ${Math.floor(i / GRID) + 1}, colonne ${(i % GRID) + 1}`}>{ch}</button>; })}
          </div>
        </div>
        <div className="bac-panel"><h2 style={{ fontSize: 22 }}>Mots à trouver</h2>
          <ul className="ws-words">{s.placements.map((p, k) => <li key={p.word.letters} className={s.found.includes(k) ? 'done' : ''} style={s.found.includes(k) ? { borderColor: `hsl(${HUES[k]} 70% 45%)` } : undefined}><strong>{p.word.text}</strong><small>{p.word.hint}</small></li>)}</ul>
        </div>
      </div>}

      {mode === 'done' && <div className="bac-panel bac-center"><h2>{complete(s) ? 'Tous les mots trouvés !' : 'Temps écoulé !'}</h2>
        <p className="game-final">Score : <strong>{score(s)}</strong> · {s.found.length}/{WORD_COUNT} mots</p>
        {record ? <p className="game-record">Nouveau record !</p> : <p>Record : {best}</p>}
        <ScoreSaver key={runId} game={SLUG} score={score(s)} durationS={(Date.now() - startedAt.current) / 1000} />
        <div className="game-overlay-buttons"><Button size="lg" onClick={start}><RotateCcw size={16} />Rejouer</Button><Button asChild size="lg" variant="outline"><Link to="/jeux">Retour au catalogue</Link></Button></div></div>}
    </section>
  );
}
