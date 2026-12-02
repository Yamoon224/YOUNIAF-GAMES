-- Règles anti-triche des quiz : grand quiz mixte, personnalités, inventeurs (même moteur : 10 questions, score maximal théorique 1 850).
insert into public.game_rules (slug, max_score, min_duration_s, max_per_second, ref_score) values
  ('grand-quiz-mixte', 2000, 15, 150, 1000),
  ('qui-est-ce-personnalites', 2000, 15, 150, 1000),
  ('inventeurs-africains', 2000, 15, 150, 1000)
on conflict (slug) do update set max_score = excluded.max_score, min_duration_s = excluded.min_duration_s, max_per_second = excluded.max_per_second, ref_score = excluded.ref_score;