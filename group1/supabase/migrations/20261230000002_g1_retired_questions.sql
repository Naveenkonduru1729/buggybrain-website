-- A rejected (retired) question drops out of every test that contains it, both when the paper opens and when it is marked.
create or replace function public.g1_grade(p_test uuid, p_answers jsonb) returns jsonb
language sql stable security definer set search_path = '' as $$
  with sheet as (
    select tq.position, q.id, q.subject, q.topic, q.difficulty, q.stem, q.options, q.reference,
           k.correct, k.explanation,
           case when (p_answers ->> q.id::text) ~ '^[0-3]$' then (p_answers ->> q.id::text)::int end as chosen,
           t.marks_correct, t.marks_wrong
    from public.g1_test_questions tq
    join public.g1_tests t on t.id = tq.test_id
    join public.g1_questions q on q.id = tq.question_id and q.status <> 'retired'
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
create or replace function public.g1_start_test(p_slug text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare v_test public.g1_tests%rowtype; v_attempt public.g1_attempts%rowtype; v_uid uuid := auth.uid(); v_q jsonb;
begin
  select * into v_test from public.g1_tests where slug = p_slug and published;
  if not found then raise exception 'Test not found' using errcode = 'P0002'; end if;
  select jsonb_agg(jsonb_build_object('id', q.id, 'subject', q.subject, 'stem', q.stem, 'options', q.options) order by tq.position)
    into v_q from public.g1_test_questions tq join public.g1_questions q on q.id = tq.question_id
    where tq.test_id = v_test.id and q.status <> 'retired';
  if v_q is null then raise exception 'This test has no questions' using errcode = 'P0002'; end if;
  if v_uid is not null then
    select * into v_attempt from public.g1_attempts
      where user_id = v_uid and test_id = v_test.id and submitted_at is null and expires_at > now()
      order by started_at desc limit 1;
    if not found then
      insert into public.g1_attempts(user_id, test_id, expires_at)
      values (v_uid, v_test.id, now() + make_interval(mins => v_test.minutes)) returning * into v_attempt;
    end if;
  end if;
  return jsonb_build_object('test', jsonb_build_object('slug', v_test.slug, 'title', v_test.title, 'minutes', v_test.minutes,
      'marks_correct', v_test.marks_correct, 'marks_wrong', v_test.marks_wrong),
    'attempt', v_attempt.id, 'started_at', v_attempt.started_at,
    'seconds_left', coalesce(extract(epoch from v_attempt.expires_at - now())::int, v_test.minutes * 60), 'questions', v_q);
end $$;
