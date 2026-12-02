-- Règles anti-triche des petits jeux : courses en voies, Pendu, Anagrammes, Calcul mental, Mémoire.
-- Plafonds fixés à partir des scores d'un joueur parfait simulé, avec une large marge.
insert into public.game_rules (slug, max_score, min_duration_s, max_per_second, ref_score) values
  ('moto-taxi-rush', 3000, 20, 55, 1000),
  ('gbaka-express', 4400, 20, 55, 1200),
  ('pendu-africain', 1400, 15, 100, 800),
  ('anagrammes-dafrique', 6000, 20, 70, 1500),
  ('calcul-mental-eclair', 7000, 30, 120, 1500),
  ('memoire-des-cultures', 1000, 15, 70, 700)
on conflict (slug) do update set max_score = excluded.max_score, min_duration_s = excluded.min_duration_s, max_per_second = excluded.max_per_second, ref_score = excluded.ref_score;
