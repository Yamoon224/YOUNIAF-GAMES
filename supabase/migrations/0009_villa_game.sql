-- Règles anti-triche de « La Villa des secrets » (score maximal théorique 840 : 1 000 − 4 indices × 40 au minimum avant d'accuser).
-- Seules les enquêtes résolues sont envoyées ; il est impossible de résoudre une affaire en moins de 30 s.
insert into public.game_rules (slug, max_score, min_duration_s, max_per_second, ref_score)
values ('la-villa-des-secrets', 850, 30, 28, 600)
on conflict (slug) do update set max_score = excluded.max_score, min_duration_s = excluded.min_duration_s, max_per_second = excluded.max_per_second, ref_score = excluded.ref_score;
