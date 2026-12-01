-- Règles anti-triche de « Ma cité africaine » (score maximal théorique 1 180 : 24 maisons × 10 hab. × 2 + 100 × 5 + 200).
-- Seules les cités menées à terme (12 ans) sont envoyées ; une partie ne dure pas moins de 30 s.
insert into public.game_rules (slug, max_score, min_duration_s, max_per_second, ref_score)
values ('ma-cite-africaine', 1200, 30, 40, 450)
on conflict (slug) do update set max_score = excluded.max_score, min_duration_s = excluded.min_duration_s, max_per_second = excluded.max_per_second, ref_score = excluded.ref_score;
