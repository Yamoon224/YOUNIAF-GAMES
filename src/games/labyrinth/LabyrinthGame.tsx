import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Check, DoorOpen, Flame, Play, RotateCcw, Timer, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScoreSaver } from '@/components/platform/score-saver';
import { GATES, LIGHTS, SIZE, TIME_LIMIT, WRONG_PENALTY, answer, ending, leaveGate, move, newGame, score, tick, timeBonus, visible, type State } from './engine';
import { bibleBank } from './bank';

const SLUG = 'the-bible-labyrinth';
const BEST_KEY = `youniaf:${SLUG}:best`;
const readBest = () => { try { return Number(localStorage.getItem(BEST_KEY)) || 0; } catch { return 0; } };
const writeBest = (v: number) => { try { localStorage.setItem(BEST_KEY, String(v)); } catch { /* stockage indisponible */ } };
const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.ceil(s) % 60).padStart(2, '0')}`;

type Mode = 'ready' | 'playing' | 'done';

export function LabyrinthGame() {
  const game = useRef<State>(newGame(bibleBank));
  const [, bump] = useState(0);
  const [mode, setMode] = useState<Mode>('ready');
  const [best, setBest] = useState(0);
  const [record, setRecord] = useState(false);
  const [runId, setRunId] = useState(0);
  const [flash, setFlash] = useState<string | null>(null);
  const startedAt = useRef(0);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const refresh = () => bump(n => n + 1);

  useEffect(() => setBest(readBest()), []);

  const start = () => { game.current = newGame(bibleBank); setRecord(false); setFlash(null); startedAt.current = Date.now(); setRunId(n => n + 1); setMode('playing'); refresh(); };

  const finishIfOver = useCallback(() => {
    const s = game.current;
    if (s.phase === 'won' || s.phase === 'lost') {
      const sc = score(s);
      if (s.phase === 'won' && sc > readBest()) { writeBest(sc); setBest(sc); setRecord(true); }
      setMode('done');
    }
  }, []);

  const go = useCallback((dr: number, dc: number) => {
    const s = game.current; if (mode !== 'playing') return;
    const ev = move(s, dr, dc);
    if (ev === 'light') setFlash('Une lumière ! +50 points');
    else if (ev === 'gate') setFlash(null);
    else if (ev === 'moved') setFlash(null);
    refresh(); finishIfOver();
  }, [mode, finishIfOver]);

  const pick = useCallback((choice: number) => {
    const s = game.current; if (mode !== 'playing' || s.phase !== 'question') return;
    const ok = answer(s, choice, bibleBank);
    setFlash(ok ? 'La porte s’ouvre ! +100 points' : `Mauvaise réponse : −${WRONG_PENALTY} secondes. Une nouvelle question vous attend.`);
    refresh(); finishIfOver();
  }, [mode, finishIfOver]);

  // chronomètre
  useEffect(() => {
    if (mode !== 'playing') return;
    let last = performance.now();
    const id = window.setInterval(() => { const now = performance.now(); tick(game.current, (now - last) / 1000); last = now; refresh(); finishIfOver(); }, 250);
    return () => window.clearInterval(id);
  }, [mode, finishIfOver]);

  // clavier
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const s = game.current;
      if (mode !== 'playing') return;
      if (s.phase === 'question') {
        if (/^[1-4]$/.test(e.key)) { e.preventDefault(); pick(Number(e.key) - 1); }
        else if (e.key === 'Escape') { leaveGate(s); setFlash(null); refresh(); }
        return;
      }
      const map: Record<string, [number, number]> = { ArrowUp: [-1, 0], w: [-1, 0], z: [-1, 0], ArrowDown: [1, 0], s: [1, 0], ArrowLeft: [0, -1], a: [0, -1], q: [0, -1], ArrowRight: [0, 1], d: [0, 1] };
      const d = map[e.key]; if (d) { e.preventDefault(); go(d[0], d[1]); }
    };
    window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey);
  }, [mode, go, pick]);

  const s = game.current;
  const seenSet = new Set(s.seen); const nowVisible = visible(s);
  const q = s.pendingGate !== null ? s.gateQuestions[s.maze.gates.indexOf(s.pendingGate)] : undefined;
  const end = ending(s);

  const dpad = (label: string, dr: number, dc: number, Icon: typeof ArrowUp) => (
    <button type="button" aria-label={label} className="lab-key" onPointerDown={(e) => { e.preventDefault(); go(dr, dc); }}><Icon size={22} /></button>
  );

  return (
    <section className="page-container game-play bac">
      <div className="game-play-bar">
        <Button asChild variant="ghost" size="sm"><Link to="/jeux/$slug" params={{ slug: SLUG }}><ArrowLeft size={15} />Fiche du jeu</Link></Button>
        <h1>The Bible Labyrinth</h1>
        <Button variant="outline" size="sm" onClick={() => setMode('ready')} aria-label="Recommencer"><RotateCcw size={15} /></Button>
      </div>

      {mode === 'ready' && <div className="bac-panel bac-center">
        <DoorOpen size={36} />
        <h2>Trouvez la sortie du labyrinthe</h2>
        <p>Vous avez {TIME_LIMIT / 60} minutes pour traverser le labyrinthe. {GATES} portes barrent la route : chacune ne s’ouvre qu’en répondant correctement à une question sur un récit biblique très connu (Genèse, Exode, David et les prophètes, Évangiles). Une mauvaise réponse coûte {WRONG_PENALTY} secondes. Explorez les salles pour récupérer des lumières ({LIGHTS} à trouver), mais gardez un œil sur le temps. Le labyrinthe est différent à chaque partie.</p>
        <p className="admin-note">Les questions portent sur ce que racontent les récits. Elles s’adressent aux jeunes et aux familles, sans interprétation doctrinale.</p>
        {best > 0 && <p>Meilleur score : <strong>{best}</strong></p>}
        <Button size="lg" onClick={start}><Play size={16} />Entrer dans le labyrinthe</Button>
      </div>}

      {mode === 'playing' && <>
        <div className="ft-stats" aria-live="polite">
          <div><span><Timer size={11} /> Temps</span><strong className={s.timeLeft <= 30 ? 'ft-loss' : ''}>{clock(s.timeLeft)}</strong></div>
          <div><span>Lumières</span><strong>{s.collected.length}/{LIGHTS}</strong></div>
          <div><span>Portes ouvertes</span><strong>{s.opened.length}/{GATES}</strong></div>
          <div><span>Score actuel</span><strong>{s.collected.length * 50 + s.opened.length * 100}</strong></div>
        </div>

        <div className="lab-wrap">
          <div className="lab-board" role="img" aria-label="Plan du labyrinthe : seules les salles proches sont visibles"
            style={{ gridTemplateColumns: `repeat(${SIZE}, 1fr)` }}
            onTouchStart={(e) => { const t = e.touches[0]!; touch.current = { x: t.clientX, y: t.clientY }; }}
            onTouchEnd={(e) => { const st = touch.current; if (!st) return; const t = e.changedTouches[0]!; const dx = t.clientX - st.x, dy = t.clientY - st.y; touch.current = null; if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return; if (Math.abs(dx) > Math.abs(dy)) go(0, dx > 0 ? 1 : -1); else go(dy > 0 ? 1 : -1, 0); }}>
            {s.maze.grid.map((tile, i) => {
              const seen = seenSet.has(i), vis = nowVisible.has(i);
              let cls = 'lab-cell ' + (tile === 'wall' ? 'wall' : 'floor') + (vis ? ' vis' : seen ? ' seen' : ' fog'); let glyph = '';
              if (seen && tile === 'path') {
                if (i === s.maze.exit) glyph = '🌄';
                else if (s.maze.gates.includes(i) && !s.opened.includes(i)) glyph = '🚪';
                else if (s.maze.lights.includes(i) && !s.collected.includes(i)) glyph = '🕯️';
              }
              if (i === s.pos) { glyph = '🧑🏾'; cls += ' me'; }
              return <div key={i} className={cls} aria-hidden>{glyph}</div>;
            })}
          </div>

          <div className="lab-side">
            {s.phase === 'question' && q ? (
              <div className="lab-question" role="group" aria-label="Question de la porte">
                <span className="sim-theme"><DoorOpen size={12} /> Une porte vous barre la route</span>
                <h2 className="sim-title" style={{ fontSize: 20 }}>{q.q}</h2>
                <div className="quiz-choices" style={{ gridTemplateColumns: '1fr' }}>
                  {q.choices.map((c, i) => <button key={i} type="button" className="quiz-choice" onClick={() => pick(i)}><span className="quiz-key">{i + 1}</span><span>{c}</span></button>)}
                </div>
                <Button variant="outline" size="sm" onClick={() => { leaveGate(s); setFlash(null); refresh(); }}>Reculer (Échap)</Button>
              </div>
            ) : (
              <div className="lab-help">
                <p><Flame size={14} aria-hidden /> Déplacez-vous avec les flèches (ou Z Q S D), en glissant le doigt sur le plan ou avec les boutons.</p>
                <p>Cherchez la 🌄 sortie. Les 🚪 portes posent une question ; les 🕯️ lumières rapportent des points.</p>
              </div>
            )}
            {flash && <p className={flash.startsWith('Mauvaise') ? 'ft-error' : 'auth-info'} role="status">{flash}</p>}
            <div className="lab-pad" aria-label="Commandes">
              <span />{dpad('Haut', -1, 0, ArrowUp)}<span />
              {dpad('Gauche', 0, -1, ArrowLeft)}{dpad('Bas', 1, 0, ArrowDown)}{dpad('Droite', 0, 1, ArrowRight)}
            </div>
          </div>
        </div>
      </>}

      {mode === 'done' && <div className="bac-panel bac-center">
        <h2>{end.title}</h2>
        <p>{end.text}</p>
        <p className="game-final">{s.phase === 'won' ? <>Score : <strong>{score(s)}</strong> · {s.opened.length}/{GATES} portes · {s.collected.length}/{LIGHTS} lumières · {Math.floor(s.timeLeft)} s restantes (+{timeBonus(s.timeLeft)})</> : <>{s.opened.length}/{GATES} portes ouvertes · {s.collected.length}/{LIGHTS} lumières</>}</p>
        {s.phase === 'won' ? (record ? <p className="game-record">Nouveau record !</p> : <p>Record : {best}</p>) : <p>Seules les sorties réussies comptent pour le record et le classement.</p>}
        {s.phase === 'won' && <ScoreSaver key={runId} game={SLUG} score={score(s)} durationS={(Date.now() - startedAt.current) / 1000} />}
        <div className="admin-note" style={{ textAlign: 'left' }}>{s.gateQuestions.length > 0 && s.opened.length > 0 ? <span>Portes franchies : <Check size={12} style={{ display: 'inline' }} /> {s.opened.length}. Mauvaises réponses : {s.wrong}{s.wrong > 0 && <X size={12} style={{ display: 'inline', marginLeft: 4 }} />}.</span> : null}</div>
        <div className="game-overlay-buttons"><Button size="lg" onClick={start}><RotateCcw size={16} />Rejouer</Button><Button asChild size="lg" variant="outline"><Link to="/jeux">Retour au catalogue</Link></Button></div>
      </div>}
    </section>
  );
}
