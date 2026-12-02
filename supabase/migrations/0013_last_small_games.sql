-- Règles anti-triche : Mots mêlés, Attrape-mangues, Ministre de l'Éducation, Sélectionneur national.
-- Simulations par décisions : score maximal théorique 1 500 (même formule que les autres). Mots mêlés : 8 × 100 + 180 s × 2 = 1 160.
-- Attrape-mangues : plafond large (un joueur parfait simulé fait ~2 300).
insert into public.game_rules (slug, max_score, min_duration_s, max_per_second, ref_score) values
  ('mots-meles-dafrique', 1200, 20, 60, 700),
  ('attrape-mangues', 4000, 20, 70, 1200),
  ('ministre-de-leducation', 1500, 20, 75, 800),
  ('selectionneur-national', 1500, 20, 75, 700)
on conflict (slug) do update set max_score = excluded.max_score, min_duration_s = excluded.min_duration_s, max_per_second = excluded.max_per_second, ref_score = excluded.ref_score;