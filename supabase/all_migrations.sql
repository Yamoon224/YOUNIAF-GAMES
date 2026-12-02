
-- ======== 0001_comptes_scores.sql ========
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

-- ======== 0002_admin.sql ========
-- YOUNIAF GAMES — phase 5 : espace administrateur.
-- À exécuter APRÈS 0001_comptes_scores.sql.
-- Toute la sécurité est ici (côté base) : l'interface /admin n'est qu'une commodité.

-- ---------- Administrateurs ----------
-- Table illisible depuis le navigateur (RLS sans policy). On y ajoute la fondatrice en SQL, voir docs/ADMIN.md.
create table public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.admins enable row level security;

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;
grant execute on function public.is_admin() to anon, authenticated;

-- ---------- Bannissement ----------
alter table public.profiles add column is_banned boolean not null default false;
-- Un joueur ne peut modifier que son pseudo et son avatar (surtout pas is_banned).
revoke update on public.profiles from authenticated, anon;
grant update (pseudo, avatar) on public.profiles to authenticated;

-- ---------- Réglages des jeux (surcharge du catalogue du site) ----------
-- Une ligne par jeu modifié par l'administrateur. Le catalogue de base reste dans le code (40 emplacements).
create table public.game_overrides (
  slug text primary key check (slug ~ '^[a-z0-9-]{3,60}$'),
  name text check (name is null or char_length(name) between 2 and 80),
  description text check (description is null or char_length(description) <= 600),
  category text check (category in ('simulation', 'challenge', 'adventure', 'world')),
  status text check (status in ('En développement', 'Bientôt disponible', 'Disponible')),
  difficulty text check (difficulty is null or char_length(difficulty) <= 40),
  duration text check (duration is null or char_length(duration) <= 40),
  players text check (players is null or char_length(players) <= 40),
  rules text check (rules is null or char_length(rules) <= 3000),
  cover_url text check (cover_url is null or cover_url ~ '^https://'),
  is_active boolean not null default true,
  updated_at timestamptz not null default now()
);
alter table public.game_overrides enable row level security;
create policy "réglages lisibles par tous" on public.game_overrides for select using (true);
create policy "admin ajoute" on public.game_overrides for insert with check (public.is_admin());
create policy "admin modifie" on public.game_overrides for update using (public.is_admin()) with check (public.is_admin());
create policy "admin supprime" on public.game_overrides for delete using (public.is_admin());

-- Un jeu ne peut être « Disponible » que s'il est réellement jouable, c.-à-d. déclaré dans game_rules par le développeur.
create or replace function public.check_game_override() returns trigger
language plpgsql set search_path = public as $$
begin
  new.updated_at := now();
  if new.status = 'Disponible' and not exists (select 1 from public.game_rules where slug = new.slug) then
    raise exception 'Ce jeu ne peut pas être marqué Disponible : il n''est pas encore jouable.' using errcode = '23514';
  end if;
  return new;
end $$;
create trigger game_override_guard before insert or update on public.game_overrides for each row execute function public.check_game_override();

-- ---------- Contenu du site (bandeau d'annonce) ----------
create table public.site_content (
  key text primary key check (key in ('announcement')),
  value text not null check (char_length(value) <= 280),
  updated_at timestamptz not null default now()
);
alter table public.site_content enable row level security;
create policy "contenu lisible par tous" on public.site_content for select using (true);
create policy "admin ajoute le contenu" on public.site_content for insert with check (public.is_admin());
create policy "admin modifie le contenu" on public.site_content for update using (public.is_admin()) with check (public.is_admin());
create policy "admin supprime le contenu" on public.site_content for delete using (public.is_admin());

-- ---------- Modération des scores ----------
create policy "admin supprime les scores" on public.scores for delete using (public.is_admin());

-- submit_score : refuse les comptes bannis et les jeux désactivés.
create or replace function public.submit_score(p_game text, p_score integer, p_duration_s integer)
returns json language plpgsql security definer set search_path = public as $$
declare
  uid uuid := auth.uid();
  r public.game_rules;
  last_at timestamptz;
  best integer;
begin
  if uid is null then raise exception 'Connexion requise.' using errcode = '28000'; end if;
  if exists (select 1 from public.profiles where id = uid and is_banned) then raise exception 'Compte suspendu.'; end if;
  select * into r from public.game_rules where slug = p_game;
  if not found then raise exception 'Jeu inconnu.'; end if;
  if exists (select 1 from public.game_overrides where slug = p_game and not is_active) then raise exception 'Jeu désactivé.'; end if;
  if p_score < 0 or p_duration_s <= 0 then raise exception 'Score invalide.'; end if;
  if p_duration_s < r.min_duration_s then raise exception 'Partie trop courte pour être enregistrée.'; end if;
  if p_score > r.max_score or p_score > ceil(r.max_per_second * p_duration_s) + 100 then
    raise exception 'Score invraisemblable.';
  end if;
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

-- Les joueurs bannis disparaissent des classements.
create or replace view public.leaderboard_best with (security_invoker = true) as
  select distinct on (s.game_slug, s.user_id) s.game_slug, s.user_id, p.pseudo, p.avatar, s.score, s.created_at
  from public.scores s join public.profiles p on p.id = s.user_id
  where not p.is_banned
  order by s.game_slug, s.user_id, s.score desc, s.created_at asc;

-- ---------- Fonctions réservées à l'administrateur ----------
create or replace function public.admin_stats() returns json
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'Accès refusé.' using errcode = '42501'; end if;
  return json_build_object(
    'users_total', (select count(*) from public.profiles),
    'users_7d', (select count(*) from public.profiles where created_at > now() - interval '7 days'),
    'plays_total', (select count(*) from public.scores),
    'plays_7d', (select count(*) from public.scores where created_at > now() - interval '7 days'),
    'active_players_7d', (select count(distinct user_id) from public.scores where created_at > now() - interval '7 days'),
    'avg_duration_s', (select round(avg(duration_s)) from public.scores),
    -- part des joueurs ayant joué sur au moins 2 jours différents
    'return_rate', (select case when count(*) = 0 then null else round(100.0 * count(*) filter (where days >= 2) / count(*)) end
                    from (select user_id, count(distinct created_at::date) as days from public.scores group by user_id) t),
    'by_game', (select coalesce(json_agg(row_to_json(g) order by g.plays desc), '[]'::json) from (
                  select game_slug, count(*) as plays, count(distinct user_id) as players, round(avg(duration_s)) as avg_duration_s, max(score) as best_score
                  from public.scores group by game_slug) g),
    'daily', (select coalesce(json_agg(row_to_json(d) order by d.day), '[]'::json) from (
                select gs::date as day, count(s.id) as plays
                from generate_series(current_date - 13, current_date, interval '1 day') gs
                left join public.scores s on s.created_at::date = gs::date group by gs) d)
  );
end $$;

create or replace function public.admin_users(p_search text default '', p_limit integer default 50, p_offset integer default 0)
returns table (id uuid, pseudo text, avatar text, email text, created_at timestamptz, is_banned boolean, plays bigint, last_play timestamptz)
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'Accès refusé.' using errcode = '42501'; end if;
  return query
    select p.id, p.pseudo, p.avatar, u.email::text, p.created_at, p.is_banned,
           (select count(*) from public.scores s where s.user_id = p.id),
           (select max(s.created_at) from public.scores s where s.user_id = p.id)
    from public.profiles p join auth.users u on u.id = p.id
    where p_search = '' or p.pseudo ilike '%' || p_search || '%' or u.email ilike '%' || p_search || '%'
    order by p.created_at desc
    limit least(greatest(p_limit, 1), 200) offset greatest(p_offset, 0);
end $$;

create or replace function public.admin_set_ban(p_user uuid, p_banned boolean) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'Accès refusé.' using errcode = '42501'; end if;
  if exists (select 1 from public.admins where user_id = p_user) then raise exception 'Un administrateur ne peut pas être suspendu.'; end if;
  update public.profiles set is_banned = p_banned where id = p_user;
end $$;

create or replace function public.admin_recent_scores(p_game text default null, p_limit integer default 50)
returns table (id bigint, user_id uuid, pseudo text, game_slug text, score integer, duration_s integer, created_at timestamptz)
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'Accès refusé.' using errcode = '42501'; end if;
  return query
    select s.id, s.user_id, p.pseudo, s.game_slug, s.score, s.duration_s, s.created_at
    from public.scores s join public.profiles p on p.id = s.user_id
    where p_game is null or s.game_slug = p_game
    order by s.created_at desc limit least(greatest(p_limit, 1), 200);
end $$;

revoke all on function public.admin_stats(), public.admin_users(text, integer, integer), public.admin_set_ban(uuid, boolean), public.admin_recent_scores(text, integer) from public, anon;
grant execute on function public.admin_stats(), public.admin_users(text, integer, integer), public.admin_set_ban(uuid, boolean), public.admin_recent_scores(text, integer) to authenticated;

-- ---------- Couvertures des jeux (Storage) ----------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('covers', 'covers', true, 2097152, array['image/webp', 'image/png', 'image/jpeg'])
on conflict (id) do update set public = true, file_size_limit = 2097152, allowed_mime_types = array['image/webp', 'image/png', 'image/jpeg'];
create policy "couvertures lisibles par tous" on storage.objects for select using (bucket_id = 'covers');
create policy "admin ajoute une couverture" on storage.objects for insert with check (bucket_id = 'covers' and public.is_admin());
create policy "admin remplace une couverture" on storage.objects for update using (bucket_id = 'covers' and public.is_admin());
create policy "admin supprime une couverture" on storage.objects for delete using (bucket_id = 'covers' and public.is_admin());

-- ======== 0003_quiz_games.sql ========
-- Règles anti-triche des jeux de quiz (10 questions, score maximal théorique 1 850).
-- À exécuter après 0001. Sans ces lignes, les scores de ces jeux sont refusés.
-- Pour un nouveau quiz construit sur le même moteur, ajoutez simplement une ligne ici.
insert into public.game_rules (slug, max_score, min_duration_s, max_per_second, ref_score) values
  ('tu-connais-lafrique', 2000, 15, 150, 1000),
  ('business-battle', 2000, 15, 150, 1000)
on conflict (slug) do update set max_score = excluded.max_score, min_duration_s = excluded.min_duration_s, max_per_second = excluded.max_per_second, ref_score = excluded.ref_score;

-- ======== 0004_ceo_game.sql ========
-- Règles anti-triche de « CEO : Boss ou Catastrophe ? » (score maximal théorique 1 500, 10 trimestres).
-- Seules les parties menées à terme sont envoyées. Une partie ne peut pas raisonnablement durer moins de 20 s.
insert into public.game_rules (slug, max_score, min_duration_s, max_per_second, ref_score)
values ('ceo-boss-ou-catastrophe', 1500, 20, 75, 800)
on conflict (slug) do update set max_score = excluded.max_score, min_duration_s = excluded.min_duration_s, max_per_second = excluded.max_per_second, ref_score = excluded.ref_score;

-- ======== 0005_president_game.sql ========
-- Règles anti-triche de « Président : Mon pays, mes règles » (score maximal théorique 1 500, 10 semestres).
insert into public.game_rules (slug, max_score, min_duration_s, max_per_second, ref_score)
values ('president-mon-pays-mes-regles', 1500, 20, 75, 800)
on conflict (slug) do update set max_score = excluded.max_score, min_duration_s = excluded.min_duration_s, max_per_second = excluded.max_per_second, ref_score = excluded.ref_score;

-- ======== 0006_city_game.sql ========
-- Règles anti-triche de « Ma cité africaine » (score maximal théorique 1 180 : 24 maisons × 10 hab. × 2 + 100 × 5 + 200).
-- Seules les cités menées à terme (12 ans) sont envoyées ; une partie ne dure pas moins de 30 s.
insert into public.game_rules (slug, max_score, min_duration_s, max_per_second, ref_score)
values ('ma-cite-africaine', 1200, 30, 40, 450)
on conflict (slug) do update set max_score = excluded.max_score, min_duration_s = excluded.min_duration_s, max_per_second = excluded.max_per_second, ref_score = excluded.ref_score;

-- ======== 0007_quiz_world.sql ========
-- Règles anti-triche des quiz du World (même moteur : 10 questions, score maximal théorique 1 850).
insert into public.game_rules (slug, max_score, min_duration_s, max_per_second, ref_score) values
  ('capitales-dafrique', 2000, 15, 150, 1000),
  ('fleuves-lacs-et-montagnes', 2000, 15, 150, 1000),
  ('faune-et-flore', 2000, 15, 150, 1000),
  ('les-plats-du-continent', 2000, 15, 150, 1000)
on conflict (slug) do update set max_score = excluded.max_score, min_duration_s = excluded.min_duration_s, max_per_second = excluded.max_per_second, ref_score = excluded.ref_score;

-- ======== 0008_bible_labyrinth.sql ========
-- Règles anti-triche de « The Bible Labyrinth » (score maximal théorique 1 090 : 300 + 4 × 100 + 6 × 50 + 90).
-- Seules les sorties réussies sont envoyées ; il est impossible de finir en moins de 30 s.
insert into public.game_rules (slug, max_score, min_duration_s, max_per_second, ref_score)
values ('the-bible-labyrinth', 1100, 30, 40, 800)
on conflict (slug) do update set max_score = excluded.max_score, min_duration_s = excluded.min_duration_s, max_per_second = excluded.max_per_second, ref_score = excluded.ref_score;

-- ======== 0009_villa_game.sql ========
-- Règles anti-triche de « La Villa des secrets » (score maximal théorique 840 : 1 000 − 4 indices × 40 au minimum avant d'accuser).
-- Seules les enquêtes résolues sont envoyées ; il est impossible de résoudre une affaire en moins de 30 s.
insert into public.game_rules (slug, max_score, min_duration_s, max_per_second, ref_score)
values ('la-villa-des-secrets', 850, 30, 28, 600)
on conflict (slug) do update set max_score = excluded.max_score, min_duration_s = excluded.min_duration_s, max_per_second = excluded.max_per_second, ref_score = excluded.ref_score;

-- ======== 0010_quiz_world_2.sql ========
-- Règles anti-triche des quiz du World (suite) : histoire, musiques et danses, sport, cinéma et littérature.
insert into public.game_rules (slug, max_score, min_duration_s, max_per_second, ref_score) values
  ('histoire-de-lafrique', 2000, 15, 150, 1000),
  ('musiques-et-danses', 2000, 15, 150, 1000),
  ('sport-africain', 2000, 15, 150, 1000),
  ('cinema-et-litterature', 2000, 15, 150, 1000)
on conflict (slug) do update set max_score = excluded.max_score, min_duration_s = excluded.min_duration_s, max_per_second = excluded.max_per_second, ref_score = excluded.ref_score;

-- ======== 0011_decision_sims.sql ========
-- Règles anti-triche des simulations par décisions (score maximal théorique 1 500, 10 tours, même formule que CEO et Président).
-- Seules les parties menées à terme sont envoyées.
insert into public.game_rules (slug, max_score, min_duration_s, max_per_second, ref_score) values
  ('maire-de-mon-village', 1500, 20, 75, 800),
  ('mon-exploitation-agricole', 1500, 20, 75, 800),
  ('ma-startup-africaine', 1500, 20, 75, 800),
  ('mon-label-musical', 1500, 20, 75, 800)
on conflict (slug) do update set max_score = excluded.max_score, min_duration_s = excluded.min_duration_s, max_per_second = excluded.max_per_second, ref_score = excluded.ref_score;

-- ======== 0012_small_games.sql ========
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

-- ======== 0013_last_small_games.sql ========
-- Règles anti-triche : Mots mêlés, Attrape-mangues, Ministre de l'Éducation, Sélectionneur national.
-- Simulations par décisions : score maximal théorique 1 500 (même formule que les autres). Mots mêlés : 8 × 100 + 180 s × 2 = 1 160.
-- Attrape-mangues : plafond large (un joueur parfait simulé fait ~2 300).
insert into public.game_rules (slug, max_score, min_duration_s, max_per_second, ref_score) values
  ('mots-meles-dafrique', 1200, 20, 60, 700),
  ('attrape-mangues', 4000, 20, 70, 1200),
  ('ministre-de-leducation', 1500, 20, 75, 800),
  ('selectionneur-national', 1500, 20, 75, 700)
on conflict (slug) do update set max_score = excluded.max_score, min_duration_s = excluded.min_duration_s, max_per_second = excluded.max_per_second, ref_score = excluded.ref_score;

-- ======== 0014_quiz_last.sql ========
-- Règles anti-triche des quiz : grand quiz mixte, personnalités, inventeurs (même moteur : 10 questions, score maximal théorique 1 850).
insert into public.game_rules (slug, max_score, min_duration_s, max_per_second, ref_score) values
  ('grand-quiz-mixte', 2000, 15, 150, 1000),
  ('qui-est-ce-personnalites', 2000, 15, 150, 1000),
  ('inventeurs-africains', 2000, 15, 150, 1000)
on conflict (slug) do update set max_score = excluded.max_score, min_duration_s = excluded.min_duration_s, max_per_second = excluded.max_per_second, ref_score = excluded.ref_score;

-- ======== 0015_stories.sql ========
-- Règles anti-triche des récits à choix. Les plafonds viennent d'une analyse exhaustive de toutes les parties possibles
-- (Soundiata : score maximal 505 ; Tombouctou : 405), avec une petite marge. Aucune partie ne peut se finir en moins de ~25 s.
insert into public.game_rules (slug, max_score, min_duration_s, max_per_second, ref_score) values
  ('sur-les-traces-de-soundiata', 550, 25, 25, 350),
  ('le-secret-de-tombouctou', 450, 25, 20, 300)
on conflict (slug) do update set max_score = excluded.max_score, min_duration_s = excluded.min_duration_s, max_per_second = excluded.max_per_second, ref_score = excluded.ref_score;

-- ======== 0016_quiz_culture.sql ========
-- Règles anti-triche des quiz : drapeaux, salutations, proverbes (même moteur : 10 questions, score maximal théorique 1 850).
insert into public.game_rules (slug, max_score, min_duration_s, max_per_second, ref_score) values
  ('drapeaux-dafrique', 2000, 15, 150, 1000),
  ('dis-bonjour', 2000, 15, 150, 1000),
  ('proverbes-et-expressions', 2000, 15, 150, 1000)
on conflict (slug) do update set max_score = excluded.max_score, min_duration_s = excluded.min_duration_s, max_per_second = excluded.max_per_second, ref_score = excluded.ref_score;
