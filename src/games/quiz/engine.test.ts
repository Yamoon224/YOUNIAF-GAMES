import { describe, expect, it } from 'vitest';
import { MAX_SCORE, PROFILE, buildQuiz, points, validateBank } from './engine';
import { afriqueBank } from './banks/afrique';

describe('Moteur de quiz', () => {
  it('la banque « Tu connais l’Afrique ? » est valide', () => { expect(validateBank(afriqueBank)).toEqual([]); });
  it('construit 10 questions distinctes selon le profil de difficulté', () => {
    const quiz = buildQuiz(afriqueBank);
    expect(quiz).toHaveLength(10); expect(new Set(quiz.map(q => q.q)).size).toBe(10);
    expect(quiz.map(q => q.d)).toEqual(PROFILE);
  });
  it('l’index de la bonne réponse suit le mélange', () => {
    for (const q of buildQuiz(afriqueBank)) { const raw = afriqueBank.find(b => b.q === q.q)!; expect(q.choices[q.correct]).toBe(raw.a); expect(q.choices).toHaveLength(4); }
  });
  it('calcule les points : base, rapidité, série', () => {
    expect(points(false, 20, 5)).toBe(0); expect(points(true, 0, 0)).toBe(100); expect(points(true, 20, 0)).toBe(150); expect(points(true, 10, 2)).toBe(145); expect(points(true, 20, 9)).toBe(200);
  });
  it('le score maximal théorique est de 1850', () => { expect(MAX_SCORE).toBe(1850); });
});
