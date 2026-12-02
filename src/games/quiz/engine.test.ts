import { describe, expect, it } from 'vitest';
import { MAX_SCORE, PROFILE, buildQuiz, points, validateBank } from './engine';
import { afriqueBank } from './banks/afrique';
import { businessBank } from './banks/business';
import { capitalesBank } from './banks/capitales';
import { fauneBank } from './banks/faune';
import { geographieBank } from './banks/geographie';
import { platsBank } from './banks/plats';
import { mixteBank } from './banks/mixte';
import { personnalitesBank } from './banks/personnalites';
import { inventeursBank } from './banks/inventeurs';
import { histoireBank } from './banks/histoire';
import { musiqueBank } from './banks/musique';
import { sportBank } from './banks/sport';
import { cinemaBank } from './banks/cinema';
import { drapeauxBank } from './banks/drapeaux';
import { bonjourBank } from './banks/bonjour';
import { proverbesBank } from './banks/proverbes';

const banks = { 'Tu connais l’Afrique': afriqueBank, 'Business Battle': businessBank, 'Capitales': capitalesBank, 'Faune et flore': fauneBank, 'Géographie': geographieBank, 'Plats': platsBank, 'Le grand quiz mixte': mixteBank, 'Qui est-ce ? Personnalités africaines': personnalitesBank, 'Inventeurs et innovateurs africains': inventeursBank, 'Histoire de l’Afrique': histoireBank, 'Musiques et danses d’Afrique': musiqueBank, 'Sport africain': sportBank, 'Cinéma et littérature d’Afrique': cinemaBank, 'Drapeaux d’Afrique': drapeauxBank, 'Dis bonjour !': bonjourBank, 'Proverbes et expressions': proverbesBank };

describe('Moteur de quiz', () => {
  it('toutes les banques de questions sont valides', () => { for (const [name, bank] of Object.entries(banks)) expect({ name, problems: validateBank(bank) }).toEqual({ name, problems: [] }); });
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
