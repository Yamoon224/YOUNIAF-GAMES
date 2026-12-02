-- Règles anti-triche des quiz du World (suite) : histoire, musiques et danses, sport, cinéma et littérature.
insert into public.game_rules (slug, max_score, min_duration_s, max_per_second, ref_score) values
  ('histoire-de-lafrique', 2000, 15, 150, 1000),
  ('musiques-et-danses', 2000, 15, 150, 1000),
  ('sport-africain', 2000, 15, 150, 1000),
  ('cinema-et-litterature', 2000, 15, 150, 1000)
on conflict (slug) do update set max_score = excluded.max_score, min_duration_s = excluded.min_duration_s, max_per_second = excluded.max_per_second, ref_score = excluded.ref_score;
