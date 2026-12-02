-- Règles anti-triche des récits à choix. Les plafonds viennent d'une analyse exhaustive de toutes les parties possibles
-- (Soundiata : score maximal 505 ; Tombouctou : 405), avec une petite marge. Aucune partie ne peut se finir en moins de ~25 s.
insert into public.game_rules (slug, max_score, min_duration_s, max_per_second, ref_score) values
  ('sur-les-traces-de-soundiata', 550, 25, 25, 350),
  ('le-secret-de-tombouctou', 450, 25, 20, 300)
on conflict (slug) do update set max_score = excluded.max_score, min_duration_s = excluded.min_duration_s, max_per_second = excluded.max_per_second, ref_score = excluded.ref_score;