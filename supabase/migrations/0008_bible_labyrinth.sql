-- Règles anti-triche de « The Bible Labyrinth » (score maximal théorique 1 090 : 300 + 4 × 100 + 6 × 50 + 90).
-- Seules les sorties réussies sont envoyées ; il est impossible de finir en moins de 30 s.
insert into public.game_rules (slug, max_score, min_duration_s, max_per_second, ref_score)
values ('the-bible-labyrinth', 1100, 30, 40, 800)
on conflict (slug) do update set max_score = excluded.max_score, min_duration_s = excluded.min_duration_s, max_per_second = excluded.max_per_second, ref_score = excluded.ref_score;
