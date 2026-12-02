import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowLeft, ArrowRight, Pause, Play, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScoreSaver } from '@/components/platform/score-saver';
import { GAME_SECONDS, LIVES, ending, initialState, score, steer, step, type ObstacleKind, type State, type VehicleConfig } from './engine';

const W = 360, H = 560, ROAD_X = 30, ROAD_W = 300, PLAYER_Y = 470, PX_PER_M = 4.6;
const OBSTACLE_EMOJI: Record<ObstacleKind, string> = { car: '🚗', taxi: '🚕', goat: '🐐', pothole: '🕳️', truck: '🚚' };
const MIN_SAVE_SECONDS = 20;

const readBest = (k: string) => { try { return Number(localStorage.getItem(k)) || 0; } catch { return 0; } };
const writeBest = (k: string, v: number) => { try { localStorage.setItem(k, String(v)); } catch { /* stockage indisponible */ } };

function draw(ctx: CanvasRenderingContext2D, s: State) {
  const lanes = s.cfg.lanes, lw = ROAD_W / lanes, cx = (i: number) => ROAD_X + (i + 0.5) * lw, yPx = (m: number) => PLAYER_Y - m * PX_PER_M;
  ctx.fillStyle = '#7a5a2e'; ctx.fillRect(0, 0, W, H);                       // bas-côtés
  ctx.fillStyle = '#2f6b3a'; ctx.fillRect(0, 0, ROAD_X - 8, H); ctx.fillRect(ROAD_X + ROAD_W + 8, 0, W, H);
  ctx.fillStyle = '#2b2b33'; ctx.fillRect(ROAD_X, 0, ROAD_W, H);              // route
  ctx.fillStyle = '#d9a441'; ctx.fillRect(ROAD_X - 3, 0, 3, H); ctx.fillRect(ROAD_X + ROAD_W, 0, 3, H);
  ctx.fillStyle = '#ffffff66'; const off = (s.distance * PX_PER_M) % 60;      // pointillés qui défilent
  for (let i = 1; i < lanes; i++) for (let y = -60 + off; y < H; y += 60) ctx.fillRect(ROAD_X + i * lw - 2, y, 4, 30);

  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  for (const r of s.rows) {
    const y = yPx(r.y); if (y < -40 || y > H + 40) continue;
    for (const it of r.items) { if (it.lane < 0) continue; ctx.font = '30px sans-serif'; ctx.fillText(it.kind === 'stop' ? '🏁' : '🙋', cx(it.lane), y); }
    for (const o of r.obstacles) { ctx.font = o.span === 2 ? '46px sans-serif' : '34px sans-serif'; ctx.fillText(OBSTACLE_EMOJI[o.kind], o.span === 2 ? ROAD_X + (o.lane + 1) * lw : cx(o.lane), y); }
  }
  // véhicule du joueur (il clignote après un choc)
  if (s.invincible <= 0 || Math.floor(s.elapsed * 12) % 2 === 0) { ctx.font = '42px sans-serif'; ctx.fillText(s.cfg.emoji, cx(s.lane), PLAYER_Y); }
  if (s.onboard > 0) { ctx.font = '700 13px Manrope, sans-serif'; ctx.fillStyle = '#fff'; ctx.fillText(`🙋 × ${s.onboard}`, cx(s.lane), PLAYER_Y - 34); }
  // HUD
  ctx.textAlign = 'left'; ctx.fillStyle = '#fff'; ctx.font = '700 18px Manrope, sans-serif';
  ctx.fillText(`${s.money} FCFA`, 10, 22); ctx.fillText('❤️'.repeat(Math.max(0, s.lives)) || '—', 10, 46);
  ctx.textAlign = 'right'; ctx.fillStyle = s.timeLeft <= 10 ? '#ff6b6b' : '#fff'; ctx.fillText(`${Math.ceil(s.timeLeft)} s`, W - 10, 22);
}

export function LaneGame({ cfg, slug, title, intro }: { cfg: VehicleConfig; slug: string; title: string; intro: string }) {
  const bestKey = `youniaf:${slug}:best`;
  const canvas = useRef<HTMLCanvasElement>(null);
  const game = useRef<State>(initialState(cfg));
  const paused = useRef(false);
  const swipe = useRef<number | null>(null);
  const [phase, setPhase] = useState<'ready' | 'playing' | 'over'>('ready');
  const [isPaused, setPaused] = useState(false);
  const [best, setBest] = useState(0);
  const [record, setRecord] = useState(false);
  const [runId, setRunId] = useState(0);
  const phaseRef = useRef(phase); phaseRef.current = phase;

  useEffect(() => setBest(readBest(bestKey)), [bestKey]);

  const start = useCallback(() => { game.current = initialState(cfg); paused.current = false; setPaused(false); setRecord(false); setRunId(n => n + 1); setPhase('playing'); }, [cfg]);
  const go = useCallback((dir: -1 | 1) => { if (phaseRef.current === 'playing' && !paused.current) steer(game.current, dir); }, []);
  const togglePause = useCallback(() => { if (phaseRef.current !== 'playing') return; paused.current = !paused.current; setPaused(paused.current); }, []);

  useEffect(() => {
    const c = canvas.current; if (!c) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2); c.width = W * dpr; c.height = H * dpr;
    const ctx = c.getContext('2d'); if (!ctx) return; ctx.scale(dpr, dpr);
    let raf = 0, last = performance.now();
    const frame = (now: number) => {
      const dt = (now - last) / 1000; last = now; const s = game.current;
      if (phaseRef.current === 'playing' && !paused.current) {
        step(s, dt);
        if (s.over) {
          const sc = score(s); if (sc > readBest(bestKey)) { writeBest(bestKey, sc); setBest(sc); setRecord(true); }
          setPhase('over');
        }
      }
      draw(ctx, s); raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    const onHide = () => { if (document.hidden && phaseRef.current === 'playing') { paused.current = true; setPaused(true); } };
    document.addEventListener('visibilitychange', onHide);
    return () => { cancelAnimationFrame(raf); document.removeEventListener('visibilitychange', onHide); };
  }, [bestKey]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (['ArrowLeft', 'ArrowRight', 'KeyA', 'KeyD', 'KeyQ'].includes(e.code)) { e.preventDefault(); if (e.repeat) return; go(e.code === 'ArrowRight' || e.code === 'KeyD' ? 1 : -1); }
      else if (e.code === 'KeyP' || e.code === 'Escape') togglePause();
      else if ((e.code === 'Space' || e.code === 'Enter') && phaseRef.current === 'over') { e.preventDefault(); start(); }
    };
    window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey);
  }, [go, togglePause, start]);

  const s = game.current; const end = ending(s); const elapsed = s.elapsed;
  return (
    <section className="page-container game-play">
      <div className="game-play-bar">
        <Button asChild variant="ghost" size="sm"><Link to="/jeux/$slug" params={{ slug }}><ArrowLeft size={15} />Fiche du jeu</Link></Button>
        <h1>{title}</h1>
        <div className="game-play-actions">
          <Button variant="outline" size="sm" onClick={togglePause} disabled={phase !== 'playing'} aria-label={isPaused ? 'Reprendre' : 'Pause'}>{isPaused ? <Play size={15} /> : <Pause size={15} />}</Button>
          <Button variant="outline" size="sm" onClick={start} aria-label="Recommencer"><RotateCcw size={15} /></Button>
        </div>
      </div>
      <div className="lane-stage" onPointerDown={(e) => { if ((e.target as HTMLElement).closest('button,a')) return; const r = e.currentTarget.getBoundingClientRect(); go(e.clientX - r.left < r.width / 2 ? -1 : 1); }}
        onTouchStart={(e) => { swipe.current = e.touches[0]!.clientX; }}
        onTouchEnd={(e) => { const x0 = swipe.current; swipe.current = null; if (x0 === null) return; const dx = e.changedTouches[0]!.clientX - x0; if (Math.abs(dx) > 30) go(dx > 0 ? 1 : -1); }}>
        <canvas ref={canvas} className="lane-canvas" aria-label={`Zone de jeu ${title}`} role="img" />
        {phase === 'ready' && <div className="game-overlay"><h2>{title}</h2><p>{intro}</p><p>Touches ← → (ou A / D), ou touchez la moitié gauche ou droite de l’écran, ou glissez le doigt.</p>{best > 0 && <p>Record : {best} FCFA</p>}<Button size="lg" onClick={start}><Play size={16} />Démarrer</Button></div>}
        {isPaused && <div className="game-overlay"><h2>Pause</h2><Button size="lg" onClick={togglePause}><Play size={16} />Reprendre</Button></div>}
        {phase === 'over' && <div className="game-overlay"><h2>{end.title}</h2><p>{end.text}</p><p className="game-final">Gains : <strong>{score(s)} FCFA</strong> · {s.delivered} passager{s.delivered > 1 ? 's' : ''} livré{s.delivered > 1 ? 's' : ''}</p>{record ? <p className="game-record">Nouveau record !</p> : <p>Record : {best} FCFA</p>}
          {elapsed >= MIN_SAVE_SECONDS && <ScoreSaver key={runId} game={slug} score={score(s)} durationS={elapsed} />}
          <div className="game-overlay-buttons"><Button size="lg" onClick={start}><RotateCcw size={16} />Rejouer</Button><Button asChild size="lg" variant="outline"><Link to="/jeux">Retour au catalogue</Link></Button></div></div>}
      </div>
      <div className="game-touch" aria-label="Commandes tactiles">
        <button type="button" onPointerDown={(e) => { e.stopPropagation(); go(-1); }}><ArrowLeft size={20} />Gauche</button>
        <button type="button" onPointerDown={(e) => { e.stopPropagation(); go(1); }}>Droite<ArrowRight size={20} /></button>
      </div>
      <p className="game-hint">Ramassez les 🙋 passagers et déposez-les aux 🏁 arrêts : chaque passager livré rapporte {cfg.fare} FCFA. {LIVES} vies, {GAME_SECONDS} secondes. Un choc vous fait perdre une vie et vos passagers.</p>
    </section>
  );
}
