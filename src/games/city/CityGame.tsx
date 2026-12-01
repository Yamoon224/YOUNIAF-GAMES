import { useEffect, useRef, useState } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowLeft, Building2, Check, Hammer, Play, RotateCcw, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScoreSaver } from '@/components/platform/score-saver';
import {
  ACTIONS_PER_YEAR, BUILDINGS, BUILDING_ORDER, EVENTS, MAX_SCORE, SIZE, YEARS, ending, endYear, houseInfo, income, initialState, place, satisfaction, score,
  type BuildingId, type State, type YearReport,
} from './engine';

const SLUG = 'ma-cite-africaine';
const BEST_KEY = `youniaf:${SLUG}:best`;
const readBest = () => { try { return Number(localStorage.getItem(BEST_KEY)) || 0; } catch { return 0; } };
const writeBest = (v: number) => { try { localStorage.setItem(BEST_KEY, String(v)); } catch { /* stockage indisponible */ } };
const fcfa = (n: number) => `${Math.round(n).toLocaleString('fr-FR')} FCFA`;
const signed = (n: number) => `${n >= 0 ? '+' : '−'}${Math.abs(Math.round(n)).toLocaleString('fr-FR')}`;
const tone = (sat: number) => (sat >= 70 ? 'good' : sat >= 40 ? 'mid' : 'bad');

type Phase = 'ready' | 'playing' | 'report' | 'done';

export function CityGame() {
  const [phase, setPhase] = useState<Phase>('ready');
  const [game, setGame] = useState<State>(() => initialState());
  const [selected, setSelected] = useState<BuildingId>('house');
  const [report, setReport] = useState<YearReport | null>(null);
  const [hover, setHover] = useState<number | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [best, setBest] = useState(0);
  const [record, setRecord] = useState(false);
  const [runId, setRunId] = useState(0);
  const startedAt = useRef(0);

  useEffect(() => setBest(readBest()), []);

  const start = () => { setGame(initialState()); setReport(null); setRecord(false); setMessage(null); setSelected('house'); startedAt.current = Date.now(); setRunId(n => n + 1); setPhase('playing'); };
  const clone = () => structuredClone(game) as State;

  const build = (cell: number) => {
    const next = clone(); const err = place(next, cell, selected);
    if (err) { setMessage(err); return; }
    setMessage(null); setGame(next);
  };
  const finishYear = () => {
    const next = clone(); const r = endYear(next); setGame(next); setReport(r); setMessage(null); setPhase('report');
  };
  const proceed = () => {
    if (!game.over) { setPhase('playing'); return; }
    if (game.over === 'done') { const sc = score(game); if (sc > best) { setBest(sc); writeBest(sc); setRecord(true); } }
    setPhase('done');
  };

  const inc = income(game, game.population);
  const sat = Math.round(satisfaction(game));
  const ev = EVENTS[game.event];
  const hoverInfo = hover !== null && game.grid[hover] === 'house' ? houseInfo(game, hover) : null;
  const hoverBuilding = hover !== null ? game.grid[hover] : null;
  const end = ending(game);

  const stats = (
    <div className="ft-stats" aria-live="polite">
      <div><span>Année</span><strong>{Math.min(game.year, YEARS)}/{YEARS}</strong></div>
      <div><span>Trésorerie</span><strong>{fcfa(game.money)}</strong></div>
      <div><span>Habitants</span><strong>{game.population.toLocaleString('fr-FR')}</strong></div>
      <div><span>Bien-être</span><strong>{sat}/100</strong><i style={{ width: `${sat}%` }} /></div>
    </div>
  );

  return (
    <section className="page-container game-play bac">
      <div className="game-play-bar">
        <Button asChild variant="ghost" size="sm"><Link to="/jeux/$slug" params={{ slug: SLUG }}><ArrowLeft size={15} />Fiche du jeu</Link></Button>
        <h1>Ma cité africaine</h1>
        <Button variant="outline" size="sm" onClick={() => setPhase('ready')} aria-label="Recommencer"><RotateCcw size={15} /></Button>
      </div>

      {phase === 'ready' && <div className="bac-panel bac-center">
        <Building2 size={36} />
        <h2>Bâtissez la cité de demain</h2>
        <p>Vous avez {YEARS} ans et {fcfa(game.money)} pour faire grandir une cité. Chaque année, vos {ACTIONS_PER_YEAR} équipes d’ouvriers posent un bâtiment sur la grille. Les maisons attirent des habitants, mais seulement si elles sont proches de l’eau, de l’électricité, de la santé, de l’école, d’un marché et d’un lieu de rencontre. Attention aux charges d’entretien : une cité qui ne peut plus payer fait faillite !</p>
        {best > 0 && <p>Meilleur score : <strong>{best}</strong></p>}
        <Button size="lg" onClick={start}><Play size={16} />Poser la première pierre</Button>
      </div>}

      {phase === 'playing' && <>
        {stats}
        <div className={`ft-event ft-event-${ev.id === 'drought' ? 'rain' : ev.id === 'none' ? 'none' : 'party'}`}><strong>{ev.title}</strong> — {ev.text}</div>
        <div className="city-layout">
          <div className="city-board">
            <div className="city-grid" role="group" aria-label="Plan de la cité" style={{ gridTemplateColumns: `repeat(${SIZE}, 1fr)` }}>
              {game.grid.map((b, i) => {
                const h = b === 'house' ? houseInfo(game, i) : null;
                const label = `Ligne ${Math.floor(i / SIZE) + 1}, colonne ${(i % SIZE) + 1} : ${b ? BUILDINGS[b].name : 'terrain libre'}`;
                return <button key={i} type="button" aria-label={label} className={`city-cell ${b ? 'built' : ''} ${h ? tone(h.satisfaction) : ''}`}
                  onClick={() => build(i)} onMouseEnter={() => setHover(i)} onFocus={() => setHover(i)} onMouseLeave={() => setHover(null)} disabled={!!b}>
                  <span aria-hidden>{b ? BUILDINGS[b].emoji : ''}</span>{h && <i aria-hidden>{Math.round(h.satisfaction)}</i>}
                </button>;
              })}
            </div>
            <p className="city-info" aria-live="polite">
              {hoverInfo ? <>Maison : {hoverInfo.capacity} habitants max · bien-être {Math.round(hoverInfo.satisfaction)}/100 — {[['Eau', hoverInfo.water], ['Électricité', hoverInfo.power], ['Santé', hoverInfo.health], ['École', hoverInfo.school], ['Marché', hoverInfo.market], ['Lieu de rencontre', hoverInfo.park]].map(([n, ok]) => <span key={n as string} className={ok ? 'ft-gain' : 'ft-loss'}>{ok ? <Check size={12} /> : <X size={12} />}{n as string} </span>)}{hoverInfo.pollution && <span className="ft-loss">Pollution </span>}</>
                : hoverBuilding ? <>{BUILDINGS[hoverBuilding].emoji} {BUILDINGS[hoverBuilding].name} — {BUILDINGS[hoverBuilding].desc}</>
                : 'Choisissez un bâtiment, puis touchez une case libre. Survolez une maison pour voir ses services.'}
            </p>
          </div>

          <div className="city-side">
            <div className="city-palette" role="radiogroup" aria-label="Bâtiments">
              {BUILDING_ORDER.map(id => { const b = BUILDINGS[id]; const afford = game.money >= b.cost; return (
                <button key={id} type="button" role="radio" aria-checked={selected === id} className={`city-pick ${selected === id ? 'active' : ''}`} disabled={!afford} onClick={() => setSelected(id)}>
                  <span aria-hidden>{b.emoji}</span><span className="city-pick-body"><strong>{b.name}</strong><small>{fcfa(b.cost)}{b.upkeep ? ` · −${b.upkeep}/an` : ''}</small></span>
                </button>); })}
            </div>
            <p className="city-desc">{BUILDINGS[selected].desc}</p>
            <div className="city-turn">
              <span><Hammer size={14} /> Ouvriers : <strong>{game.actionsLeft}/{ACTIONS_PER_YEAR}</strong></span>
              <span className={inc.net >= 0 ? 'ft-gain' : 'ft-loss'}>Revenu estimé : {signed(inc.net)}/an</span>
            </div>
            {message && <p className="ft-error" role="alert">{message}</p>}
            {inc.net < 0 && game.money + inc.net < 0 && <p className="ft-error" role="alert">Attention : à ce rythme, la caisse sera vide à la fin de l’année.</p>}
            <Button size="lg" onClick={finishYear}>{game.actionsLeft === 0 ? 'Terminer l’année' : 'Passer à l’année suivante'}</Button>
          </div>
        </div>
      </>}

      {phase === 'report' && report && <>
        {stats}
        <div className="bac-panel">
          <h2>Bilan de l’année {report.year}</h2>
          <p>{EVENTS[report.event].title} · {report.population.toLocaleString('fr-FR')} habitants · bien-être {report.satisfaction}/100</p>
          <ul className="ft-report">
            <li><span>Impôts</span><strong>+{fcfa(report.taxes)}</strong></li>
            {report.markets > 0 && <li><span>Marchés</span><strong>+{fcfa(report.markets)}</strong></li>}
            {report.factories > 0 && <li><span>Ateliers-usines</span><strong>+{fcfa(report.factories)}</strong></li>}
            <li><span>Entretien des bâtiments</span><strong>−{fcfa(report.upkeep)}</strong></li>
            <li className={report.income >= 0 ? 'ft-gain' : 'ft-loss'}><span>Résultat</span><strong>{signed(report.income)} FCFA</strong></li>
          </ul>
          {game.over === 'bankrupt' && <p className="ft-error" role="alert">La trésorerie est négative : la cité ne peut plus payer ses services.</p>}
          <Button size="lg" onClick={proceed}>{game.over ? 'Voir le bilan final' : `Année ${game.year}`}</Button>
        </div>
      </>}

      {phase === 'done' && <div className="bac-panel bac-center">
        <h2>{end.title}</h2>
        <p>{end.text}</p>
        <div className="city-grid city-final" style={{ gridTemplateColumns: `repeat(${SIZE}, 1fr)` }} aria-hidden>
          {game.grid.map((b, i) => <span key={i} className={`city-cell built ${b === 'house' ? tone(houseInfo(game, i, 'none').satisfaction) : ''}`}>{b ? BUILDINGS[b].emoji : ''}</span>)}
        </div>
        <p className="game-final">Score : <strong>{score(game)}</strong> · {game.population.toLocaleString('fr-FR')} habitants · bien-être {Math.round(satisfaction(game, 'none'))}/100 · {fcfa(game.money)} en caisse</p>
        {game.over === 'done' ? (record ? <p className="game-record">Nouveau record !</p> : <p>Record : {best}</p>) : <p>Seules les cités menées à terme comptent pour le record et le classement.</p>}
        {game.over === 'done' && <ScoreSaver key={runId} game={SLUG} score={score(game)} durationS={(Date.now() - startedAt.current) / 1000} />}
        <p className="admin-note">Barème : 2 points par habitant, 5 points par point de bien-être, 1 point pour 2 FCFA en caisse (400 FCFA maximum). Maximum théorique : {MAX_SCORE}.</p>
        <div className="game-overlay-buttons"><Button size="lg" onClick={start}><RotateCcw size={16} />Rejouer</Button><Button asChild size="lg" variant="outline"><Link to="/jeux">Retour au catalogue</Link></Button></div>
      </div>}
    </section>
  );
}
