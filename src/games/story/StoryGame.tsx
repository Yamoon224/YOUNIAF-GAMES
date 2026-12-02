import { useEffect, useRef, useState } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowLeft, BookOpen, Lock, Play, RotateCcw, ScrollText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScoreSaver } from '@/components/platform/score-saver';
import { choose, currentScene, isEnding, newStory, options, paragraphs, score, type State, type Story } from './engine';

const MIN_SAVE_SECONDS = 25;
const readJson = <T,>(key: string, fallback: T): T => { try { const v = localStorage.getItem(key); return v ? (JSON.parse(v) as T) : fallback; } catch { return fallback; } };
const writeJson = (key: string, v: unknown) => { try { localStorage.setItem(key, JSON.stringify(v)); } catch { /* stockage indisponible */ } };
const KIND_LABEL = { good: 'Belle fin', neutral: 'Fin mitigée', bad: 'Fin malheureuse' } as const;

export function StoryGame({ story }: { story: Story }) {
  const bestKey = `youniaf:${story.slug}:best`, endsKey = `youniaf:${story.slug}:endings`;
  const state = useRef<State>(newStory(story));
  const [, bump] = useState(0);
  const [mode, setMode] = useState<'ready' | 'playing'>('ready');
  const [best, setBest] = useState(0);
  const [found, setFound] = useState<string[]>([]);
  const [record, setRecord] = useState(false);
  const [runId, setRunId] = useState(0);
  const startedAt = useRef(0);
  const endElapsed = useRef(0);
  const articleRef = useRef<HTMLElement>(null);
  const refresh = () => bump(n => n + 1);
  const endingIds = Object.keys(story.scenes).filter(id => story.scenes[id]!.ending);

  useEffect(() => { setBest(readJson(bestKey, 0)); setFound(readJson<string[]>(endsKey, [])); }, [bestKey, endsKey]);

  const start = () => { state.current = newStory(story); setRecord(false); startedAt.current = Date.now(); setRunId(n => n + 1); setMode('playing'); refresh(); };

  const pick = (index: number) => {
    const st = state.current; if (mode !== 'playing' || isEnding(story, st)) return;
    choose(story, st, index);
    if (isEnding(story, st)) {
      endElapsed.current = (Date.now() - startedAt.current) / 1000;
      const sc = score(story, st); if (sc > readJson(bestKey, 0)) { writeJson(bestKey, sc); setBest(sc); setRecord(true); }
      if (!found.includes(st.scene)) { const next = [...found, st.scene]; setFound(next); writeJson(endsKey, next); }
    }
    refresh(); articleRef.current?.scrollIntoView({ block: 'start', behavior: 'smooth' });
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (mode !== 'playing' || !/^[1-9]$/.test(e.key)) return; const st = state.current; if (isEnding(story, st)) return;
      const o = options(story, st)[Number(e.key) - 1]; if (o?.enabled) pick(o.index);
    };
    window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey);
  });

  const st = state.current; const scene = currentScene(story, st); const ended = isEnding(story, st);
  return (
    <section className="page-container game-play bac">
      <div className="game-play-bar">
        <Button asChild variant="ghost" size="sm"><Link to="/jeux/$slug" params={{ slug: story.slug }}><ArrowLeft size={15} />Fiche du jeu</Link></Button>
        <h1>{story.title}</h1>
        <Button variant="outline" size="sm" onClick={() => setMode('ready')} aria-label="Recommencer"><RotateCcw size={15} /></Button>
      </div>

      {mode === 'ready' && <div className="bac-panel bac-center">
        <BookOpen size={36} />
        <h2>{story.title}</h2>
        <p>{story.intro}</p>
        <p className="admin-note">Fins découvertes : {found.length}/{endingIds.length}. Rejouez pour essayer d’autres chemins et débloquer des choix cachés.</p>
        {best > 0 && <p>Meilleur score : <strong>{best}</strong></p>}
        <Button size="lg" onClick={start}><Play size={16} />Commencer l’histoire</Button>
      </div>}

      {mode === 'playing' && <article ref={articleRef} className="bac-panel story" aria-live="polite">
        <div className="story-traits" aria-label="Vos qualités">
          {story.traits.map(t => <span key={t.id} className={t.id === 'jours' ? 'trait time' : 'trait'}>{t.id === 'jours' ? '⏳' : ''} {t.label} <strong>{st.traits[t.id] ?? 0}</strong></span>)}
          <span className="trait pts">Points <strong>{st.points}</strong></span>
        </div>
        <h2 className="sim-title">{scene.title}</h2>
        <div className="story-text">{paragraphs(story, st).map((p, i) => <p key={i}>{p}</p>)}</div>
        {scene.note && <aside className="story-note"><ScrollText size={14} aria-hidden /> <span><strong>À savoir.</strong> {scene.note}</span></aside>}

        {!ended && <div className="sim-choices" role="group" aria-label="Vos choix">
          {options(story, st).map(({ choice, index, enabled }) => (
            <button key={index} type="button" className={`sim-choice ${enabled ? '' : 'locked'}`} disabled={!enabled} onClick={() => pick(index)}>
              <span className="quiz-key">{enabled ? index + 1 : <Lock size={12} aria-label="Verrouillé" />}</span>
              <span className="sim-choice-body"><strong>{choice.label}</strong>{!enabled && choice.hint && <small>{choice.hint}</small>}</span>
            </button>
          ))}
        </div>}

        {ended && <div className="story-end">
          <span className={`story-kind ${scene.ending!.kind}`}>{KIND_LABEL[scene.ending!.kind]}</span>
          <h3>{scene.ending!.title}</h3>
          <p className="game-final">Score : <strong>{score(story, st)}</strong> · {st.path.length - 1} choix</p>
          {record ? <p className="game-record">Nouveau record !</p> : <p>Record : {best}</p>}
          <p className="admin-note">Fins découvertes : {found.length}/{endingIds.length}</p>
          {endElapsed.current >= MIN_SAVE_SECONDS && <ScoreSaver key={runId} game={story.slug} score={score(story, st)} durationS={endElapsed.current} />}
          <div className="game-overlay-buttons"><Button size="lg" onClick={start}><RotateCcw size={16} />Rejouer, autre chemin</Button><Button asChild size="lg" variant="outline"><Link to="/jeux">Retour au catalogue</Link></Button></div>
        </div>}
      </article>}
    </section>
  );
}
