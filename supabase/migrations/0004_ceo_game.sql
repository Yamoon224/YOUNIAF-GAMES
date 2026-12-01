-- Règles anti-triche de « CEO : Boss ou Catastrophe ? » (score maximal théorique 1 500, 10 trimestres).
-- Seules les parties menées à terme sont envoyées. Une partie ne peut pas raisonnablement durer moins de 20 s.
insert into public.game_rules (slug, max_score, min_duration_s, max_per_second, ref_score)
values ('ceo-boss-ou-catastrophe', 1500, 20, 75, 800)
on conflict (slug) do update set max_score = excluded.max_score, min_duration_s = excluded.min_duration_s, max_per_second = excluded.max_per_second, ref_score = excluded.ref_score;
