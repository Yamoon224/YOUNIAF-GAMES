-- Règles anti-triche des jeux de quiz (10 questions, score maximal théorique 1 850).
-- À exécuter après 0001. Sans ces lignes, les scores de ces jeux sont refusés.
-- Pour un nouveau quiz construit sur le même moteur, ajoutez simplement une ligne ici.
insert into public.game_rules (slug, max_score, min_duration_s, max_per_second, ref_score) values
  ('tu-connais-lafrique', 2000, 15, 150, 1000),
  ('business-battle', 2000, 15, 150, 1000)
on conflict (slug) do update set max_score = excluded.max_score, min_duration_s = excluded.min_duration_s, max_per_second = excluded.max_per_second, ref_score = excluded.ref_score;
