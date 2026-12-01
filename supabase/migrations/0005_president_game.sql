-- Règles anti-triche de « Président : Mon pays, mes règles » (score maximal théorique 1 500, 10 semestres).
insert into public.game_rules (slug, max_score, min_duration_s, max_per_second, ref_score)
values ('president-mon-pays-mes-regles', 1500, 20, 75, 800)
on conflict (slug) do update set max_score = excluded.max_score, min_duration_s = excluded.min_duration_s, max_per_second = excluded.max_per_second, ref_score = excluded.ref_score;
