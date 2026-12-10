-- BuggyBrain V2.0: additive player economy, answer event ledger and server-side player state.
-- No existing V1 records are replaced.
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

create index if not exists game_answer_events_user_created_idx
 on public.game_answer_events(user_id,created_at desc);
create index if not exists game_answer_events_session_idx
 on public.game_answer_events(session_id,question_index);

alter table public.player_economy enable row level security;
alter table public.game_answer_events enable row level security;

drop policy if exists player_economy_own_read on public.player_economy;
create policy player_economy_own_read on public.player_economy
 for select to authenticated using(user_id=(select auth.uid()));

drop policy if exists game_answer_events_own_read on public.game_answer_events;
create policy game_answer_events_own_read on public.game_answer_events
 for select to authenticated using(user_id=(select auth.uid()));

revoke all on public.player_economy from anon,authenticated;
grant select on public.player_economy to authenticated;
revoke all on public.game_answer_events from anon,authenticated;
grant select on public.game_answer_events to authenticated;

create or replace function public.v2_player_state()
returns jsonb
language plpgsql
security invoker
set search_path = ''
as $$
declare
  v_uid uuid := auth.uid();
  v_row public.player_economy%rowtype;
  v_now timestamptz := now();
  v_recovered integer := 0;
  v_next timestamptz;
begin
  if v_uid is null then
    raise exception 'Authentication required' using errcode = '28000';
  end if;

  insert into public.player_economy(user_id,hearts,next_heart_at,hints_available)
  values(v_uid,5,null,0)
  on conflict(user_id) do nothing;

  select * into v_row
  from public.player_economy
  where user_id=v_uid
  for update;

  if v_row.hearts < 5 and v_row.next_heart_at is not null and v_now >= v_row.next_heart_at then
    v_recovered := least(
      5-v_row.hearts,
      1+floor(extract(epoch from (v_now-v_row.next_heart_at))/1740)::integer
    );
    v_next := case
      when v_row.hearts+v_recovered>=5 then null
      else v_row.next_heart_at+(v_recovered*interval '29 minutes')
    end;
    update public.player_economy
    set hearts=hearts+v_recovered,next_heart_at=v_next,updated_at=v_now
    where user_id=v_uid
    returning * into v_row;
  end if;

  return jsonb_build_object(
    'hearts',v_row.hearts,
    'max_hearts',5,
    'next_heart_at',v_row.next_heart_at,
    'hints_available',v_row.hints_available,
    'hint_cooldown_until',v_row.hint_cooldown_until,
    'server_time',v_now
  );
end;
$$;

revoke all on function public.v2_player_state() from public,anon,authenticated;
grant execute on function public.v2_player_state() to service_role;

commit;
