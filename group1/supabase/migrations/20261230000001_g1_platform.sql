-- BuggyBrain Group 1 platform. Additive only: every object is new and prefixed g1_.
-- Nothing belonging to the earlier games app is altered or dropped.

create table public.g1_admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  added_at timestamptz not null default now()
);

create function public.g1_is_admin() returns boolean
language sql stable security definer set search_path = '' as
$$ select exists (select 1 from public.g1_admins a where a.user_id = (select auth.uid())) $$;

create table public.g1_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  display_name text check (char_length(display_name) <= 80),
  language text not null default 'en' check (language in ('en','te')),
  updated_at timestamptz not null default now()
);

-- Daily updates and current-affairs articles share one table and one approval flow.
create table public.g1_updates (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9-]{3,120}$'),
  title text not null check (char_length(title) between 5 and 240),
  summary text not null,
  explanation text not null default '',
  background text not null default '',
  facts text[] not null default '{}',
  exam_relevance text not null default '',
  syllabus text not null default '',
  category text not null,
  region text not null check (region in ('Telangana','National','International')),
  event_date date not null,
  source_name text not null,
  source_url text not null check (source_url ~ '^https://'),
  status text not null default 'review' check (status in ('draft','review','published','rejected','archived')),
  created_by uuid references auth.users(id) on delete set null default auth.uid(),
  reviewed_by uuid references auth.users(id) on delete set null,
  published_at timestamptz,
  created_at timestamptz not null default now()
);
create index g1_updates_feed_idx on public.g1_updates (status, event_date desc);

create table public.g1_announcements (
  id uuid primary key default gen_random_uuid(),
  body text not null check (char_length(body) between 3 and 400),
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.g1_questions (
  id uuid primary key default gen_random_uuid(),
  subject text not null,
  topic text not null,
  difficulty text not null check (difficulty in ('Easy','Medium','Hard','Expert')),
  stem text not null unique,
  options text[] not null check (array_length(options,1) = 4),
  reference text not null default '',
  status text not null default 'review' check (status in ('review','approved','retired')),
  created_at timestamptz not null default now()
);
-- Answer keys live apart from questions so no browser query can reach them.
create table public.g1_question_keys (
  question_id uuid primary key references public.g1_questions(id) on delete cascade,
  correct smallint not null check (correct between 0 and 3),
  explanation text not null
);

create table public.g1_tests (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  kind text not null,
  description text not null default '',
  minutes integer not null check (minutes between 1 and 240),
  marks_correct numeric(5,2) not null default 1,
  marks_wrong numeric(5,2) not null default 0 check (marks_wrong <= 0),
  position integer not null default 0,
  published boolean not null default false
);
create table public.g1_test_questions (
  test_id uuid not null references public.g1_tests(id) on delete cascade,
  question_id uuid not null references public.g1_questions(id) on delete restrict,
  position integer not null,
  primary key (test_id, question_id),
  unique (test_id, position)
);
create index g1_test_questions_q_idx on public.g1_test_questions (question_id);

create table public.g1_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  test_id uuid not null references public.g1_tests(id) on delete cascade,
  started_at timestamptz not null default now(),
  expires_at timestamptz not null,
  submitted_at timestamptz,
  result jsonb
);
create index g1_attempts_user_idx on public.g1_attempts (user_id, started_at desc);
create index g1_attempts_test_idx on public.g1_attempts (test_id);

-- One row per student per saved thing: finished lessons, bookmarks, read items, saved words, active days.
create table public.g1_progress (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  kind text not null check (kind in ('lesson','bookmark','read','word','day','library')),
  ref text not null check (char_length(ref) <= 160),
  data jsonb not null default '{}' check (pg_column_size(data) < 2000),
  updated_at timestamptz not null default now(),
  primary key (user_id, kind, ref)
);

create table public.g1_audit (
  id bigint generated always as identity primary key,
  actor uuid,
  action text not null,
  target text not null,
  at timestamptz not null default now()
);

-- Row level security ------------------------------------------------------
alter table public.g1_admins enable row level security;
alter table public.g1_profiles enable row level security;
alter table public.g1_updates enable row level security;
alter table public.g1_announcements enable row level security;
alter table public.g1_questions enable row level security;
alter table public.g1_question_keys enable row level security;
alter table public.g1_tests enable row level security;
alter table public.g1_test_questions enable row level security;
alter table public.g1_attempts enable row level security;
alter table public.g1_progress enable row level security;
alter table public.g1_audit enable row level security;

revoke all on public.g1_admins, public.g1_profiles, public.g1_updates, public.g1_announcements,
  public.g1_questions, public.g1_question_keys, public.g1_tests, public.g1_test_questions,
  public.g1_attempts, public.g1_progress, public.g1_audit from anon, authenticated;

grant select on public.g1_updates, public.g1_announcements, public.g1_tests to anon, authenticated;
grant insert, update on public.g1_updates, public.g1_announcements to authenticated;
grant select, update on public.g1_questions to authenticated;
grant select on public.g1_question_keys, public.g1_test_questions, public.g1_audit to authenticated;
grant update (published) on public.g1_tests to authenticated;
grant select, insert, update on public.g1_profiles to authenticated;
grant select on public.g1_attempts, public.g1_admins to authenticated;
grant select, insert, update, delete on public.g1_progress to authenticated;

create policy g1_admins_self on public.g1_admins for select to authenticated using (user_id = (select auth.uid()));
create policy g1_profiles_read on public.g1_profiles for select to authenticated using (user_id = (select auth.uid()));
create policy g1_profiles_add on public.g1_profiles for insert to authenticated with check (user_id = (select auth.uid()));
create policy g1_profiles_edit on public.g1_profiles for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy g1_updates_public on public.g1_updates for select to anon using (status = 'published');
create policy g1_updates_read on public.g1_updates for select to authenticated using (status = 'published' or (select public.g1_is_admin()));
create policy g1_updates_add on public.g1_updates for insert to authenticated with check ((select public.g1_is_admin()));
create policy g1_updates_edit on public.g1_updates for update to authenticated using ((select public.g1_is_admin())) with check ((select public.g1_is_admin()));
create policy g1_ann_public on public.g1_announcements for select to anon using (active);
create policy g1_ann_read on public.g1_announcements for select to authenticated using (active or (select public.g1_is_admin()));
create policy g1_ann_add on public.g1_announcements for insert to authenticated with check ((select public.g1_is_admin()));
create policy g1_ann_edit on public.g1_announcements for update to authenticated using ((select public.g1_is_admin())) with check ((select public.g1_is_admin()));
create policy g1_questions_admin on public.g1_questions for select to authenticated using ((select public.g1_is_admin()));
create policy g1_questions_edit on public.g1_questions for update to authenticated using ((select public.g1_is_admin())) with check ((select public.g1_is_admin()));
create policy g1_keys_admin on public.g1_question_keys for select to authenticated using ((select public.g1_is_admin()));
create policy g1_tests_public on public.g1_tests for select to anon using (published);
create policy g1_tests_read on public.g1_tests for select to authenticated using (published or (select public.g1_is_admin()));
create policy g1_tests_edit on public.g1_tests for update to authenticated using ((select public.g1_is_admin())) with check ((select public.g1_is_admin()));
create policy g1_tq_admin on public.g1_test_questions for select to authenticated using ((select public.g1_is_admin()));
create policy g1_attempts_read on public.g1_attempts for select to authenticated using (user_id = (select auth.uid()));
create policy g1_progress_own on public.g1_progress for all to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy g1_audit_admin on public.g1_audit for select to authenticated using ((select public.g1_is_admin()));

-- Audit and publication stamps -------------------------------------------
create function public.g1_updates_stamp() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if tg_op = 'INSERT' or new.status is distinct from old.status then
    if new.status in ('published','rejected') then new.reviewed_by := (select auth.uid()); end if;
    if new.status = 'published' then new.published_at := now(); end if;
    insert into public.g1_audit(actor, action, target) values ((select auth.uid()), 'update:' || new.status, new.slug);
  end if;
  return new;
end $$;
create trigger g1_updates_stamp before insert or update on public.g1_updates
  for each row execute function public.g1_updates_stamp();

-- Exam engine -------------------------------------------------------------
-- Marks an answer sheet {question_id: 0..3}. Internal: never callable from a browser.
create function public.g1_grade(p_test uuid, p_answers jsonb) returns jsonb
language sql stable security definer set search_path = '' as $$
  with sheet as (
    select tq.position, q.id, q.subject, q.topic, q.difficulty, q.stem, q.options, q.reference,
           k.correct, k.explanation,
           case when (p_answers ->> q.id::text) ~ '^[0-3]$' then (p_answers ->> q.id::text)::int end as chosen,
           t.marks_correct, t.marks_wrong
    from public.g1_test_questions tq
    join public.g1_tests t on t.id = tq.test_id
    join public.g1_questions q on q.id = tq.question_id
    join public.g1_question_keys k on k.question_id = q.id
    where tq.test_id = p_test
  )
  select jsonb_build_object(
    'total', count(*),
    'max', sum(marks_correct),
    'score', sum(case when chosen is null then 0 when chosen = correct then marks_correct else marks_wrong end),
    'correct', count(*) filter (where chosen = correct),
    'incorrect', count(*) filter (where chosen <> correct),
    'unattempted', count(*) filter (where chosen is null),
    'items', jsonb_agg(jsonb_build_object('id', id, 'subject', subject, 'topic', topic, 'difficulty', difficulty,
      'stem', stem, 'options', options, 'reference', reference, 'correct', correct,
      'chosen', chosen, 'explanation', explanation) order by position))
  from sheet
$$;

-- Opens a paper. Signed-in students get a server-timed attempt; guests get the paper only.
create function public.g1_start_test(p_slug text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare v_test public.g1_tests%rowtype; v_attempt public.g1_attempts%rowtype; v_uid uuid := auth.uid(); v_q jsonb;
begin
  select * into v_test from public.g1_tests where slug = p_slug and published;
  if not found then raise exception 'Test not found' using errcode = 'P0002'; end if;
  if v_uid is not null then
    select * into v_attempt from public.g1_attempts
      where user_id = v_uid and test_id = v_test.id and submitted_at is null and expires_at > now()
      order by started_at desc limit 1;
    if not found then
      insert into public.g1_attempts(user_id, test_id, expires_at)
      values (v_uid, v_test.id, now() + make_interval(mins => v_test.minutes)) returning * into v_attempt;
    end if;
  end if;
  select jsonb_agg(jsonb_build_object('id', q.id, 'subject', q.subject, 'stem', q.stem, 'options', q.options) order by tq.position)
    into v_q from public.g1_test_questions tq join public.g1_questions q on q.id = tq.question_id where tq.test_id = v_test.id;
  return jsonb_build_object('test', jsonb_build_object('slug', v_test.slug, 'title', v_test.title, 'minutes', v_test.minutes,
      'marks_correct', v_test.marks_correct, 'marks_wrong', v_test.marks_wrong),
    'attempt', v_attempt.id, 'started_at', v_attempt.started_at,
    'seconds_left', coalesce(extract(epoch from v_attempt.expires_at - now())::int, v_test.minutes * 60), 'questions', v_q);
end $$;

-- Marks the paper on the server. With an attempt id the result is stored once and cannot be changed.
create function public.g1_submit_test(p_slug text, p_answers jsonb, p_attempt uuid default null) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare v_test uuid; v_attempt public.g1_attempts%rowtype; v_result jsonb;
begin
  if jsonb_typeof(p_answers) is distinct from 'object' or pg_column_size(p_answers) > 40000 then
    raise exception 'Answers must be an object' using errcode = '22023'; end if;
  select id into v_test from public.g1_tests where slug = p_slug and published;
  if v_test is null then raise exception 'Test not found' using errcode = 'P0002'; end if;
  if p_attempt is null then
    return public.g1_grade(v_test, p_answers) || jsonb_build_object('saved', false);
  end if;
  select * into v_attempt from public.g1_attempts
    where id = p_attempt and user_id = auth.uid() and test_id = v_test for update;
  if not found then raise exception 'Attempt not found' using errcode = 'P0002'; end if;
  if v_attempt.submitted_at is not null then return v_attempt.result; end if;
  -- 60 seconds of grace covers a slow connection at auto-submit.
  if now() > v_attempt.expires_at + interval '60 seconds' then
    raise exception 'Time for this attempt has ended' using errcode = '22023'; end if;
  v_result := public.g1_grade(v_test, p_answers) || jsonb_build_object('saved', true,
    'seconds', least(extract(epoch from now() - v_attempt.started_at), extract(epoch from v_attempt.expires_at - v_attempt.started_at))::int);
  update public.g1_attempts set submitted_at = now(), result = v_result where id = p_attempt;
  return v_result;
end $$;

-- Admin operations --------------------------------------------------------
create function public.g1_admin_import_questions(p_rows jsonb) returns integer
language plpgsql security definer set search_path = '' as $$
declare r jsonb; v_id uuid; n integer := 0;
begin
  if not public.g1_is_admin() then raise exception 'Admins only' using errcode = '42501'; end if;
  if jsonb_array_length(p_rows) > 500 then raise exception 'Import at most 500 rows at a time' using errcode = '22023'; end if;
  for r in select * from jsonb_array_elements(p_rows) loop
    insert into public.g1_questions(subject, topic, difficulty, stem, options, reference)
    values (r->>'subject', r->>'topic', r->>'difficulty', r->>'stem',
            array(select jsonb_array_elements_text(r->'options')), coalesce(r->>'reference',''))
    on conflict (stem) do nothing returning id into v_id;
    if v_id is not null then
      insert into public.g1_question_keys values (v_id, (r->>'correct')::smallint, r->>'explanation');
      n := n + 1;
    end if;
    v_id := null;
  end loop;
  insert into public.g1_audit(actor, action, target) values (auth.uid(), 'questions:import', n || ' questions');
  return n;
end $$;

create function public.g1_admin_create_test(p_slug text, p_title text, p_minutes integer, p_questions uuid[]) returns uuid
language plpgsql security definer set search_path = '' as $$
declare v_id uuid;
begin
  if not public.g1_is_admin() then raise exception 'Admins only' using errcode = '42501'; end if;
  if coalesce(array_length(p_questions,1),0) = 0 then raise exception 'Choose at least one question' using errcode = '22023'; end if;
  if exists (select 1 from unnest(p_questions) x left join public.g1_questions q on q.id = x and q.status = 'approved' where q.id is null) then
    raise exception 'Every question must be approved first' using errcode = '22023'; end if;
  insert into public.g1_tests(slug, title, kind, minutes) values (p_slug, p_title, 'Special revision', p_minutes) returning id into v_id;
  insert into public.g1_test_questions select v_id, x, ord from unnest(p_questions) with ordinality u(x, ord);
  insert into public.g1_audit(actor, action, target) values (auth.uid(), 'test:create', p_slug);
  return v_id;
end $$;

create function public.g1_admin_stats() returns jsonb
language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.g1_is_admin() then raise exception 'Admins only' using errcode = '42501'; end if;
  return jsonb_build_object(
    'students', (select count(*) from public.g1_profiles),
    'attempts', (select count(*) from public.g1_attempts where submitted_at is not null),
    'questions', (select count(*) from public.g1_questions where status = 'approved'),
    'waiting', (select count(*) from public.g1_updates where status = 'review'));
end $$;

create function public.g1_delete_my_account() returns void
language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'Sign in first' using errcode = '28000'; end if;
  delete from auth.users where id = auth.uid();
end $$;

revoke all on function public.g1_grade(uuid, jsonb), public.g1_updates_stamp(), public.g1_is_admin(),
  public.g1_start_test(text), public.g1_submit_test(text, jsonb, uuid), public.g1_admin_import_questions(jsonb),
  public.g1_admin_create_test(text, text, integer, uuid[]), public.g1_admin_stats(), public.g1_delete_my_account()
  from public, anon, authenticated;
grant execute on function public.g1_start_test(text), public.g1_submit_test(text, jsonb, uuid) to anon, authenticated;
grant execute on function public.g1_is_admin(), public.g1_admin_import_questions(jsonb),
  public.g1_admin_create_test(text, text, integer, uuid[]), public.g1_admin_stats(), public.g1_delete_my_account() to authenticated;
