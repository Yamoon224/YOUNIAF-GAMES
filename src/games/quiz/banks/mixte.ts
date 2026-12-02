import type { RawQuestion } from '../engine';
import { afriqueBank } from './afrique';
import { businessBank } from './business';
import { capitalesBank } from './capitales';
import { cinemaBank } from './cinema';
import { fauneBank } from './faune';
import { geographieBank } from './geographie';
import { histoireBank } from './histoire';
import { inventeursBank } from './inventeurs';
import { musiqueBank } from './musique';
import { personnalitesBank } from './personnalites';
import { platsBank } from './plats';
import { sportBank } from './sport';

// « Le grand quiz mixte » : toutes les thématiques réunies. Aucune question n'est écrite ici : on assemble les banques existantes,
// donc toute correction faite dans une banque profite aussi au grand quiz.
const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLocaleLowerCase('fr').replace(/\s+/g, ' ').trim();

/** Toutes les banques, sans doublon d'énoncé : une même question posée dans deux jeux n'apparaît qu'une fois ici. */
export const mixteBank: RawQuestion[] = (() => {
  const seen = new Set<string>(); const out: RawQuestion[] = [];
  for (const bank of [afriqueBank, capitalesBank, geographieBank, fauneBank, platsBank, histoireBank, musiqueBank, sportBank, cinemaBank, personnalitesBank, inventeursBank, businessBank]) {
    for (const q of bank) { const k = norm(q.q); if (!seen.has(k)) { seen.add(k); out.push(q); } }
  }
  return out;
})();
