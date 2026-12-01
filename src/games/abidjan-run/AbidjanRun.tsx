import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowDown, ArrowLeft, ArrowUp, Pause, Play, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScoreSaver } from '@/components/platform/score-saver';
import { H, W, initialState, jump, setDuck, step, type State } from './engine';
import { draw } from './render';

const BEST_KEY = 'youniaf:abidjan-run:best';
const readBest = () => { try { return Number(localStorage.getItem(BEST_KEY)) || 0; } catch { return 0; } };
const writeBest = (v: number) => { try { localStorage.setItem(BEST_KEY, String(v)); } catch { /* stockage indisponible */ } };

export function AbidjanRun() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const state = useRef<State>(initialState());
  const paused = useRef(false);
  const bestRef = useRef(0);
  const [phase, setPhase] = useState<State['phase']>('ready');
  const [isPaused, setPaused] = useState(false);
  const [best, setBest] = useState(0);
  const [final, setFinal] = useState({ score: 0, coins: 0, record: false, seconds: 0, id: 0 });

  useEffect(() => { const b = readBest(); bestRef.current = b; setBest(b); }, []);

  const restart = useCallback(() => { state.current = initialState(); paused.current = false; setPaused(false); setPhase('ready'); }, []);
  const togglePause = useCallback(() => {
    if (state.current.phase !== 'running') return;
    paused.current = !paused.current; setPaused(paused.current);
  }, []);
  const doJump = useCallback(() => { if (paused.current) return; jump(state.current); setPhase(state.current.phase); }, []);
  const duck = useCallback((on: boolean) => { if (paused.current) return; setDuck(state.current, on); setPhase(state.current.phase); }, []);

  // boucle de jeu
  useEffect(() => {
    const c = canvas.current; if (!c) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    c.width = W * dpr; c.height = H * dpr;
    const ctx = c.getContext('2d'); if (!ctx) return;
    ctx.scale(dpr, dpr);
    let raf = 0, last = performance.now(), finished = false;
    const frame = (now: number) => {
      const dt = (now - last) / 1000; last = now;
      const s = state.current;
      if (!paused.current) step(s, dt);
      draw(ctx, s, bestRef.current);
      if (s.phase === 'over' && !finished) {
        finished = true;
        const record = s.score > bestRef.current;
        if (record) { bestRef.current = s.score; setBest(s.score); writeBest(s.score); }
        setFinal(f => ({ score: s.score, coins: s.coins, record, seconds: s.time, id: f.id + 1 })); setPhase('over');
      } else if (s.phase !== 'over') finished = false;
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    const onHide = () => { if (document.hidden && state.current.phase === 'running') { paused.current = true; setPaused(true); } };
    document.addEventListener('visibilitychange', onHide);
    return () => { cancelAnimationFrame(raf); document.removeEventListener('visibilitychange', onHide); };
  }, []);

  // clavier
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      const isJump = e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW';
      const isDuck = e.code === 'ArrowDown' || e.code === 'KeyS';
      if (isJump || isDuck) e.preventDefault();
      if (e.repeat) return;
      if (isJump) { if (state.current.phase === 'over') restart(); else doJump(); }
      else if (isDuck) duck(true);
      else if (e.code === 'KeyP' || e.code === 'Escape') togglePause();
      else if (e.code === 'Enter' && state.current.phase === 'over') restart();
    };
    const up = (e: KeyboardEvent) => { if (e.code === 'ArrowDown' || e.code === 'KeyS') duck(false); };
    window.addEventListener('keydown', down); window.addEventListener('keyup', up);
    return () => { window.removeEventListener('keydown', down); window.removeEventListener('keyup', up); };
  }, [doJump, duck, restart, togglePause]);

  return (
    <section className="page-container game-play">
      <div className="game-play-bar">
        <Button asChild variant="ghost" size="sm"><Link to="/jeux/$slug" params={{ slug: 'abidjan-run' }}><ArrowLeft size={15} />Fiche du jeu</Link></Button>
        <h1>Abidjan Run</h1>
        <div className="game-play-actions">
          <Button variant="outline" size="sm" onClick={togglePause} disabled={phase !== 'running'} aria-label={isPaused ? 'Reprendre' : 'Pause'}>{isPaused ? <Play size={15} /> : <Pause size={15} />}</Button>
          <Button variant="outline" size="sm" onClick={restart} aria-label="Recommencer"><RotateCcw size={15} /></Button>
        </div>
      </div>
      <div className="game-stage" onPointerDown={(e) => { if ((e.target as HTMLElement).closest('button,a')) return; if (state.current.phase !== 'over') doJump(); }}>
        <canvas ref={canvas} className="game-canvas" aria-label="Zone de jeu Abidjan Run" role="img" />
        {phase === 'ready' && <div className="game-overlay"><h2>Prêt à courir ?</h2><p>Espace, flèche haut ou toucher l’écran pour sauter et démarrer. Flèche bas pour se baisser.</p>{best > 0 && <p>Record : {best}</p>}<Button size="lg" onClick={doJump}><Play size={16} />Démarrer</Button></div>}
        {isPaused && <div className="game-overlay"><h2>Pause</h2><Button size="lg" onClick={togglePause}><Play size={16} />Reprendre</Button></div>}
        {phase === 'over' && <div className="game-overlay"><h2>Partie terminée</h2><p className="game-final">Score : <strong>{final.score}</strong> · Pièces : {final.coins}</p>{final.record ? <p className="game-record">Nouveau record !</p> : <p>Record : {best}</p>}<ScoreSaver key={final.id} game="abidjan-run" score={final.score} durationS={final.seconds} /><div className="game-overlay-buttons"><Button size="lg" onClick={restart}><RotateCcw size={16} />Rejouer</Button><Button asChild size="lg" variant="outline"><Link to="/jeux">Retour au catalogue</Link></Button></div></div>}
      </div>
      <div className="game-touch" aria-label="Commandes tactiles">
        <button type="button" onPointerDown={(e) => { e.stopPropagation(); doJump(); }}><ArrowUp size={20} />Sauter</button>
        <button type="button" onPointerDown={(e) => { e.stopPropagation(); duck(true); }} onPointerUp={() => duck(false)} onPointerLeave={() => duck(false)} onPointerCancel={() => duck(false)}><ArrowDown size={20} />Se baisser</button>
      </div>
      <p className="game-hint">Clavier : Espace / ↑ sauter · ↓ se baisser · P pause. Aucun compte n’est requis pour jouer.</p>
    </section>
  );
}
