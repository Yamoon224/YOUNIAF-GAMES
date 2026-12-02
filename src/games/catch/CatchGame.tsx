import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowLeft, Pause, Play, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScoreSaver } from '@/components/platform/score-saver';
import { BASKET_HALF, BASKET_Y, LIVES, SECONDS, ending, initialState, score, setTarget, step, type Kind, type State } from './engine';

const SLUG = 'attrape-mangues';
const BEST_KEY = `youniaf:${SLUG}:best`;
const W = 360, H = 520;
const EMOJI: Record<Kind, string> = { mango: '🥭', pineapple: '🍍', gold: '🥭', stone: '🪨' };
const MIN_SAVE_SECONDS = 20;
const readBest = () => { try { return Number(localStorage.getItem(BEST_KEY)) || 0; } catch { return 0; } };
const writeBest = (v: number) => { try { localStorage.setItem(BEST_KEY, String(v)); } catch { /* stockage indisponible */ } };

function draw(ctx: CanvasRenderingContext2D, s: State) {
  const sky = ctx.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, '#6bc5f2'); sky.addColorStop(0.7, '#cfe9c4'); sky.addColorStop(1, '#b98b4d');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#3b7d3a'; ctx.fillRect(0, H * 0.96, W, H * 0.04);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  for (const it of s.items) {
    if (it.done && it.y > BASKET_Y + 0.02) continue;
    const x = it.x * W, y = it.y * H;
    if (it.kind === 'gold') { ctx.fillStyle = '#ffd36b88'; ctx.beginPath(); ctx.arc(x, y, 24, 0, Math.PI * 2); ctx.fill(); }
    ctx.font = '34px sans-serif'; ctx.fillText(EMOJI[it.kind], x, y);
    if (it.kind === 'gold') { ctx.font = '16px sans-serif'; ctx.fillText('✨', x + 16, y - 16); }
  }
  ctx.font = '54px sans-serif'; ctx.fillText('🧺', s.basketX * W, BASKET_Y * H + 6);
  ctx.textAlign = 'left'; ctx.fillStyle = '#1a1420'; ctx.font = '700 18px Manrope, sans-serif';
  ctx.fillText(`${s.points} pts`, 10, 24); ctx.fillText('❤️'.repeat(Math.max(0, s.lives)) || '—', 10, 48);
  if (s.combo >= 3) { ctx.fillStyle = '#7a2e9c'; ctx.fillText(`Série ×${s.combo}`, 10, 72); }
  ctx.textAlign = 'right'; ctx.fillStyle = s.timeLeft <= 10 ? '#b3261e' : '#1a1420'; ctx.fillText(`${Math.ceil(s.timeLeft)} s`, W - 10, 24);
}

export function CatchGame() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const game = useRef<State>(initialState());
  const paused = useRef(false);
  const keys = useRef({ left: false, right: false });
  const [phase, setPhase] = useState<'ready' | 'playing' | 'over'>('ready');
  const [isPaused, setPaused] = useState(false);
  const [best, setBest] = useState(0);
  const [record, setRecord] = useState(false);
  const [runId, setRunId] = useState(0);
  const phaseRef = useRef(phase); phaseRef.current = phase;

  useEffect(() => setBest(readBest()), []);
  const start = useCallback(() => { game.current = initialState(); paused.current = false; setPaused(false); setRecord(false); setRunId(n => n + 1); setPhase('playing'); }, []);
  const togglePause = useCallback(() => { if (phaseRef.current !== 'playing') return; paused.current = !paused.current; setPaused(paused.current); }, []);

  useEffect(() => {
    const c = canvas.current; if (!c) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2); c.width = W * dpr; c.height = H * dpr;
    const ctx = c.getContext('2d'); if (!ctx) return; ctx.scale(dpr, dpr);
    let raf = 0, last = performance.now();
    const frame = (now: number) => {
      const dt = (now - last) / 1000; last = now; const s = game.current;
      if (phaseRef.current === 'playing' && !paused.current) {
        if (keys.current.left !== keys.current.right) setTarget(s, keys.current.left ? 0 : 1);
        step(s, dt);
        if (s.over) { const sc = score(s); if (sc > readBest()) { writeBest(sc); setBest(sc); setRecord(true); } setPhase('over'); }
      }
      draw(ctx, s); raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    const onHide = () => { if (document.hidden && phaseRef.current === 'playing') { paused.current = true; setPaused(true); } };
    document.addEventListener('visibilitychange', onHide);
    return () => { cancelAnimationFrame(raf); document.removeEventListener('visibilitychange', onHide); };
  }, []);

  useEffect(() => {
    const set = (e: KeyboardEvent, down: boolean) => {
      if (['ArrowLeft', 'KeyA', 'KeyQ'].includes(e.code)) { e.preventDefault(); keys.current.left = down; if (!down && !keys.current.right) setTarget(game.current, game.current.basketX); }
      else if (['ArrowRight', 'KeyD'].includes(e.code)) { e.preventDefault(); keys.current.right = down; if (!down && !keys.current.left) setTarget(game.current, game.current.basketX); }
      else if (down && (e.code === 'KeyP' || e.code === 'Escape')) togglePause();
      else if (down && (e.code === 'Space' || e.code === 'Enter') && phaseRef.current === 'over') { e.preventDefault(); start(); }
    };
    const kd = (e: KeyboardEvent) => set(e, true), ku = (e: KeyboardEvent) => set(e, false);
    window.addEventListener('keydown', kd); window.addEventListener('keyup', ku);
    return () => { window.removeEventListener('keydown', kd); window.removeEventListener('keyup', ku); };
  }, [start, togglePause]);

  const move = (e: React.PointerEvent<HTMLDivElement>) => { if (phaseRef.current !== 'playing' || paused.current) return; const r = e.currentTarget.getBoundingClientRect(); setTarget(game.current, (e.clientX - r.left) / r.width); };
  const s = game.current; const end = ending(s);
  return (
    <section className="page-container game-play">
      <div className="game-play-bar">
        <Button asChild variant="ghost" size="sm"><Link to="/jeux/$slug" params={{ slug: SLUG }}><ArrowLeft size={15} />Fiche du jeu</Link></Button>
        <h1>Attrape-mangues</h1>
        <div className="game-play-actions">
          <Button variant="outline" size="sm" onClick={togglePause} disabled={phase !== 'playing'} aria-label={isPaused ? 'Reprendre' : 'Pause'}>{isPaused ? <Play size={15} /> : <Pause size={15} />}</Button>
          <Button variant="outline" size="sm" onClick={start} aria-label="Recommencer"><RotateCcw size={15} /></Button>
        </div>
      </div>
      <div className="lane-stage" style={{ aspectRatio: `${W} / ${H}`, touchAction: 'none' }} onPointerDown={move} onPointerMove={move}>
        <canvas ref={canvas} className="lane-canvas" aria-label="Zone de jeu Attrape-mangues" role="img" />
        {phase === 'ready' && <div className="game-overlay"><h2>Attrape-mangues</h2><p>Déplacez le panier (souris, doigt, ou flèches ← →) pour attraper les fruits : 🥭 10 points, 🍍 20 points, ✨ mangue dorée 50 points. Évitez les 🪨 : trois pierres et c’est fini. Enchaînez les fruits sans en rater pour gagner des points bonus.</p>{best > 0 && <p>Record : {best}</p>}<Button size="lg" onClick={start}><Play size={16} />Démarrer</Button></div>}
        {isPaused && <div className="game-overlay"><h2>Pause</h2><Button size="lg" onClick={togglePause}><Play size={16} />Reprendre</Button></div>}
        {phase === 'over' && <div className="game-overlay"><h2>{end.title}</h2><p>{end.text}</p><p className="game-final">Score : <strong>{score(s)}</strong> · {s.caught} fruit{s.caught > 1 ? 's' : ''}</p>{record ? <p className="game-record">Nouveau record !</p> : <p>Record : {best}</p>}
          {s.elapsed >= MIN_SAVE_SECONDS && <ScoreSaver key={runId} game={SLUG} score={score(s)} durationS={s.elapsed} />}
          <div className="game-overlay-buttons"><Button size="lg" onClick={start}><RotateCcw size={16} />Rejouer</Button><Button asChild size="lg" variant="outline"><Link to="/jeux">Retour au catalogue</Link></Button></div></div>}
      </div>
      <p className="game-hint">{SECONDS} secondes, {LIVES} vies. Le panier suit votre souris ou votre doigt ; au clavier, utilisez ← → (ou A / D). Largeur du panier : {Math.round(BASKET_HALF * 2 * 100)} % de l’écran.</p>
    </section>
  );
}
