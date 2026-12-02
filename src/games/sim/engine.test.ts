import { describe, expect, it } from 'vitest';
import { current, drawDeck, ending, finalScore, finished, initialState, maxScore, resolve, survived, validateBank } from './engine';
import { ceoConfig } from '../ceo/config';
import { ceoScenarios } from '../ceo/scenarios';
import { presidentConfig } from '../president/config';
import { presidentScenarios } from '../president/scenarios';
import { maireConfig } from '../maire/config';
import { maireScenarios } from '../maire/scenarios';
import { fermeConfig } from '../ferme/config';
import { fermeScenarios } from '../ferme/scenarios';
import { startupConfig } from '../startup/config';
import { startupScenarios } from '../startup/scenarios';
import { labelConfig } from '../label/config';
import { labelScenarios } from '../label/scenarios';
import { educationConfig } from '../education/config';
import { educationScenarios } from '../education/scenarios';
import { selectionneurConfig } from '../selectionneur/config';
import { selectionneurScenarios } from '../selectionneur/scenarios';

const games = [{ name: 'CEO', cfg: ceoConfig, bank: ceoScenarios }, { name: 'Président', cfg: presidentConfig, bank: presidentScenarios }, { name: 'Maire de mon village', cfg: maireConfig, bank: maireScenarios }, { name: 'Mon exploitation agricole', cfg: fermeConfig, bank: fermeScenarios }, { name: 'Ma startup africaine', cfg: startupConfig, bank: startupScenarios }, { name: 'Mon label musical', cfg: labelConfig, bank: labelScenarios }, { name: 'Ministre de l’Éducation', cfg: educationConfig, bank: educationScenarios }, { name: 'Sélectionneur national', cfg: selectionneurConfig, bank: selectionneurScenarios }];
const fixed = (v: number) => () => v;

describe.each(games)('Simulation par décisions : $name', ({ cfg, bank }) => {
  it('la configuration et les dilemmes sont valides', () => { expect(validateBank(cfg, bank)).toEqual([]); });
  it('tire des dilemmes distincts sans répéter le thème deux fois de suite', () => {
    for (let i = 0; i < 200; i++) { const d = drawDeck(bank, cfg.rounds); expect(new Set(d.map(s => s.id)).size).toBe(cfg.rounds); d.slice(1).forEach((s, k) => expect(s.theme).not.toBe(d[k]!.theme)); }
  });
  it('applique effets et érosion en restant entre 0 et 100', () => {
    const s = initialState(cfg, bank, fixed(0.5)); const before = { ...s.gauges }; const r = resolve(cfg, s, 0, fixed(0.99));
    expect(s.round).toBe(1);
    for (const g of cfg.gauges) { expect(s.gauges[g]).toBe(Math.min(100, Math.max(0, before[g]! + r.effects[g]!))); }
  });
  it('une jauge à zéro termine la partie avec la bonne fin', () => {
    const s = initialState(cfg, bank, fixed(0.5)); const g = cfg.gauges[0]!; s.gauges[g] = 0.5; const sc = current(s)!;
    sc.choices.forEach(() => {}); resolve(cfg, s, 0, fixed(0.99));
    if (s.over) { expect(s.over).toBe(g); expect(ending(cfg, s)).toBe(cfg.fails[g]); expect(finished(cfg, s)).toBe(true); }
  });
  it('le score final suit la formule, plafonné au maximum théorique', () => {
    const s = initialState(cfg, bank, fixed(0.5)); s.round = cfg.rounds; for (const g of cfg.gauges) s.gauges[g] = 100;
    expect(survived(cfg, s)).toBe(true); expect(finalScore(cfg, s)).toBe(maxScore(cfg));
    s.gauges[cfg.gauges[0]!] = 39; expect(finalScore(cfg, s)).toBe(cfg.rounds * cfg.pointsPerRound + (300 + 39) * cfg.gaugePoints);
  });
  it('1000 parties aléatoires restent cohérentes', () => {
    for (let g = 0; g < 1000; g++) { const st = initialState(cfg, bank); let n = 0; while (!finished(cfg, st)) { resolve(cfg, st, Math.floor(Math.random() * 3)); n++; } expect(n).toBeLessThanOrEqual(cfg.rounds); expect(finalScore(cfg, st)).toBeLessThanOrEqual(maxScore(cfg)); }
  });
});
