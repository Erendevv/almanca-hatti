-- Solo Lingo: haftalık lig tablosu. Supabase > SQL Editor'a yapıştırıp "Run" deyin (bir kez yeterli).
-- Lige katılan herkesin takma adı ve haftalık XP'si, giriş yapmış diğer kullanıcılara görünür.
create table if not exists public.board (
  user_id uuid primary key references auth.users(id) on delete cascade,
  name text not null check (char_length(name) between 1 and 24),
  week date not null,
  week_xp integer not null default 0 check (week_xp between 0 and 100000),
  total_xp integer not null default 0,
  streak integer not null default 0,
  course text not null default 'de',
  updated_at timestamptz not null default now()
);

alter table public.board enable row level security;

drop policy if exists "board read" on public.board;
drop policy if exists "board insert own" on public.board;
drop policy if exists "board update own" on public.board;
drop policy if exists "board delete own" on public.board;

create policy "board read" on public.board
  for select to authenticated using (true);
create policy "board insert own" on public.board
  for insert to authenticated with check (auth.uid() = user_id);
create policy "board update own" on public.board
  for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "board delete own" on public.board
  for delete to authenticated using (auth.uid() = user_id);
