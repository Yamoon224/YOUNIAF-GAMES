-- Règles anti-triche des quiz du World (même moteur : 10 questions, score maximal théorique 1 850).
insert into public.game_rules (slug, max_score, min_duration_s, max_per_second, ref_score) values
  ('capitales-dafrique', 2000, 15, 150, 1000),
  ('fleuves-lacs-et-montagnes', 2000, 15, 150, 1000),
  ('faune-et-flore', 2000, 15, 150, 1000),
  ('les-plats-du-continent', 2000, 15, 150, 1000)
on conflict (slug) do update set max_score = excluded.max_score, min_duration_s = excluded.min_duration_s, max_per_second = excluded.max_per_second, ref_score = excluded.ref_score;
