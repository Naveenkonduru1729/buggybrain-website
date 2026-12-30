-- GATE progress: one private row for each student.
create table public.gt_progress (
  user_id uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  data jsonb not null default '{}' check (jsonb_typeof(data) = 'object' and pg_column_size(data) < 300000),
  updated_at timestamptz not null default now()
);
alter table public.gt_progress enable row level security;
revoke all on public.gt_progress from public, anon, authenticated;
grant select, insert, update, delete on public.gt_progress to authenticated;
create policy gt_progress_own on public.gt_progress for all to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
