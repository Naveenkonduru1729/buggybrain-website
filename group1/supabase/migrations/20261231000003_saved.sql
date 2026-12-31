-- Longer things a signed-in student wants on every device: written Mains answers, and tests taken before signing in.
create table if not exists public.g1_saved (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  kind text not null check (kind in ('answer', 'result')),
  ref text not null check (char_length(ref) between 1 and 160),
  data jsonb not null check (jsonb_typeof(data) = 'object' and pg_column_size(data) < 250000),
  updated_at timestamptz not null default now(),
  primary key (user_id, kind, ref)
);
alter table public.g1_saved enable row level security;
revoke all on public.g1_saved from anon, authenticated;
grant select, insert, update, delete on public.g1_saved to authenticated;
drop policy if exists g1_saved_own on public.g1_saved;
create policy g1_saved_own on public.g1_saved for all to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create or replace function public.g1_saved_limit() returns trigger language plpgsql security definer set search_path to '' as $$
begin
  if not exists (select 1 from public.g1_saved s where s.user_id = new.user_id and s.kind = new.kind and s.ref = new.ref)
    and (select count(*) from public.g1_saved s where s.user_id = new.user_id and s.kind = new.kind) >= 100 then
    raise exception 'Your saved list is full.' using errcode = '22023';
  end if;
  return new;
end $$;
revoke all on function public.g1_saved_limit() from public, anon, authenticated;
drop trigger if exists g1_saved_rows on public.g1_saved;
create trigger g1_saved_rows before insert on public.g1_saved for each row execute function public.g1_saved_limit();
