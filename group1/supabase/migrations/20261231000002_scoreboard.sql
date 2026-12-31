-- Scoreboard. Nobody is shown unless the student turns it on. Points are the marks of the first attempt at each test.
create table public.g1_board (
  user_id uuid primary key references auth.users(id) on delete cascade,
  name text not null check (char_length(name) between 2 and 24 and name !~ '[<>@/\\:]' and name = btrim(name)),
  visible boolean not null default false, blocked boolean not null default false, updated_at timestamptz not null default now()
);
create table public.gt_attempts (
  user_id uuid not null references auth.users(id) on delete cascade, test text not null references public.gt_tests(slug) on delete cascade,
  score numeric not null, max numeric not null, at timestamptz not null default now(), primary key (user_id, test)
);
alter table public.g1_board enable row level security;
alter table public.gt_attempts enable row level security;
revoke all on public.g1_board, public.gt_attempts from public, anon, authenticated;

-- The same marking as before. A signed-in student's first result for each test is also kept for the scoreboard.
create or replace function public.gt_grade(p_slug text, p_answers jsonb) returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare r jsonb;
begin
  if p_answers is null or jsonb_typeof(p_answers) <> 'object' or pg_column_size(p_answers) > 20000 then raise exception 'These answers could not be read.' using errcode = '22023'; end if;
  select jsonb_build_object('score', round(sum(x.got), 2), 'max', sum(x.marks), 'items', jsonb_agg(jsonb_build_object('id', x.id, 'got', round(x.got, 2), 'key', x.key, 'steps', x.steps, 'trap', x.trap) order by x.position))
  into r from (select q.id, q.position, q.marks, k.key, k.steps, k.trap, public.gt_mark(q.kind, q.marks, k.key, p_answers -> q.id) as got
    from public.gt_tests t join public.gt_test_questions q on q.test = t.slug join public.gt_test_keys k on k.question = q.id where t.slug = p_slug and t.published) x;
  if r -> 'items' is null or r ->> 'max' is null then raise exception 'This test is not available.' using errcode = '22023'; end if;
  if auth.uid() is not null then insert into public.gt_attempts(user_id, test, score, max) values (auth.uid(), p_slug, (r ->> 'score')::numeric, (r ->> 'max')::numeric) on conflict do nothing; end if;
  return r;
end $$;

create function public.g1_board_points(p_exam text, p_from timestamptz) returns table (user_id uuid, points numeric, tests int) language sql stable security definer set search_path = '' as $$
  select f.user_id, round(sum(greatest(f.score, 0)), 2), count(*)::int from (
    select g.user_id, g.score, g.at from public.gt_attempts g where p_exam = 'gate'
    union all
    select x.user_id, x.score, x.at from (select distinct on (a.user_id, a.test_id) a.user_id, (a.result ->> 'score')::numeric as score, a.submitted_at as at
      from public.g1_attempts a where p_exam = 'g1' and a.submitted_at is not null order by a.user_id, a.test_id, a.submitted_at) x) f
  where f.at >= p_from group by f.user_id $$;

create function public.g1_scoreboard(p_exam text, p_span text) returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare v_me uuid := auth.uid(); v_from timestamptz; v_admin boolean := false; r jsonb;
begin
  if p_exam is null or p_exam not in ('g1', 'gate') or p_span is null or p_span not in ('week', 'all') then raise exception 'This scoreboard does not exist' using errcode = '22023'; end if;
  v_from := case when p_span = 'week' then date_trunc('week', now() at time zone 'Asia/Kolkata') at time zone 'Asia/Kolkata' else '-infinity'::timestamptz end;
  if v_me is not null then v_admin := public.g1_is_admin(); end if;
  with p as (select * from public.g1_board_points(p_exam, v_from)),
    s as (select b.user_id, b.name, p.points, p.tests, rank() over (order by p.points desc) as rank from p join public.g1_board b on b.user_id = p.user_id where b.visible and not b.blocked and p.points > 0)
  select jsonb_build_object(
    'top', (select coalesce(jsonb_agg(jsonb_build_object('rank', t.rank, 'name', t.name, 'points', t.points, 'tests', t.tests, 'me', coalesce(t.user_id = v_me, false)) || case when v_admin then jsonb_build_object('id', t.user_id) else '{}'::jsonb end order by t.rank, t.name), '[]') from (select * from s order by rank, name limit 50) t),
    'students', (select count(*) from s),
    'me', case when v_me is null then null else jsonb_build_object('name', (select b.name from public.g1_board b where b.user_id = v_me), 'visible', coalesce((select b.visible from public.g1_board b where b.user_id = v_me), false),
      'blocked', coalesce((select b.blocked from public.g1_board b where b.user_id = v_me), false), 'points', coalesce((select p.points from p where p.user_id = v_me), 0), 'tests', coalesce((select p.tests from p where p.user_id = v_me), 0),
      'rank', 1 + (select count(*) from s where s.points > coalesce((select p.points from p where p.user_id = v_me), 0) and s.user_id <> v_me)) end) into r;
  return r;
end $$;

create function public.g1_board_set(p_name text, p_visible boolean) returns void language plpgsql volatile security definer set search_path = '' as $$
declare n text := btrim(regexp_replace(coalesce(p_name, ''), '\s+', ' ', 'g'));
begin
  if auth.uid() is null then raise exception 'Sign in first' using errcode = '42501'; end if;
  if char_length(n) not between 2 and 24 or n ~ '[<>@/\\:]' then raise exception 'Choose a name with 2 to 24 letters, without links or email addresses.' using errcode = '22023'; end if;
  insert into public.g1_board(user_id, name, visible) values (auth.uid(), n, coalesce(p_visible, false))
  on conflict (user_id) do update set name = excluded.name, visible = excluded.visible, updated_at = now();
end $$;

create function public.g1_admin_board_block(p_user uuid, p_on boolean) returns void language plpgsql volatile security definer set search_path = '' as $$
begin
  if not public.g1_is_admin() then raise exception 'Admins only' using errcode = '42501'; end if;
  update public.g1_board set blocked = coalesce(p_on, true) where user_id = p_user;
  insert into public.g1_audit(actor, action, target) values (auth.uid(), 'board:block', p_user::text);
end $$;
revoke all on function public.g1_board_points(text, timestamptz), public.g1_scoreboard(text, text), public.g1_board_set(text, boolean), public.g1_admin_board_block(uuid, boolean) from public, anon, authenticated;
grant execute on function public.g1_scoreboard(text, text) to anon, authenticated;
grant execute on function public.g1_board_set(text, boolean), public.g1_admin_board_block(uuid, boolean) to authenticated;
