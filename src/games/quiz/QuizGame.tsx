import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowLeft, Check, Play, RotateCcw, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScoreSaver } from '@/components/platform/score-saver';
import { QUESTIONS_PER_GAME, SECONDS_PER_QUESTION, buildQuiz, points, type Question, type RawQuestion } from './engine';

export type QuizConfig = { slug: string; title: string; intro: string; bank: RawQuestion[] };
type Phase = 'ready' | 'asking' | 'feedback' | 'done';
type Answer = { picked: number | null; correct: boolean; gained: number };

const readBest = (key: string) => { try { return Number(localStorage.getItem(key)) || 0; } catch { return 0; } };
const writeBest = (key: string, v: number) => { try { localStorage.setItem(key, String(v)); } catch { /* stockage indisponible */ } };
const LEVEL = { 1: 'Facile', 2: 'Moyen', 3: 'Difficile' } as const;

export function QuizGame({ config }: { config: QuizConfig }) {
  const bestKey = `youniaf:${config.slug}:best`;
  const [phase, setPhase] = useState<Phase>('ready');
  const [quiz, setQuiz] = useState<Question[]>([]);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [left, setLeft] = useState(SECONDS_PER_QUESTION);
  const [best, setBest] = useState(0);
  const [record, setRecord] = useState(false);
  const [runId, setRunId] = useState(0);
  const deadline = useRef(0);
  const startedAt = useRef(0);
  const leftRef = useRef(SECONDS_PER_QUESTION);

  useEffect(() => setBest(readBest(bestKey)), [bestKey]);

  const total = answers.reduce((t, a) => t + a.gained, 0);
  const streak = (list: Answer[]) => { let s = 0; for (let i = list.length - 1; i >= 0 && list[i]!.correct; i--) s++; return s; };

  const ask = useCallback(() => { deadline.current = Date.now() + SECONDS_PER_QUESTION * 1000; leftRef.current = SECONDS_PER_QUESTION; setLeft(SECONDS_PER_QUESTION); setPhase('asking'); }, []);
  const start = () => { setQuiz(buildQuiz(config.bank)); setIndex(0); setAnswers([]); setRecord(false); startedAt.current = Date.now(); setRunId(n => n + 1); ask(); };

  const answer = useCallback((picked: number | null) => {
    const q = quiz[index]; if (!q || phase !== 'asking') return;
    const correct = picked === q.correct;
    const gained = points(correct, leftRef.current, streak(answers));
    setAnswers(a => [...a, { picked, correct, gained }]); setPhase('feedback');
  }, [quiz, index, phase, answers]);

  // chronomètre basé sur l'horloge
  useEffect(() => {
    if (phase !== 'asking') return;
    const id = window.setInterval(() => {
      const s = Math.max(0, Math.ceil((deadline.current - Date.now()) / 1000));
      leftRef.current = (deadline.current - Date.now()) / 1000; setLeft(s);
      if (s <= 0) { window.clearInterval(id); answer(null); }
    }, 200);
    return () => window.clearInterval(id);
  }, [phase, answer]);

  const next = useCallback(() => {
    if (index + 1 < QUESTIONS_PER_GAME) { setIndex(index + 1); ask(); return; }
    const final = answers.reduce((t, a) => t + a.gained, 0);
    if (final > best) { setBest(final); writeBest(bestKey, final); setRecord(true); }
    setPhase('done');
  }, [index, ask, answers, best, bestKey]);

  // clavier : 1-4 pour répondre, Entrée pour continuer
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (phase === 'asking' && /^[1-4]$/.test(e.key)) answer(Number(e.key) - 1);
      else if (phase === 'feedback' && e.key === 'Enter') { e.preventDefault(); next(); }
    };
    window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey);
  }, [phase, answer, next]);

  const q = quiz[index]; const last = answers[answers.length - 1];
  const good = answers.filter(a => a.correct).length;

  return (
    <section className="page-container game-play bac">
      <div className="game-play-bar">
        <Button asChild variant="ghost" size="sm"><Link to="/jeux/$slug" params={{ slug: config.slug }}><ArrowLeft size={15} />Fiche du jeu</Link></Button>
        <h1>{config.title}</h1>
        <Button variant="outline" size="sm" onClick={() => setPhase('ready')} aria-label="Recommencer"><RotateCcw size={15} /></Button>
      </div>

      {phase === 'ready' && <div className="bac-panel bac-center">
        <h2>Prêt à relever le défi ?</h2>
        <p>{config.intro}</p>
        <p>{QUESTIONS_PER_GAME} questions de difficulté croissante, {SECONDS_PER_QUESTION} secondes pour chacune. Répondez vite et enchaînez les bonnes réponses pour marquer plus de points.</p>
        {best > 0 && <p>Meilleur score : <strong>{best}</strong></p>}
        <Button size="lg" onClick={start}><Play size={16} />Commencer</Button>
      </div>}

      {(phase === 'asking' || phase === 'feedback') && q && <div className="bac-panel">
        <div className="bac-status"><span>Question {index + 1}/{QUESTIONS_PER_GAME} · {LEVEL[q.d]}</span><span className="quiz-score">{total} pts</span><span className={left <= 5 ? 'bac-time bac-time-low' : 'bac-time'} role="timer">{phase === 'asking' ? `${left}s` : '—'}</span></div>
        <div className="quiz-bar" aria-hidden><i style={{ width: `${phase === 'asking' ? (left / SECONDS_PER_QUESTION) * 100 : 0}%` }} /></div>
        <h2 className="quiz-question">{q.q}</h2>
        <div className="quiz-choices" role="group" aria-label="Réponses">
          {q.choices.map((c, i) => {
            const reveal = phase === 'feedback';
            const state = !reveal ? '' : i === q.correct ? 'right' : i === last?.picked ? 'wrong' : 'dim';
            return <button key={i} type="button" className={`quiz-choice ${state}`} disabled={reveal} onClick={() => answer(i)}><span className="quiz-key">{i + 1}</span><span>{c}</span>{reveal && i === q.correct && <Check size={18} aria-label="Bonne réponse" />}{reveal && state === 'wrong' && <X size={18} aria-label="Mauvaise réponse" />}</button>;
          })}
        </div>
        {phase === 'feedback' && last && <div className="quiz-feedback" role="status" aria-live="polite">
          <strong className={last.correct ? 'ft-gain' : 'ft-loss'}>{last.correct ? `Bravo ! +${last.gained} pts` : last.picked === null ? 'Temps écoulé !' : 'Raté !'}</strong>
          {!last.correct && <span>Bonne réponse : {q.choices[q.correct]}</span>}
          {q.e && <small>{q.e}</small>}
          <Button size="lg" onClick={next}>{index + 1 < QUESTIONS_PER_GAME ? 'Question suivante' : 'Voir mon score'}</Button>
        </div>}
      </div>}

      {phase === 'done' && <div className="bac-panel bac-center">
        <h2>Partie terminée</h2>
        <p className="game-final">Score : <strong>{total}</strong> · {good}/{QUESTIONS_PER_GAME} bonnes réponses</p>
        {record ? <p className="game-record">Nouveau record !</p> : <p>Record : {best}</p>}
        <ScoreSaver key={runId} game={config.slug} score={total} durationS={(Date.now() - startedAt.current) / 1000} />
        {answers.some(a => !a.correct) && <details className="quiz-review"><summary>Revoir mes erreurs</summary>
          <ul>{answers.map((a, i) => a.correct ? null : <li key={i}><strong>{quiz[i]!.q}</strong><span>Bonne réponse : {quiz[i]!.choices[quiz[i]!.correct]}</span>{quiz[i]!.e && <small>{quiz[i]!.e}</small>}</li>)}</ul></details>}
        <div className="game-overlay-buttons"><Button size="lg" onClick={start}><RotateCcw size={16} />Rejouer</Button><Button asChild size="lg" variant="outline"><Link to="/jeux">Retour au catalogue</Link></Button></div>
      </div>}
    </section>
  );
}
