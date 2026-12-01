import { useEffect, useRef, useState } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowLeft, Lock, Megaphone, Minus, Plus, RotateCcw, Store } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScoreSaver } from '@/components/platform/score-saver';
import {
  AD_COST, DAYS, TARGET, buyUpgrade, capacity, dailyFixed, dishes, events, finalScore, initialState, isOver, isUnlocked,
  planCost, planPortions, runDay, unitCost, upgrades, validatePlan, won, type DayReport, type Plan, type State,
} from './engine';

const BEST_KEY = 'youniaf:food-tycoon:best';
const readBest = () => { try { return Number(localStorage.getItem(BEST_KEY)) || 0; } catch { return 0; } };
const writeBest = (v: number) => { try { localStorage.setItem(BEST_KEY, String(v)); } catch { /* stockage indisponible */ } };
const fcfa = (n: number) => `${Math.round(n).toLocaleString('fr-FR')} FCFA`;
const emptyPlan = (): Plan => ({ portions: {}, prices: Object.fromEntries(dishes.map(d => [d.id, d.ref])), ad: false });

type Phase = 'intro' | 'planning' | 'report' | 'done';

export function FoodTycoon() {
  const [phase, setPhase] = useState<Phase>('intro');
  const [game, setGame] = useState<State>(() => initialState());
  const [plan, setPlan] = useState<Plan>(emptyPlan);
  const [report, setReport] = useState<DayReport | null>(null);
  const [best, setBest] = useState(0);
  const [record, setRecord] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const startedAt = useRef(0);
  const [runId, setRunId] = useState(0);

  useEffect(() => setBest(readBest()), []);

  const start = () => { startedAt.current = Date.now(); setRunId(n => n + 1); setGame(initialState()); setPlan(emptyPlan()); setReport(null); setRecord(false); setNotice(null); setPhase('planning'); };
  const clone = () => structuredClone(game) as State;
  const error = validatePlan(plan, game);
  const cap = capacity(game);

  const setPortions = (id: string, v: number) => setPlan(p => ({ ...p, portions: { ...p.portions, [id]: Math.max(0, v) } }));
  const setPrice = (id: string, v: number) => setPlan(p => ({ ...p, prices: { ...p.prices, [id]: Math.max(100, v) } }));

  const open = () => {
    if (error) return;
    const next = clone(); const r = runDay(next, plan);
    setGame(next); setReport(r); setNotice(null); setPhase('report');
  };
  const buy = (id: 'cook' | 'terrace') => {
    const next = clone(); const err = buyUpgrade(next, id);
    if (err) { setNotice(err); return; }
    setGame(next); setNotice(null);
  };
  const nextDay = () => {
    if (isOver(game)) {
      const score = finalScore(game);
      if (score > best) { setBest(score); writeBest(score); setRecord(true); }
      setPhase('done');
    } else setPhase('planning');
  };

  const header = (
    <div className="ft-stats" aria-live="polite">
      <div><span>Jour</span><strong>{Math.min(game.day, DAYS)}/{DAYS}</strong></div>
      <div><span>Trésorerie</span><strong>{fcfa(game.money)}</strong></div>
      <div><span>Réputation</span><strong>{Math.round(game.rep)}/100</strong><i style={{ width: `${game.rep}%` }} /></div>
      <div><span>Objectif</span><strong>{fcfa(TARGET)}</strong></div>
    </div>
  );

  return (
    <section className="page-container game-play ft">
      <div className="game-play-bar">
        <Button asChild variant="ghost" size="sm"><Link to="/jeux/$slug" params={{ slug: 'africa-food-tycoon' }}><ArrowLeft size={15} />Fiche du jeu</Link></Button>
        <h1>Africa Food Tycoon</h1>
        <Button variant="outline" size="sm" onClick={() => setPhase('intro')} aria-label="Recommencer"><RotateCcw size={15} /></Button>
      </div>

      {phase === 'intro' && <div className="bac-panel bac-center">
        <Store size={36} />
        <h2>Votre maquis ouvre ses portes</h2>
        <p>Vous avez {DAYS} jours et {fcfa(game.money)} pour atteindre {fcfa(TARGET)} de trésorerie. Chaque matin, choisissez ce que vous cuisinez et à quel prix. Les portions non vendues sont perdues. Trop cher, les clients partent ; trop peu de plats, ils s’énervent.</p>
        {best > 0 && <p>Meilleur score : <strong>{best}</strong></p>}
        <Button size="lg" onClick={start}>Ouvrir le restaurant</Button>
      </div>}

      {phase === 'planning' && <>
        {header}
        <div className={`ft-event ft-event-${game.event.id}`}><strong>{game.event.title}</strong> — {game.event.text}</div>
        <div className="bac-panel">
          <h2>Menu du jour</h2>
          <ul className="ft-dishes">
            {dishes.map(d => {
              const unlocked = isUnlocked(d, game);
              const n = plan.portions[d.id] ?? 0; const price = plan.prices[d.id] ?? d.ref;
              return (
                <li key={d.id} className={unlocked ? '' : 'ft-locked'}>
                  <div className="ft-dish-name"><strong>{d.name}</strong>
                    <small>{unlocked ? `Coût ${fcfa(unitCost(d, game))} / portion · prix conseillé ${fcfa(d.ref)}` : <><Lock size={12} /> Débloqué à {d.unlockRep} de réputation</>}</small></div>
                  {unlocked && <div className="ft-controls">
                    <div className="ft-stepper" aria-label={`Prix de ${d.name}`}><button type="button" onClick={() => setPrice(d.id, price - 100)} aria-label="Baisser le prix"><Minus size={14} /></button><span>{fcfa(price)}</span><button type="button" onClick={() => setPrice(d.id, price + 100)} aria-label="Augmenter le prix"><Plus size={14} /></button></div>
                    <div className="ft-stepper" aria-label={`Portions de ${d.name}`}><button type="button" onClick={() => setPortions(d.id, n - 5)} aria-label="Moins de portions"><Minus size={14} /></button><span>{n} portions</span><button type="button" onClick={() => setPortions(d.id, n + 5)} aria-label="Plus de portions"><Plus size={14} /></button></div>
                  </div>}
                </li>);
            })}
          </ul>
          <label className="ft-ad"><input type="checkbox" checked={plan.ad} onChange={e => setPlan(p => ({ ...p, ad: e.target.checked }))} /><Megaphone size={16} /> Publicité du jour ({fcfa(AD_COST)}) : +25 % de clients</label>
          <div className="ft-summary">
            <span>Portions : <strong>{planPortions(plan)}/{cap}</strong></span>
            <span>Ingrédients : <strong>{fcfa(planCost(plan, game))}</strong></span>
            <span>Charges fixes : <strong>{fcfa(dailyFixed(game))}</strong></span>
          </div>
          {error && planPortions(plan) > 0 && <p className="ft-error" role="alert">{error}</p>}
          <Button size="lg" onClick={open} disabled={!!error}>Ouvrir pour la journée</Button>
        </div>

        <div className="bac-panel">
          <h2>Investissements</h2>
          <ul className="ft-dishes">
            {upgrades.map(u => { const have = u.id === 'cook' ? game.cooks - 1 : game.terrace; const maxed = have >= u.max; return (
              <li key={u.id}><div className="ft-dish-name"><strong>{u.name} ({have}/{u.max})</strong><small>{u.desc}</small></div>
                <Button variant="outline" size="sm" disabled={maxed || game.money < u.cost} onClick={() => buy(u.id)}>{maxed ? 'Complet' : fcfa(u.cost)}</Button></li>); })}
          </ul>
          {notice && <p className="ft-error" role="alert">{notice}</p>}
        </div>
      </>}

      {phase === 'report' && report && <>
        {header}
        <div className="bac-panel">
          <h2>Bilan du jour {report.day}</h2>
          <p>{events.find(e => e.id === report.event)?.title} · {report.demand} clients attendus · {report.served} servis</p>
          <ul className="ft-report">
            {dishes.filter(d => report.sold[d.id]).map(d => <li key={d.id}><span>{d.name}</span><strong>{report.sold[d.id]} vendus</strong></li>)}
            <li><span>Recettes</span><strong>+{fcfa(report.revenue)}</strong></li>
            <li><span>Ingrédients</span><strong>−{fcfa(report.ingredients)}</strong></li>
            <li><span>Loyer et salaires</span><strong>−{fcfa(report.fixed)}</strong></li>
            {report.ad > 0 && <li><span>Publicité</span><strong>−{fcfa(report.ad)}</strong></li>}
            <li className={report.profit >= 0 ? 'ft-gain' : 'ft-loss'}><span>Résultat</span><strong>{report.profit >= 0 ? '+' : '−'}{fcfa(Math.abs(report.profit))}</strong></li>
          </ul>
          <ul className="ft-tips">
            {report.lost > 0 && <li>{report.lost} client(s) repartis faute de plats ou de capacité : préparez-en plus.</li>}
            {report.refused > 0 && <li>{report.refused} client(s) ont refusé vos prix.</li>}
            {report.wasted > 0 && <li>{report.wasted} portion(s) invendue(s) jetée(s).</li>}
            <li>Réputation {report.repDelta >= 0 ? '+' : ''}{report.repDelta.toFixed(1)}</li>
            {report.unlocked.map(id => <li key={id} className="ft-gain">Nouveau plat débloqué : {dishes.find(d => d.id === id)?.name} !</li>)}
          </ul>
          <Button size="lg" onClick={nextDay}>{isOver(game) ? 'Voir le résultat final' : `Jour ${game.day}`}</Button>
        </div>
      </>}

      {phase === 'done' && <div className="bac-panel bac-center">
        <h2>{won(game) ? 'Objectif atteint !' : game.day <= DAYS ? 'Faillite' : 'Objectif manqué'}</h2>
        <p>{won(game) ? `Votre maquis dépasse ${fcfa(TARGET)} : place à un deuxième restaurant.` : game.day <= DAYS ? 'Vous ne pouvez plus payer vos charges.' : `Il vous manquait ${fcfa(TARGET - game.money)}.`}</p>
        <p className="game-final">Trésorerie : <strong>{fcfa(game.money)}</strong> · Réputation : {Math.round(game.rep)}</p>
        <p className="game-final">Score : <strong>{finalScore(game)}</strong></p>
        {record ? <p className="game-record">Nouveau record !</p> : <p>Record : {best}</p>}
        <ScoreSaver key={runId} game="africa-food-tycoon" score={finalScore(game)} durationS={(Date.now() - startedAt.current) / 1000} />
        <div className="game-overlay-buttons"><Button size="lg" onClick={start}><RotateCcw size={16} />Rejouer</Button><Button asChild size="lg" variant="outline"><Link to="/jeux">Retour au catalogue</Link></Button></div>
      </div>}
    </section>
  );
}
