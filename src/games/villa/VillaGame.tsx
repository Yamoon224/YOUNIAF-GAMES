import { useRef, useState } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowLeft, Gavel, Play, RotateCcw, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScoreSaver } from '@/components/platform/score-saver';
import {
  CLUE_COST, MAX_ACCUSATIONS, MIN_CLUES_TO_ACCUSE, OBJECTS, ROOMS, SUSPECTS, VICTIM, WRONG_COST, accuse, canAccuse, clueSource, clueText, ending, newGame, reveal, score, type Game,
} from './engine';

const SLUG = 'la-villa-des-secrets';
const BEST_KEY = `youniaf:${SLUG}:best`;
const readBest = () => { try { return Number(localStorage.getItem(BEST_KEY)) || 0; } catch { return 0; } };
const writeBest = (v: number) => { try { localStorage.setItem(BEST_KEY, String(v)); } catch { /* stockage indisponible */ } };
const MARKS = ['', '✗', '✓'] as const;

type Mode = 'ready' | 'playing' | 'done';
type Tab = 'rooms' | 'objects';

export function VillaGame() {
  const game = useRef<Game | null>(null);
  const [, bump] = useState(0);
  const [mode, setMode] = useState<Mode>('ready');
  const [tab, setTab] = useState<Tab>('rooms');
  const [marks, setMarks] = useState<Record<string, number>>({});
  const [chosen, setChosen] = useState<number | null>(null);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);
  const [best, setBest] = useState(0);
  const [record, setRecord] = useState(false);
  const [runId, setRunId] = useState(0);
  const [started, setStarted] = useState(0);
  const refresh = () => bump(n => n + 1);

  const start = () => {
    game.current = newGame(); setMarks({}); setChosen(null); setMessage(null); setRecord(false); setTab('rooms'); setBest(readBest());
    setStarted(Date.now()); setRunId(n => n + 1); setMode('playing'); refresh();
  };
  const g = game.current;

  const search = () => { if (!g) return; reveal(g); setMessage(null); refresh(); };
  const toggleMark = (key: string) => setMarks(m => ({ ...m, [key]: ((m[key] ?? 0) + 1) % 3 }));
  const accuseNow = () => {
    if (!g || chosen === null) return;
    const ok = accuse(g, chosen);
    if (ok) {
      const sc = score(g); if (sc > readBest()) { writeBest(sc); setBest(sc); setRecord(true); }
      setMode('done');
    } else if (g.phase === 'lost') setMode('done');
    else setMessage({ ok: false, text: `${SUSPECTS[chosen]!.name} n’est pas le coupable ! −${WRONG_COST} points. Il vous reste ${MAX_ACCUSATIONS - g.wrong} accusation.` });
    setChosen(null); refresh();
  };

  const header = (
    <div className="game-play-bar">
      <Button asChild variant="ghost" size="sm"><Link to="/jeux/$slug" params={{ slug: SLUG }}><ArrowLeft size={15} />Fiche du jeu</Link></Button>
      <h1>La Villa des secrets</h1>
      <Button variant="outline" size="sm" onClick={() => setMode('ready')} aria-label="Recommencer"><RotateCcw size={15} /></Button>
    </div>
  );

  if (mode === 'ready' || !g) return (
    <section className="page-container game-play bac">{header}
      <div className="bac-panel bac-center">
        <Search size={36} />
        <h2>Un crime a eu lieu à la villa</h2>
        <p>{VICTIM}, le maître des lieux, a été retrouvé sans vie. Six personnes séjournaient dans la villa : au moment du drame, chacune était seule dans une pièce différente et tenait un objet différent. Le coupable est celui qui se trouvait dans la pièce du crime avec l’arme du crime.</p>
        <p>Cherchez des indices (chacun vous coûte {CLUE_COST} points), notez vos déductions dans le carnet, puis accusez quelqu’un. Tous les indices sont vrais, et chaque affaire n’a qu’une seule solution logique : aucune devinette nécessaire. Mais attention, vous n’avez droit qu’à {MAX_ACCUSATIONS} accusations (−{WRONG_COST} points pour la première erreur).</p>
        {best > 0 && <p>Meilleur score : <strong>{best}</strong></p>}
        <Button size="lg" onClick={start}><Play size={16} />Ouvrir l’enquête</Button>
      </div>
    </section>
  );

  const p = g.puzzle; const revealed = p.deck.slice(0, g.revealed); const exhausted = g.revealed >= p.deck.length;
  const end = ending(g);

  if (mode === 'done') return (
    <section className="page-container game-play bac">{header}
      <div className="bac-panel bac-center">
        <h2>{end.title}</h2>
        <p>{end.text}</p>
        <p className="game-final">{g.phase === 'won' ? <>Coupable : <strong>{SUSPECTS[p.culprit]!.name}</strong> · Score : <strong>{score(g)}</strong> · {g.revealed} indice{g.revealed > 1 ? 's' : ''}</> : <>Le coupable était <strong>{SUSPECTS[p.culprit]!.name}</strong>.</>}</p>
        {g.phase === 'won' ? (record ? <p className="game-record">Nouveau record !</p> : <p>Record : {best}</p>) : <p>Seules les enquêtes résolues comptent pour le record et le classement.</p>}
        {g.phase === 'won' && <ScoreSaver key={runId} game={SLUG} score={score(g)} durationS={(Date.now() - started) / 1000} />}
        <div className="villa-truth" role="table" aria-label="La vérité">
          <div role="row" className="villa-truth-head"><span>Suspect</span><span>Pièce</span><span>Objet</span></div>
          {SUSPECTS.map((s, i) => <div role="row" key={s.name} className={i === p.culprit ? 'culprit' : ''}><span>{s.name} <small>{s.role}</small></span><span>{ROOMS[p.truth.rooms[i]!]!.name}</span><span>{OBJECTS[p.truth.objs[i]!]!.name}</span></div>)}
        </div>
        <p className="admin-note">Cette affaire pouvait être résolue avec {p.solvedAt} indices.</p>
        <div className="game-overlay-buttons"><Button size="lg" onClick={start}><RotateCcw size={16} />Nouvelle affaire</Button><Button asChild size="lg" variant="outline"><Link to="/jeux">Retour au catalogue</Link></Button></div>
      </div>
    </section>
  );

  const cols = tab === 'rooms' ? ROOMS.map(r => r.name) : OBJECTS.map(o => o.name);
  const special = tab === 'rooms' ? p.crimeRoom : p.weapon;
  return (
    <section className="page-container game-play bac">{header}
      <div className="bac-panel villa-case">
        <span className="sim-theme">Dossier de l’affaire</span>
        <p className="sim-text"><strong>{VICTIM}</strong> a été retrouvé sans vie <strong>{ROOMS[p.crimeRoom]!.loc}</strong>. L’arme du crime : <strong>{OBJECTS[p.weapon]!.def}</strong>. Le coupable est celui qui se trouvait {ROOMS[p.crimeRoom]!.loc} avec {OBJECTS[p.weapon]!.def}.</p>
        <p className="admin-note">Chacun des six suspects était seul dans une pièce différente et tenait un objet différent. Tous les indices sont vrais.</p>
      </div>

      <div className="villa-layout">
        <div className="bac-panel">
          <h2 style={{ fontSize: 22 }}>Indices ({g.revealed})</h2>
          {revealed.length === 0 ? <p>Aucun indice pour l’instant.</p> : <ol className="villa-clues">{revealed.map((c, i) => <li key={i} className={i === revealed.length - 1 ? 'new' : ''}><small>{clueSource(i)}</small><span>{clueText(c)}</span></li>)}</ol>}
          <Button onClick={search} disabled={exhausted}><Search size={15} />{exhausted ? 'Plus aucun indice' : `Chercher un indice (−${CLUE_COST} pts)`}</Button>
        </div>

        <div className="bac-panel">
          <div className="villa-tabs" role="tablist" aria-label="Carnet de notes">
            <button role="tab" aria-selected={tab === 'rooms'} className={tab === 'rooms' ? 'active' : ''} onClick={() => setTab('rooms')}>Carnet : pièces</button>
            <button role="tab" aria-selected={tab === 'objects'} className={tab === 'objects' ? 'active' : ''} onClick={() => setTab('objects')}>Carnet : objets</button>
          </div>
          <p className="admin-note">Touchez une case pour noter ✗ (impossible) ou ✓ (certain). Ces notes ne comptent pas dans le score.</p>
          <div className="admin-scroll"><table className="villa-grid"><thead><tr><th></th>{cols.map((c, i) => <th key={c} className={i === special ? 'special' : ''}>{c}</th>)}</tr></thead>
            <tbody>{SUSPECTS.map((s, si) => <tr key={s.name}><th scope="row">{s.name}<small>{s.role}</small></th>
              {cols.map((c, ci) => { const k = `${tab}:${si}:${ci}`; const m = marks[k] ?? 0; return <td key={c}><button type="button" className={`villa-cell m${m}`} aria-label={`${s.name} — ${c} : ${m === 0 ? 'non noté' : m === 1 ? 'impossible' : 'certain'}`} onClick={() => toggleMark(k)}>{MARKS[m]}</button></td>; })}</tr>)}</tbody></table></div>
        </div>
      </div>

      <div className="bac-panel">
        <h2 style={{ fontSize: 22 }}><Gavel size={18} style={{ display: 'inline', verticalAlign: '-2px' }} /> Accuser</h2>
        <div className="villa-suspects" role="radiogroup" aria-label="Qui est le coupable ?">
          {SUSPECTS.map((s, i) => <button key={s.name} type="button" role="radio" aria-checked={chosen === i} className={chosen === i ? 'active' : ''} onClick={() => setChosen(i)}><strong>{s.name}</strong><small>{s.role}</small></button>)}
        </div>
        {!canAccuse(g) && <p className="admin-note">Rassemblez au moins {MIN_CLUES_TO_ACCUSE} indices avant d’accuser ({Math.max(0, MIN_CLUES_TO_ACCUSE - g.revealed)} de plus).</p>}
        {message && <p className="ft-error" role="alert">{message.text}</p>}
        <Button size="lg" onClick={accuseNow} disabled={!canAccuse(g) || chosen === null}>{chosen === null ? 'Choisissez un suspect' : `Accuser ${SUSPECTS[chosen]!.name}`}</Button>
        <p className="admin-note">Accusations restantes : {MAX_ACCUSATIONS - g.wrong}/{MAX_ACCUSATIONS} · Score actuel si vous trouvez : {Math.max(200, 1000 - CLUE_COST * g.revealed - WRONG_COST * g.wrong)}</p>
      </div>
    </section>
  );
}
