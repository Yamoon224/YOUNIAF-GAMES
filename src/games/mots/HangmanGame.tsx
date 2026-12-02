import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowLeft, Play, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScoreSaver } from '@/components/platform/score-saver';
import { HANGMAN_ERRORS, HANGMAN_MAX, HANGMAN_WORDS, guessLetter, hangmanDone, hangmanMask, hangmanWord, newHangman, nextHangmanWord, type HangmanState } from './engines';

const SLUG = 'pendu-africain';
const BEST_KEY = `youniaf:${SLUG}:best`;
const readBest = () => { try { return Number(localStorage.getItem(BEST_KEY)) || 0; } catch { return 0; } };
const writeBest = (v: number) => { try { localStorage.setItem(BEST_KEY, String(v)); } catch { /* stockage indisponible */ } };
const ROWS = ['ABCDEFGHI', 'JKLMNOPQR', 'STUVWXYZ'];

/** Potence dessinée en SVG : une pièce de plus à chaque erreur. */
function Gallows({ errors }: { errors: number }) {
  const parts = [<line key="base" x1="10" y1="140" x2="110" y2="140" />, <line key="pole" x1="35" y1="140" x2="35" y2="15" />, <line key="beam" x1="35" y1="15" x2="85" y2="15" />,
    <line key="rope" x1="85" y1="15" x2="85" y2="35" />, <circle key="head" cx="85" cy="47" r="12" />, <line key="body" x1="85" y1="59" x2="85" y2="100" />,
    <g key="limbs"><line x1="85" y1="70" x2="68" y2="88" /><line x1="85" y1="70" x2="102" y2="88" /><line x1="85" y1="100" x2="70" y2="125" /><line x1="85" y1="100" x2="100" y2="125" /></g>];
  return <svg className="hang-svg" viewBox="0 0 120 150" role="img" aria-label={`${errors} erreur${errors > 1 ? 's' : ''} sur ${HANGMAN_ERRORS}`} fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round">{parts.slice(0, errors)}</svg>;
}

export function HangmanGame() {
  const game = useRef<HangmanState>(newHangman());
  const [, bump] = useState(0);
  const [mode, setMode] = useState<'ready' | 'playing' | 'done'>('ready');
  const [best, setBest] = useState(0);
  const [record, setRecord] = useState(false);
  const [runId, setRunId] = useState(0);
  const startedAt = useRef(0);
  const refresh = () => bump(n => n + 1);

  useEffect(() => setBest(readBest()), []);
  const start = () => { game.current = newHangman(); setRecord(false); startedAt.current = Date.now(); setRunId(n => n + 1); setMode('playing'); refresh(); };

  const press = useCallback((letter: string) => { if (mode !== 'playing') return; guessLetter(game.current, letter); refresh(); }, [mode]);
  const next = useCallback(() => {
    const s = game.current;
    if (hangmanDone(s)) { if (s.points > readBest()) { writeBest(s.points); setBest(s.points); setRecord(true); } setMode('done'); }
    else { nextHangmanWord(s); refresh(); }
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (mode !== 'playing') return; const s = game.current; const closed = s.results.length > s.index;
      if (e.key === 'Enter' && closed) { e.preventDefault(); next(); return; }
      if (!closed && /^[a-zA-Z]$/.test(e.key) && !e.ctrlKey && !e.metaKey && !e.altKey) press(e.key);
    };
    window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey);
  }, [mode, press, next]);

  const s = game.current; const w = hangmanWord(s); const closed = s.results.length > s.index; const result = s.results[s.index];
  return (
    <section className="page-container game-play bac">
      <div className="game-play-bar">
        <Button asChild variant="ghost" size="sm"><Link to="/jeux/$slug" params={{ slug: SLUG }}><ArrowLeft size={15} />Fiche du jeu</Link></Button>
        <h1>Le Pendu africain</h1>
        <Button variant="outline" size="sm" onClick={() => setMode('ready')} aria-label="Recommencer"><RotateCcw size={15} /></Button>
      </div>

      {mode === 'ready' && <div className="bac-panel bac-center"><h2>Retrouvez le mot mystère</h2>
        <p>{HANGMAN_WORDS} mots à trouver : pays, villes, langues, plats ou animaux d’Afrique. Proposez des lettres (clavier ou boutons) : vous avez {HANGMAN_ERRORS} erreurs par mot. Moins vous vous trompez, plus le mot rapporte de points (jusqu’à {HANGMAN_MAX / HANGMAN_WORDS}).</p>
        {best > 0 && <p>Meilleur score : <strong>{best}</strong></p>}<Button size="lg" onClick={start}><Play size={16} />Commencer</Button></div>}

      {mode === 'playing' && w && <div className="bac-panel">
        <div className="bac-status"><span>Mot {s.index + 1}/{HANGMAN_WORDS}</span><span className="sim-theme">{w.hint}</span><span className="quiz-score">{s.points} pts</span></div>
        <div className="hang-layout">
          <Gallows errors={s.errors} />
          <div className="hang-main">
            <div className="hang-word" aria-label="Mot à deviner">{hangmanMask(s, closed && result === 'lost').map((m, i) => <span key={i} className={`hang-ch ${m.isLetter ? '' : 'sep'} ${m.shown ? 'on' : ''} ${closed && result === 'lost' && !s.guessed.includes(m.ch.toUpperCase()) ? 'missed' : ''}`}>{m.shown ? m.ch.toUpperCase() : ' '}</span>)}</div>
            <p className="admin-note">Erreurs : {s.errors}/{HANGMAN_ERRORS}</p>
            <div className="hang-keys" role="group" aria-label="Lettres">
              {ROWS.map(row => <div key={row}>{[...row].map(l => { const used = s.guessed.includes(l); const hit = used && w.letters.includes(l); return <button key={l} type="button" disabled={used || closed} className={used ? (hit ? 'hit' : 'miss') : ''} onClick={() => press(l)}>{l}</button>; })}</div>)}
            </div>
          </div>
        </div>
        {closed && <div className="quiz-feedback" role="status"><strong className={result === 'won' ? 'ft-gain' : 'ft-loss'}>{result === 'won' ? 'Bravo, mot trouvé !' : 'Raté !'}</strong><span>Le mot était : {w.text}</span><Button size="lg" onClick={next}>{hangmanDone(s) ? 'Voir mon score' : 'Mot suivant'}</Button></div>}
      </div>}

      {mode === 'done' && <div className="bac-panel bac-center"><h2>Partie terminée</h2>
        <p className="game-final">Score : <strong>{s.points}</strong> · {s.results.filter(r => r === 'won').length}/{HANGMAN_WORDS} mots trouvés</p>
        {record ? <p className="game-record">Nouveau record !</p> : <p>Record : {best}</p>}
        <ScoreSaver key={runId} game={SLUG} score={s.points} durationS={(Date.now() - startedAt.current) / 1000} />
        <div className="game-overlay-buttons"><Button size="lg" onClick={start}><RotateCcw size={16} />Rejouer</Button><Button asChild size="lg" variant="outline"><Link to="/jeux">Retour au catalogue</Link></Button></div></div>}
    </section>
  );
}
