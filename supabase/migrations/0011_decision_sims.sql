-- Règles anti-triche des simulations par décisions (score maximal théorique 1 500, 10 tours, même formule que CEO et Président).
-- Seules les parties menées à terme sont envoyées.
insert into public.game_rules (slug, max_score, min_duration_s, max_per_second, ref_score) values
  ('maire-de-mon-village', 1500, 20, 75, 800),
  ('mon-exploitation-agricole', 1500, 20, 75, 800),
  ('ma-startup-africaine', 1500, 20, 75, 800),
  ('mon-label-musical', 1500, 20, 75, 800)
on conflict (slug) do update set max_score = excluded.max_score, min_duration_s = excluded.min_duration_s, max_per_second = excluded.max_per_second, ref_score = excluded.ref_score;
