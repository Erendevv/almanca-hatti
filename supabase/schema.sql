-- Almanca Hattı: ilerleme tablosu. Supabase > SQL Editor'a yapıştırıp "Run" deyin.
create table if not exists public.progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.progress enable row level security;

drop policy if exists "own progress read" on public.progress;
drop policy if exists "own progress insert" on public.progress;
drop policy if exists "own progress update" on public.progress;

create policy "own progress read" on public.progress
  for select to authenticated using (auth.uid() = user_id);
create policy "own progress insert" on public.progress
  for insert to authenticated with check (auth.uid() = user_id);
create policy "own progress update" on public.progress
  for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
