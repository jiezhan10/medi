-- Fieldnote: complete Supabase setup for a NEW project.
-- Run once: Supabase dashboard -> SQL Editor -> New query -> paste all of this -> Run.
-- Safe to run again (every statement is idempotent).
--
-- Every table is keyed by user and protected by row level security, so the publishable key that ships in the
-- browser can only ever read and write the signed-in person's own rows.

-- ---------------------------------------------------------------------------------------------------------------
-- Profile: display name and language, one row per user.
-- ---------------------------------------------------------------------------------------------------------------
create table if not exists public.nasma_profiles (
  user_id      uuid primary key references auth.users (id) on delete cascade,
  display_name text not null default '',
  lang         text not null default 'zh',
  updated_at   timestamptz not null default now()
);

-- ---------------------------------------------------------------------------------------------------------------
-- Finished sessions (breathe / meditate / sleep). client_id is the id the app made on the device.
-- ---------------------------------------------------------------------------------------------------------------
create table if not exists public.nasma_sessions (
  user_id   uuid not null references auth.users (id) on delete cascade,
  client_id text not null,
  kind      text not null check (kind in ('breathe', 'meditate', 'sleep')),
  title     text not null default '',
  seconds   integer not null check (seconds >= 1),
  ended_at  timestamptz not null,
  primary key (user_id, client_id)
);
create index if not exists nasma_sessions_user_time on public.nasma_sessions (user_id, ended_at desc);
create index if not exists nasma_sessions_time on public.nasma_sessions (ended_at desc);

-- ---------------------------------------------------------------------------------------------------------------
-- Mood picked after a session (1 to 5).
-- ---------------------------------------------------------------------------------------------------------------
create table if not exists public.nasma_moods (
  user_id   uuid not null references auth.users (id) on delete cascade,
  client_id text not null,
  mood      smallint not null check (mood between 1 and 5),
  at        timestamptz not null,
  primary key (user_id, client_id)
);
create index if not exists nasma_moods_user_time on public.nasma_moods (user_id, at desc);

-- ---------------------------------------------------------------------------------------------------------------
-- The flower field: one row per planted flower.
-- ---------------------------------------------------------------------------------------------------------------
create table if not exists public.nasma_plantings (
  user_id    uuid not null references auth.users (id) on delete cascade,
  client_id  text not null,
  flower     text not null,
  x          double precision not null,
  y          double precision not null,
  kind       text not null,
  title      text not null default '',
  seconds    integer not null default 1,
  planted_at timestamptz not null,
  primary key (user_id, client_id)
);
create index if not exists nasma_plantings_user_time on public.nasma_plantings (user_id, planted_at desc);

-- ---------------------------------------------------------------------------------------------------------------
-- Settings and remembered choices: one JSON document per user.
-- ---------------------------------------------------------------------------------------------------------------
create table if not exists public.nasma_settings (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  data       jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------------------------------------------
-- Challenges. The wording lives in the app (lib/challenges.ts); this table only holds the rules.
-- ---------------------------------------------------------------------------------------------------------------
create table if not exists public.nasma_challenges (
  slug        text primary key,
  days        integer not null,
  kind        text not null check (kind in ('any', 'breathe', 'meditate', 'sleep')),
  min_minutes integer not null
);

insert into public.nasma_challenges (slug, days, kind, min_minutes) values
  ('first-week', 7,  'any',      3),
  ('calm-10',    10, 'breathe',  3),
  ('sleep-14',   14, 'sleep',    5),
  ('habit-21',   21, 'any',      5),
  ('mind-30',    30, 'meditate', 5)
on conflict (slug) do update set days = excluded.days, kind = excluded.kind, min_minutes = excluded.min_minutes;

create table if not exists public.nasma_challenge_members (
  user_id        uuid not null references auth.users (id) on delete cascade,
  challenge_slug text not null references public.nasma_challenges (slug) on delete cascade,
  joined_at      timestamptz not null default now(),
  primary key (user_id, challenge_slug)
);

-- ---------------------------------------------------------------------------------------------------------------
-- Row level security: a signed-in person sees and changes only their own rows.
-- ---------------------------------------------------------------------------------------------------------------
alter table public.nasma_profiles          enable row level security;
alter table public.nasma_sessions          enable row level security;
alter table public.nasma_moods             enable row level security;
alter table public.nasma_plantings         enable row level security;
alter table public.nasma_settings          enable row level security;
alter table public.nasma_challenges        enable row level security;
alter table public.nasma_challenge_members enable row level security;

do $$
declare
  t text;
begin
  foreach t in array array['nasma_profiles', 'nasma_sessions', 'nasma_moods', 'nasma_plantings', 'nasma_settings', 'nasma_challenge_members']
  loop
    execute format('drop policy if exists "own rows select" on public.%I', t);
    execute format('drop policy if exists "own rows insert" on public.%I', t);
    execute format('drop policy if exists "own rows update" on public.%I', t);
    execute format('drop policy if exists "own rows delete" on public.%I', t);
    execute format('create policy "own rows select" on public.%I for select to authenticated using (auth.uid() = user_id)', t);
    execute format('create policy "own rows insert" on public.%I for insert to authenticated with check (auth.uid() = user_id)', t);
    execute format('create policy "own rows update" on public.%I for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id)', t);
    execute format('create policy "own rows delete" on public.%I for delete to authenticated using (auth.uid() = user_id)', t);
  end loop;
end $$;

-- Newer Supabase projects do not hand table privileges to the API roles automatically, so grant them here.
-- The policies above still decide which rows each person can touch.
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on
  public.nasma_profiles, public.nasma_sessions, public.nasma_moods, public.nasma_plantings, public.nasma_settings, public.nasma_challenge_members
  to authenticated;
grant select on public.nasma_challenges to anon, authenticated;

-- The challenge list is public to read.
drop policy if exists "challenges are readable" on public.nasma_challenges;
create policy "challenges are readable" on public.nasma_challenges for select to anon, authenticated using (true);

-- ---------------------------------------------------------------------------------------------------------------
-- Community numbers: shared totals only, no profiles. Runs with owner rights so it can count across users.
-- ---------------------------------------------------------------------------------------------------------------
create or replace function public.nasma_community_stats()
returns jsonb
language sql
stable
security definer
set search_path = public
as $$
  select jsonb_build_object(
    'minutes_today', coalesce((select round(sum(seconds) / 60.0) from public.nasma_sessions where ended_at >= date_trunc('day', now())), 0),
    'people_today',  (select count(distinct user_id) from public.nasma_sessions where ended_at >= date_trunc('day', now())),
    'members',       coalesce((select jsonb_object_agg(challenge_slug, n) from (select challenge_slug, count(*) as n from public.nasma_challenge_members group by challenge_slug) m), '{}'::jsonb)
  );
$$;

revoke all on function public.nasma_community_stats() from public;
grant execute on function public.nasma_community_stats() to anon, authenticated;

-- ---------------------------------------------------------------------------------------------------------------
-- "Delete account and data": removes the signed-in user. Every table above cascades from auth.users.
-- ---------------------------------------------------------------------------------------------------------------
create or replace function public.nasma_delete_account()
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if auth.uid() is null then
    raise exception 'not signed in';
  end if;
  delete from auth.users where id = auth.uid();
end;
$$;

revoke all on function public.nasma_delete_account() from public, anon;
grant execute on function public.nasma_delete_account() to authenticated;
