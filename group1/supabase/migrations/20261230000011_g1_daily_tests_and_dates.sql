-- Two short tests a day, answer keys for any open test, exam dates, and test history for the admin.
alter table public.g1_tests add column slot text check (slot in ('morning','evening')), add column day date;
create unique index g1_tests_daily on public.g1_tests (day, slot) where slot is not null;

-- Makes today's tests once their hour has come (morning from 5 AM, evening from 3 PM, India time).
-- Only approved questions are used, at most two from a subject, and the ones not seen for longest come first.
create function public.g1_make_daily() returns void language plpgsql security definer set search_path = '' as $$
declare v_now timestamp := now() at time zone 'Asia/Kolkata'; v_day date := v_now::date; v_slot text; v_id uuid;
begin
  foreach v_slot in array array['morning','evening'] loop
    if extract(hour from v_now) < (case v_slot when 'morning' then 5 else 15 end) then continue; end if;
    v_id := null;
    insert into public.g1_tests(slug, title, kind, description, minutes, position, published, slot, day)
    values ('daily-' || v_day || '-' || v_slot, initcap(v_slot) || ' test, ' || to_char(v_day, 'FMDD FMMonth YYYY'), 'Daily', '10 mixed questions.', 10, 100, true, v_slot, v_day)
    on conflict do nothing returning id into v_id;
    if v_id is null then continue; end if;
    insert into public.g1_test_questions(test_id, question_id, position)
    select v_id, p.id, row_number() over (order by random()) from (
      select r.id from (
        select q.id, u.last, row_number() over (partition by q.subject order by u.last nulls first, random()) as n
        from public.g1_questions q
        left join (select tq.question_id, max(t.day + (case t.slot when 'evening' then interval '12 hours' else interval '0' end)) as last
          from public.g1_test_questions tq join public.g1_tests t on t.id = tq.test_id where t.slot is not null group by 1) u on u.question_id = q.id
        where q.status = 'approved') r
      where r.n <= 2 order by r.last nulls first, random() limit 10) p;
    if not found then delete from public.g1_tests where id = v_id; end if;
  end loop;
end $$;

-- The key to an open test. A blank paper already returned the same answers, so nothing new is revealed.
create function public.g1_test_key(p_slug text) returns jsonb language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('slug', t.slug, 'title', t.title, 'items', public.g1_grade(t.id, '{}'::jsonb) -> 'items') from public.g1_tests t where t.slug = p_slug and t.published
$$;

create function public.g1_admin_student_tests(p_user uuid) returns jsonb language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.g1_is_admin() then raise exception 'Not allowed' using errcode = '42501'; end if;
  return coalesce((select jsonb_agg(x order by x.at desc) from (select t.title, a.submitted_at as at, (a.result->>'score')::numeric as score, (a.result->>'max')::numeric as max, (a.result->>'seconds')::int as seconds
    from public.g1_attempts a join public.g1_tests t on t.id = a.test_id where a.user_id = p_user and a.submitted_at is not null order by a.submitted_at desc limit 100) x), '[]'::jsonb);
end $$;

create table public.g1_events (
  id uuid primary key default gen_random_uuid(),
  title text not null check (length(title) between 3 and 140), title_te text check (length(title_te) <= 200),
  kind text not null check (kind in ('Exam','Last date','Notification','Important day')),
  starts date not null, ends date check (ends >= starts),
  source_name text, source_url text check (source_url ~ '^https://'),
  hidden boolean not null default false, created_at timestamptz not null default now(),
  unique (title, starts), check (kind = 'Important day' or source_url is not null));
create index g1_events_when on public.g1_events (starts);
alter table public.g1_events enable row level security;
revoke all on public.g1_events from public, anon, authenticated;
grant select on public.g1_events to anon, authenticated;
grant insert, update on public.g1_events to authenticated;
create policy g1_events_guest on public.g1_events for select to anon using (not hidden);
create policy g1_events_read on public.g1_events for select to authenticated using (not hidden or (select public.g1_is_admin()));
create policy g1_events_add on public.g1_events for insert to authenticated with check ((select public.g1_is_admin()));
create policy g1_events_edit on public.g1_events for update to authenticated using ((select public.g1_is_admin())) with check ((select public.g1_is_admin()));

-- Headlines of the last week that are about recruitment exams. They keep the publisher's words and link.
create function public.g1_exam_headlines() returns jsonb language sql stable security definer set search_path = '' as $$
  select coalesce(jsonb_agg(x order by x.at desc), '[]'::jsonb) from (select h.id, h.title, h.url, h.published_at as at, f.source from public.g1_headlines h join public.g1_feeds f on f.id = h.feed_id
    where not h.hidden and f.active and h.published_at > now() - interval '7 days'
      and h.title ~* '\y(TGPSC|TSPSC|APPSC|UPSC|SSC (CGL|CHSL|GD|MTS)|TSLPRB|TGPRB|TGTET|TG TET|CTET|DSC|IBPS|RRB|UGC[- ]NET|hall tickets?|admit cards?|job calendar|civil services|group[- ](1|2|3|4|I|II|III|IV) (exam|services|main|prelim|result|post|notification)s?|constable (exam|test|recruitment|results?))\y'
    order by h.published_at desc limit 8) x
$$;
revoke all on function public.g1_make_daily(), public.g1_test_key(text), public.g1_admin_student_tests(uuid), public.g1_exam_headlines() from public, anon, authenticated;
grant execute on function public.g1_test_key(text), public.g1_exam_headlines() to anon, authenticated;
grant execute on function public.g1_admin_student_tests(uuid) to authenticated;

alter table public.g1_progress drop constraint g1_progress_kind_check;
alter table public.g1_progress add constraint g1_progress_kind_check check (kind in ('lesson','bookmark','read','word','day','library','english'));

insert into public.g1_events(title, title_te, kind, starts, ends, source_name, source_url) values
 ('TG TET January 2027 begins', 'టీజీ టెట్ జనవరి 2027 ప్రారంభం', 'Exam', '2027-01-03', '2027-01-15', 'TG TET', 'https://tgtet.aptonline.in/'),
 ('TGPSC technical posts (08/2026): last date to apply', 'TGPSC టెక్నికల్ పోస్టులు (08/2026): దరఖాస్తుకు చివరి తేదీ', 'Last date', '2027-01-20', null, 'TGPSC', 'https://websitenew.tgpsc.gov.in/'),
 ('UPSC Geo-Scientist Prelims', 'UPSC జియో-సైంటిస్ట్ ప్రిలిమ్స్', 'Exam', '2027-01-10', null, 'UPSC calendar 2027', 'https://upsc.gov.in/uploads/2026/06/Calendar-Year-2027-Engl-200526.pdf'),
 ('UPSC Civil Services 2027: notification', 'UPSC సివిల్ సర్వీసెస్ 2027: నోటిఫికేషన్', 'Notification', '2027-01-13', null, 'UPSC calendar 2027', 'https://upsc.gov.in/uploads/2026/06/Calendar-Year-2027-Engl-200526.pdf'),
 ('UPSC Engineering Services Prelims', 'UPSC ఇంజినీరింగ్ సర్వీసెస్ ప్రిలిమ్స్', 'Exam', '2027-01-31', null, 'UPSC calendar 2027', 'https://upsc.gov.in/uploads/2026/06/Calendar-Year-2027-Engl-200526.pdf'),
 ('UPSC Civil Services 2027: last date to apply', 'UPSC సివిల్ సర్వీసెస్ 2027: దరఖాస్తుకు చివరి తేదీ', 'Last date', '2027-02-02', null, 'UPSC calendar 2027', 'https://upsc.gov.in/uploads/2026/06/Calendar-Year-2027-Engl-200526.pdf'),
 ('GATE 2027 begins', 'గేట్ 2027 ప్రారంభం', 'Exam', '2027-02-06', '2027-02-21', 'GATE 2027, IIT Madras', 'https://gate2027.iitm.ac.in/important_dates'),
 ('UPSC CAPF Assistant Commandants: notification', 'UPSC CAPF అసిస్టెంట్ కమాండెంట్స్: నోటిఫికేషన్', 'Notification', '2027-02-17', null, 'UPSC calendar 2027', 'https://upsc.gov.in/uploads/2026/06/Calendar-Year-2027-Engl-200526.pdf'),
 ('UPSC NDA and CDS (I)', 'UPSC ఎన్‌డీఏ, సీడీఎస్ (I)', 'Exam', '2027-04-11', null, 'UPSC calendar 2027', 'https://upsc.gov.in/uploads/2026/06/Calendar-Year-2027-Engl-200526.pdf'),
 ('UPSC Civil Services Prelims', 'UPSC సివిల్ సర్వీసెస్ ప్రిలిమ్స్', 'Exam', '2027-05-23', null, 'UPSC calendar 2027', 'https://upsc.gov.in/uploads/2026/06/Calendar-Year-2027-Engl-200526.pdf'),
 ('UPSC CAPF Assistant Commandants', 'UPSC CAPF అసిస్టెంట్ కమాండెంట్స్', 'Exam', '2027-07-04', null, 'UPSC calendar 2027', 'https://upsc.gov.in/uploads/2026/06/Calendar-Year-2027-Engl-200526.pdf'),
 ('UPSC Civil Services Mains begins', 'UPSC సివిల్ సర్వీసెస్ మెయిన్స్ ప్రారంభం', 'Exam', '2027-08-20', null, 'UPSC calendar 2027', 'https://upsc.gov.in/uploads/2026/06/Calendar-Year-2027-Engl-200526.pdf'),
 ('National Youth Day', 'జాతీయ యువజన దినోత్సవం', 'Important day', '2027-01-12', null, null, null),
 ('National Voters’ Day', 'జాతీయ ఓటర్ల దినోత్సవం', 'Important day', '2027-01-25', null, null, null),
 ('Republic Day', 'గణతంత్ర దినోత్సవం', 'Important day', '2027-01-26', null, null, null),
 ('National Science Day', 'జాతీయ విజ్ఞాన దినోత్సవం', 'Important day', '2027-02-28', null, null, null),
 ('International Women’s Day', 'అంతర్జాతీయ మహిళా దినోత్సవం', 'Important day', '2027-03-08', null, null, null),
 ('World Water Day', 'ప్రపంచ జల దినోత్సవం', 'Important day', '2027-03-22', null, null, null),
 ('World Health Day', 'ప్రపంచ ఆరోగ్య దినోత్సవం', 'Important day', '2027-04-07', null, null, null),
 ('National Panchayati Raj Day', 'జాతీయ పంచాయతీరాజ్ దినోత్సవం', 'Important day', '2027-04-24', null, null, null),
 ('Telangana Formation Day', 'తెలంగాణ అవతరణ దినోత్సవం', 'Important day', '2027-06-02', null, null, null),
 ('World Environment Day', 'ప్రపంచ పర్యావరణ దినోత్సవం', 'Important day', '2027-06-05', null, null, null),
 ('Independence Day', 'స్వాతంత్ర్య దినోత్సవం', 'Important day', '2027-08-15', null, null, null);
