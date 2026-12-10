-- Additive V2 economy foundation. Existing records are preserved.
begin;
create table if not exists public.player_economy (
 user_id uuid primary key references public.profiles(id) on delete cascade,
 hearts smallint not null default 5 check (hearts between 0 and 5),
 next_heart_at timestamptz,
 hints_available integer not null default 0 check (hints_available >= 0),
 hint_cooldown_until timestamptz,
 updated_at timestamptz not null default now(),
 constraint player_economy_heart_timer_consistency
 check ((hearts = 5 and next_heart_at is null) or (hearts < 5 and next_heart_at is not null))
);
create table if not exists public.game_answer_events (
 id bigint generated always as identity primary key,
 user_id uuid not null references public.profiles(id) on delete cascade,
 session_id uuid not null references public.game_sessions(id) on delete cascade,
 event_key uuid not null,
 question_index integer not null check (question_index >= 0),
 answered_at timestamptz not null default now(),
 response_ms integer not null check (response_ms between 0 and 120000),
 is_correct boolean not null,
 points_awarded integer not null default 0 check (points_awarded >= 0),
 created_at timestamptz not null default now(),
 unique(user_id,event_key),
 unique(session_id,question_index)
);
create index if not exists game_answer_events_user_created_idx on public.game_answer_events(user_id,created_at desc);
create index if not exists game_answer_events_session_idx on public.game_answer_events(session_id,question_index);
alter table public.player_economy enable row level security;
alter table public.game_answer_events enable row level security;
drop policy if exists player_economy_own_read on public.player_economy;
create policy player_economy_own_read on public.player_economy for select to authenticated using(user_id=(select auth.uid()));
drop policy if exists game_answer_events_own_read on public.game_answer_events;
create policy game_answer_events_own_read on public.game_answer_events for select to authenticated using(user_id=(select auth.uid()));
revoke all on public.player_economy from anon,authenticated;
grant select on public.player_economy to authenticated;
revoke all on public.game_answer_events from anon,authenticated;
grant select on public.game_answer_events to authenticated;
commit;
