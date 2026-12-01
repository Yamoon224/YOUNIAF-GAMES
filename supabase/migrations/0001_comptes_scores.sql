-- YOUNIAF GAMES — phase 4 : comptes, profils, scores, favoris, classements.
-- À exécuter dans l'éditeur SQL de Supabase (ou via `supabase db push`).

-- ---------- Profils ----------
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  pseudo text not null unique check (pseudo ~ '^[A-Za-z0-9_-]{3,20}$'),
  avatar text not null default 'lion' check (avatar in ('lion','elephant','girafe','zebre','guepard','aigle','crocodile','hippopotame')),
  created_at timestamptz not null default now()
);

-- Création automatique du profil à l'inscription (pseudo fourni dans les métadonnées).
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
declare wanted text := coalesce(new.raw_user_meta_data ->> 'pseudo', '');
begin
  if wanted !~ '^[A-Za-z0-9_-]{3,20}$' then wanted := 'joueur' || substr(replace(new.id::text, '-', ''), 1, 8); end if;
  begin
    insert into public.profiles (id, pseudo) values (new.id, wanted);
  exception when unique_violation then
    insert into public.profiles (id, pseudo) values (new.id, 'joueur' || substr(replace(new.id::text, '-', ''), 1, 8));
  end;
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

-- Permet au formulaire d'inscription de vérifier un pseudo sans exposer d'autres données.
create or replace function public.pseudo_available(p_pseudo text) returns boolean
language sql stable security definer set search_path = public as $$
  select not exists (select 1 from public.profiles where lower(pseudo) = lower(p_pseudo));
$$;

-- ---------- Règles de plausibilité par jeu ----------
-- ref_score : score « solide » servant au classement général. Modifiable depuis l'espace admin (phase 5).
create table public.game_rules (
  slug text primary key,
  max_score integer not null,
  min_duration_s integer not null,
  max_per_second numeric not null,
  ref_score integer not null
);
insert into public.game_rules (slug, max_score, min_duration_s, max_per_second, ref_score) values
  ('abidjan-run', 200000, 5, 350, 1500),
  ('baccalaureat-des-langues', 330, 15, 12, 150),
  ('africa-food-tycoon', 1300000, 90, 20000, 450000);

-- ---------- Scores ----------
create table public.scores (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles (id) on delete cascade,
  game_slug text not null references public.game_rules (slug),
  score integer not null check (score >= 0),
  duration_s integer not null check (duration_s > 0),
  created_at timestamptz not null default now()
);
create index scores_game_score_idx on public.scores (game_slug, score desc);
create index scores_user_idx on public.scores (user_id, created_at desc);

-- ---------- Favoris ----------
create table public.favorites (
  user_id uuid not null references public.profiles (id) on delete cascade,
  game_slug text not null,
  created_at timestamptz not null default now(),
  primary key (user_id, game_slug)
);

-- ---------- Sécurité (RLS) ----------
alter table public.profiles enable row level security;
alter table public.game_rules enable row level security;
alter table public.scores enable row level security;
alter table public.favorites enable row level security;

create policy "profils lisibles par tous" on public.profiles for select using (true);
create policy "chacun modifie son profil" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);
create policy "règles lisibles par tous" on public.game_rules for select using (true);
create policy "scores lisibles par tous" on public.scores for select using (true);
-- Aucune policy d'insertion sur scores : l'écriture passe uniquement par submit_score().
create policy "favoris lisibles par leur propriétaire" on public.favorites for select using (auth.uid() = user_id);
create policy "favoris ajoutés par leur propriétaire" on public.favorites for insert with check (auth.uid() = user_id);
create policy "favoris supprimés par leur propriétaire" on public.favorites for delete using (auth.uid() = user_id);

-- ---------- Enregistrement d'un score (contrôles anti-triche) ----------
create or replace function public.submit_score(p_game text, p_score integer, p_duration_s integer)
returns json language plpgsql security definer set search_path = public as $$
declare
  uid uuid := auth.uid();
  r public.game_rules;
  last_at timestamptz;
  best integer;
begin
  if uid is null then raise exception 'Connexion requise.' using errcode = '28000'; end if;
  select * into r from public.game_rules where slug = p_game;
  if not found then raise exception 'Jeu inconnu.'; end if;
  if p_score < 0 or p_duration_s <= 0 then raise exception 'Score invalide.'; end if;
  if p_duration_s < r.min_duration_s then raise exception 'Partie trop courte pour être enregistrée.'; end if;
  if p_score > r.max_score or p_score > ceil(r.max_per_second * p_duration_s) + 100 then
    raise exception 'Score invraisemblable.';
  end if;
  -- La durée annoncée ne peut pas dépasser le temps réellement écoulé depuis le dernier score enregistré.
  select max(created_at) into last_at from public.scores where user_id = uid;
  if last_at is not null and extract(epoch from (now() - last_at)) < p_duration_s * 0.9 then
    raise exception 'Parties trop rapprochées.';
  end if;
  select max(score) into best from public.scores where user_id = uid and game_slug = p_game;
  insert into public.scores (user_id, game_slug, score, duration_s) values (uid, p_game, p_score, p_duration_s);
  return json_build_object('saved', true, 'personal_best', best is null or p_score > best);
end $$;
revoke all on function public.submit_score(text, integer, integer) from public, anon;
grant execute on function public.submit_score(text, integer, integer) to authenticated;
grant execute on function public.pseudo_available(text) to anon, authenticated;

-- ---------- Classements ----------
-- Meilleur score de chaque joueur pour chaque jeu.
create view public.leaderboard_best with (security_invoker = true) as
  select distinct on (s.game_slug, s.user_id) s.game_slug, s.user_id, p.pseudo, p.avatar, s.score, s.created_at
  from public.scores s join public.profiles p on p.id = s.user_id
  order by s.game_slug, s.user_id, s.score desc, s.created_at asc;

-- Classement général : somme, sur tous les jeux, de 100 points pour un score égal au score de référence (plafonné à 200).
create view public.leaderboard_general with (security_invoker = true) as
  select b.user_id, b.pseudo, b.avatar,
         round(sum(least(b.score::numeric / g.ref_score, 2) * 100))::integer as points,
         count(*)::integer as games_played
  from public.leaderboard_best b join public.game_rules g on g.slug = b.game_slug
  group by b.user_id, b.pseudo, b.avatar;

grant select on public.leaderboard_best, public.leaderboard_general to anon, authenticated;
