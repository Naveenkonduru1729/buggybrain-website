-- GATE admin: read every test with its answers, correct a question, and hide or show a test. Admins only.
create function public.gt_admin_tests() returns jsonb language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.g1_is_admin() then raise exception 'Admins only' using errcode = '42501'; end if;
  return (select coalesce(jsonb_agg(jsonb_build_object('slug', t.slug, 'title', t.title, 'published', t.published, 'minutes', t.minutes, 'questions',
    (select coalesce(jsonb_agg(jsonb_build_object('id', q.id, 'kind', q.kind, 'marks', q.marks, 'stem', q.stem, 'code', q.code, 'o', q.options, 'key', k.key, 'steps', k.steps, 'trap', k.trap) order by q.position), '[]')
     from public.gt_test_questions q join public.gt_test_keys k on k.question = q.id where q.test = t.slug)) order by t.position), '[]') from public.gt_tests t);
end $$;

create function public.gt_admin_publish(p_slug text, p_on boolean) returns void language plpgsql volatile security definer set search_path = '' as $$
begin
  if not public.g1_is_admin() then raise exception 'Admins only' using errcode = '42501'; end if;
  update public.gt_tests set published = p_on where slug = p_slug and p_on is not null;
  if not found then raise exception 'This test does not exist' using errcode = '22023'; end if;
  insert into public.g1_audit(actor, action, target) values (auth.uid(), case when p_on then 'gate:show' else 'gate:hide' end, p_slug);
end $$;

create function public.gt_admin_save(p_id text, p_row jsonb) returns void language plpgsql volatile security definer set search_path = '' as $$
declare v_kind text; v_key jsonb := p_row -> 'key'; v_o text[]; v_steps text[]; good boolean;
begin
  if not public.g1_is_admin() then raise exception 'Admins only' using errcode = '42501'; end if;
  select kind into v_kind from public.gt_test_questions where id = p_id;
  if v_kind is null then raise exception 'This question does not exist' using errcode = '22023'; end if;
  if jsonb_typeof(p_row -> 'steps') is distinct from 'array' or pg_column_size(p_row) > 20000 then raise exception 'These changes could not be read' using errcode = '22023'; end if;
  v_steps := array(select jsonb_array_elements_text(p_row -> 'steps'));
  if v_kind = 'NAT' then
    if jsonb_typeof(v_key) = 'array' and jsonb_array_length(v_key) = 2 and jsonb_typeof(v_key -> 0) = 'number' and jsonb_typeof(v_key -> 1) = 'number' then good := (v_key ->> 0)::numeric <= (v_key ->> 1)::numeric; end if;
  else
    if jsonb_typeof(p_row -> 'o') = 'array' then v_o := array(select jsonb_array_elements_text(p_row -> 'o')); end if;
    if v_kind = 'MCQ' then good := v_key in ('"A"', '"B"', '"C"', '"D"');
    elsif jsonb_typeof(v_key) = 'array' then good := jsonb_array_length(v_key) between 1 and 4 and v_key <@ '["A","B","C","D"]'::jsonb; end if;
    good := good and cardinality(v_o) = 4 and (select count(distinct x) = 4 and bool_and(btrim(x) <> '') from unnest(v_o) x);
  end if;
  if good is not true then raise exception 'The answer does not fit this kind of question' using errcode = '22023'; end if;
  if btrim(coalesce(p_row ->> 'stem', '')) = '' or btrim(coalesce(p_row ->> 'trap', '')) = '' or cardinality(v_steps) = 0 then raise exception 'Question, solution and trap must not be empty' using errcode = '22023'; end if;
  update public.gt_test_questions set stem = btrim(p_row ->> 'stem'), code = nullif(p_row ->> 'code', ''), options = v_o where id = p_id;
  update public.gt_test_keys set key = v_key, steps = v_steps, trap = btrim(p_row ->> 'trap') where question = p_id;
  insert into public.g1_audit(actor, action, target) values (auth.uid(), 'gate:edit', p_id);
end $$;
revoke all on function public.gt_admin_tests(), public.gt_admin_publish(text, boolean), public.gt_admin_save(text, jsonb) from public, anon, authenticated;
grant execute on function public.gt_admin_tests(), public.gt_admin_publish(text, boolean), public.gt_admin_save(text, jsonb) to authenticated;
