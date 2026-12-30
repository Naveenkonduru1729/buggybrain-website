-- GATE tests. The answer keys never leave the server before a test is submitted.
create table public.gt_tests (
  slug text primary key check (slug ~ '^[a-z0-9-]{1,60}$'), title text not null, subject text not null, about text not null,
  minutes int not null check (minutes between 5 and 200), position int not null default 0, published boolean not null default false
);
create table public.gt_test_questions (
  id text primary key, test text not null references public.gt_tests(slug), position int not null, kind text not null check (kind in ('MCQ','MSQ','NAT')),
  marks int not null check (marks in (1,2)), stem text not null, code text, options text[],
  unique (test, position), check ((kind = 'NAT') = (options is null)), check (options is null or cardinality(options) = 4)
);
create table public.gt_test_keys (
  question text primary key references public.gt_test_questions(id), key jsonb not null, steps text[] not null, trap text not null
);
alter table public.gt_tests enable row level security;
alter table public.gt_test_questions enable row level security;
alter table public.gt_test_keys enable row level security;
revoke all on public.gt_tests, public.gt_test_questions, public.gt_test_keys from public, anon, authenticated;

create function public.gt_test_list() returns jsonb language sql stable security definer set search_path = '' as $$
  select coalesce(jsonb_agg(jsonb_build_object('slug', t.slug, 'title', t.title, 'subject', t.subject, 'about', t.about, 'minutes', t.minutes,
    'questions', (select count(*) from public.gt_test_questions q where q.test = t.slug), 'marks', (select sum(q.marks) from public.gt_test_questions q where q.test = t.slug)) order by t.position), '[]')
  from public.gt_tests t where t.published $$;

create function public.gt_paper(p_slug text) returns jsonb language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('slug', t.slug, 'title', t.title, 'minutes', t.minutes, 'questions',
    (select jsonb_agg(jsonb_build_object('id', q.id, 'kind', q.kind, 'marks', q.marks, 'stem', q.stem, 'code', q.code, 'o', q.options) order by q.position) from public.gt_test_questions q where q.test = t.slug))
  from public.gt_tests t where t.slug = p_slug and t.published $$;

-- GATE marking: a wrong MCQ loses a third of its marks. MSQ and NAT lose nothing, and an MSQ has no part marks.
create function public.gt_mark(p_kind text, p_marks int, p_key jsonb, p_answer jsonb) returns numeric language sql immutable set search_path = '' as $$
  select case
    when p_answer is null or p_answer in ('null'::jsonb, '""'::jsonb, '[]'::jsonb) then 0
    when p_kind = 'MCQ' then case when p_answer = p_key then p_marks when jsonb_typeof(p_answer) = 'string' then -p_marks / 3.0 else 0 end
    when p_kind = 'MSQ' then case when jsonb_typeof(p_answer) = 'array' and p_answer @> p_key and p_key @> p_answer then p_marks else 0 end
    when jsonb_typeof(p_answer) = 'number' then case when (p_answer #>> '{}')::numeric between (p_key ->> 0)::numeric and (p_key ->> 1)::numeric then p_marks else 0 end
    else 0 end $$;

create function public.gt_grade(p_slug text, p_answers jsonb) returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare r jsonb;
begin
  if p_answers is null or jsonb_typeof(p_answers) <> 'object' or pg_column_size(p_answers) > 20000 then raise exception 'These answers could not be read.' using errcode = '22023'; end if;
  select jsonb_build_object('score', round(sum(x.got), 2), 'max', sum(x.marks), 'items', jsonb_agg(jsonb_build_object('id', x.id, 'got', round(x.got, 2), 'key', x.key, 'steps', x.steps, 'trap', x.trap) order by x.position))
  into r from (select q.id, q.position, q.marks, k.key, k.steps, k.trap, public.gt_mark(q.kind, q.marks, k.key, p_answers -> q.id) as got
    from public.gt_tests t join public.gt_test_questions q on q.test = t.slug join public.gt_test_keys k on k.question = q.id where t.slug = p_slug and t.published) x;
  if r -> 'items' is null or r ->> 'max' is null then raise exception 'This test is not available.' using errcode = '22023'; end if;
  return r;
end $$;
revoke all on function public.gt_test_list(), public.gt_paper(text), public.gt_mark(text, int, jsonb, jsonb), public.gt_grade(text, jsonb) from public, anon, authenticated;
grant execute on function public.gt_test_list(), public.gt_paper(text), public.gt_grade(text, jsonb) to anon, authenticated;
