import { useEffect, useRef, useState, type ComponentType } from 'react';
import { Link } from '@tanstack/react-router';
import { AlertTriangle, ArrowDown, ArrowLeft, ArrowUp, Play, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScoreSaver } from '@/components/platform/score-saver';
import { current, ending, finalScore, finished, initialState, resolve, survived, type Resolution, type Scenario, type SimConfig, type State } from './engine';

export type SimUi = {
  config: SimConfig; bank: Scenario[];
  title: string; intro: string; startLabel: string;
  /** « Trimestre », « Semestre »… */
  roundWord: string;
  icons: Record<string, ComponentType<{ size?: number; 'aria-hidden'?: boolean }>>;
  headerIcon: ComponentType<{ size?: number }>;
};

const readBest = (key: string) => { try { return Number(localStorage.getItem(key)) || 0; } catch { return 0; } };
const writeBest = (key: string, v: number) => { try { localStorage.setItem(key, String(v)); } catch { /* stockage indisponible */ } };
const signed = (n: number) => (n > 0 ? `+${n}` : String(n));

type Phase = 'ready' | 'deciding' | 'outcome' | 'done';

export function SimGame({ ui }: { ui: SimUi }) {
  const { config: cfg, bank } = ui;
  const bestKey = `youniaf:${cfg.slug}:best`;
  const [phase, setPhase] = useState<Phase>('ready');
  const [game, setGame] = useState<State>(() => initialState(cfg, bank));
  const [result, setResult] = useState<Resolution | null>(null);
  const [best, setBest] = useState(0);
  const [record, setRecord] = useState(false);
  const [runId, setRunId] = useState(0);
  const startedAt = useRef(0);
  const HeaderIcon = ui.headerIcon;

  useEffect(() => setBest(readBest(bestKey)), [bestKey]);

  const start = () => { setGame(initialState(cfg, bank)); setResult(null); setRecord(false); startedAt.current = Date.now(); setRunId(n => n + 1); setPhase('deciding'); };
  const choose = (i: number) => {
    if (phase !== 'deciding') return;
    const next = structuredClone(game) as State; // le deck ne contient que des données simples
    const r = resolve(cfg, next, i); setGame(next); setResult(r); setPhase('outcome');
  };
  const proceed = () => {
    if (!finished(cfg, game)) { setResult(null); setPhase('deciding'); return; }
    const score = finalScore(cfg, game);
    if (survived(cfg, game) && score > best) { setBest(score); writeBest(bestKey, score); setRecord(true); }
    setPhase('done');
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (phase === 'deciding' && /^[1-3]$/.test(e.key)) choose(Number(e.key) - 1);
      else if (phase === 'outcome' && e.key === 'Enter') { e.preventDefault(); proceed(); }
    };
    window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey);
  });

  const sc = current(game);
  const end = ending(cfg, game);
  const gauges = (
    <div className="sim-gauges" aria-label="Indicateurs">
      {cfg.gauges.map(g => { const Icon = ui.icons[g]; const v = Math.round(game.gauges[g]!); const d = result?.effects[g] ?? 0;
        return <div key={g} className={`sim-gauge ${v <= 20 ? 'low' : ''}`}><div className="sim-gauge-head">{Icon && <Icon size={16} aria-hidden />}<span>{cfg.labels[g]}</span><strong>{v}</strong>{phase === 'outcome' && d !== 0 && <em className={d > 0 ? 'ft-gain' : 'ft-loss'}>{signed(d)}</em>}</div><div className="sim-meter" role="meter" aria-valuenow={v} aria-valuemin={0} aria-valuemax={100} aria-label={cfg.labels[g]}><i style={{ width: `${v}%` }} /></div></div>; })}
    </div>
  );

  return (
    <section className="page-container game-play bac">
      <div className="game-play-bar">
        <Button asChild variant="ghost" size="sm"><Link to="/jeux/$slug" params={{ slug: cfg.slug }}><ArrowLeft size={15} />Fiche du jeu</Link></Button>
        <h1>{ui.title}</h1>
        <Button variant="outline" size="sm" onClick={() => setPhase('ready')} aria-label="Recommencer"><RotateCcw size={15} /></Button>
      </div>

      {phase === 'ready' && <div className="bac-panel bac-center">
        <HeaderIcon size={36} />
        <h2>{ui.startLabel}</h2>
        <p>{ui.intro}</p>
        {best > 0 && <p>Meilleur score : <strong>{best}</strong></p>}
        <Button size="lg" onClick={start}><Play size={16} />Commencer</Button>
      </div>}

      {phase === 'deciding' && sc && <>
        {gauges}
        <div className="bac-panel">
          <div className="bac-status"><span>{ui.roundWord} {game.round + 1}/{cfg.rounds}</span><span className="sim-theme">{sc.theme}</span></div>
          <h2 className="sim-title">{sc.title}</h2>
          <p className="sim-text">{sc.text}</p>
          <div className="sim-choices" role="group" aria-label="Vos options">
            {sc.choices.map((c, i) => (
              <button key={i} type="button" className="sim-choice" onClick={() => choose(i)}>
                <span className="quiz-key">{i + 1}</span>
                <span className="sim-choice-body"><strong>{c.label}</strong>
                  <span className="sim-hints">{cfg.gauges.filter(g => c.effects[g]).map(g => <span key={g} className={(c.effects[g] ?? 0) > 0 ? 'up' : 'down'}>{(c.effects[g] ?? 0) > 0 ? <ArrowUp size={12} /> : <ArrowDown size={12} />}{cfg.labels[g]}</span>)}
                    {c.risk && <span className="risk"><AlertTriangle size={12} />Risqué</span>}</span></span>
              </button>
            ))}
          </div>
        </div>
      </>}

      {phase === 'outcome' && result && <>
        {gauges}
        <div className="bac-panel">
          <h2 className="sim-title">{result.risky ? 'Ça a mal tourné…' : 'Résultat'}</h2>
          <p className="sim-text">{result.outcome}</p>
          {result.over && <p className="ft-error" role="alert"><strong>{cfg.labels[result.over]} : 0.</strong> La situation devient irrécupérable.</p>}
          <Button size="lg" onClick={proceed}>{finished(cfg, game) ? 'Voir le bilan' : `${ui.roundWord} suivant`}</Button>
        </div>
      </>}

      {phase === 'done' && <div className="bac-panel bac-center">
        <h2>{end.title}</h2>
        <p>{end.text}</p>
        {gauges}
        <p className="game-final">Score : <strong>{finalScore(cfg, game)}</strong> · {game.round}/{cfg.rounds} {ui.roundWord.toLowerCase()}s</p>
        {survived(cfg, game) ? (record ? <p className="game-record">Nouveau record !</p> : <p>Record : {best}</p>)
          : <p>Seules les parties menées à terme comptent pour le record et le classement.</p>}
        {survived(cfg, game) && <ScoreSaver key={runId} game={cfg.slug} score={finalScore(cfg, game)} durationS={(Date.now() - startedAt.current) / 1000} />}
        <div className="game-overlay-buttons"><Button size="lg" onClick={start}><RotateCcw size={16} />Rejouer</Button><Button asChild size="lg" variant="outline"><Link to="/jeux">Retour au catalogue</Link></Button></div>
      </div>}
    </section>
  );
}
