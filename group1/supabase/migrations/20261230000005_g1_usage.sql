-- Website usage for the admin dashboard. Additive only.
-- Visits hold a random number made on the visitor's device: no name, email, address or page history.
create table public.g1_visits (
  day date not null, visitor uuid not null, member boolean not null default false,
  primary key (day, visitor)
);
create table public.g1_active_days (
  user_id uuid not null references auth.users(id) on delete cascade, day date not null,
  primary key (user_id, day)
);
create index g1_active_days_day_idx on public.g1_active_days (day);
alter table public.g1_visits enable row level security;
alter table public.g1_active_days enable row level security;
revoke all on public.g1_visits, public.g1_active_days from public, anon, authenticated;

create function public.g1_ping(p_visitor uuid) returns void
language plpgsql security definer set search_path = '' as $$
declare v_uid uuid := auth.uid(); v_day date := (now() at time zone 'Asia/Kolkata')::date;
begin
  if p_visitor is null then return; end if;
  if (select count(*) from public.g1_visits v where v.day = v_day) < 20000 then
    insert into public.g1_visits (day, visitor, member) values (v_day, p_visitor, v_uid is not null)
    on conflict (day, visitor) do update set member = true where excluded.member and not public.g1_visits.member;
  end if;
  if v_uid is not null then insert into public.g1_active_days (user_id, day) values (v_uid, v_day) on conflict do nothing; end if;
  if random() < 0.01 then delete from public.g1_visits v where v.day < v_day - 180; end if;
end $$;

create function public.g1_admin_usage() returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare v_day date := (now() at time zone 'Asia/Kolkata')::date;
begin
  if not public.g1_is_admin() then raise exception 'Admins only' using errcode = '42501'; end if;
  return jsonb_build_object(
    'members', (select count(*) from auth.users),
    'joined_7', (select count(*) from auth.users u where u.created_at > now() - interval '7 days'),
    'signed_in_7', (select count(*) from auth.users u where u.last_sign_in_at > now() - interval '7 days'),
    'active_today', (select count(*) from public.g1_active_days a where a.day = v_day),
    'active_7', (select count(distinct a.user_id) from public.g1_active_days a where a.day > v_day - 7),
    'visitors_today', (select count(*) from public.g1_visits v where v.day = v_day),
    'visitors_7', (select count(distinct v.visitor) from public.g1_visits v where v.day > v_day - 7),
    'visitors_30', (select count(distinct v.visitor) from public.g1_visits v where v.day > v_day - 30),
    'lessons', (select count(*) from public.g1_progress p where p.kind = 'lesson'),
    'days', (select jsonb_agg(jsonb_build_object('day', d::date,
        'visitors', (select count(*) from public.g1_visits v where v.day = d::date),
        'members', (select count(*) from public.g1_active_days a where a.day = d::date)) order by d)
      from generate_series(v_day - 13, v_day, interval '1 day') d));
end $$;

create function public.g1_admin_students(p_search text default '') returns jsonb
language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.g1_is_admin() then raise exception 'Admins only' using errcode = '42501'; end if;
  return coalesce((select jsonb_agg(to_jsonb(s) order by s.created_at desc) from (
    select u.id, u.email, coalesce(nullif(p.display_name, ''), u.raw_user_meta_data->>'full_name', '') as name,
      coalesce(u.raw_app_meta_data->'providers', '[]'::jsonb) as providers,
      u.email_confirmed_at is not null as confirmed, u.created_at, u.last_sign_in_at,
      (select max(a.day) from public.g1_active_days a where a.user_id = u.id) as last_active,
      (select count(*) from public.g1_active_days a where a.user_id = u.id) as active_days,
      (select count(*) from public.g1_progress g where g.user_id = u.id and g.kind = 'lesson') as lessons,
      (select count(*) from public.g1_attempts t where t.user_id = u.id and t.submitted_at is not null) as tests,
      (select round(avg(100 * (t.result->>'score')::numeric / nullif((t.result->>'max')::numeric, 0))) from public.g1_attempts t where t.user_id = u.id and t.submitted_at is not null) as average,
      exists (select 1 from public.g1_admins m where m.user_id = u.id) as admin
    from auth.users u left join public.g1_profiles p on p.user_id = u.id
    where coalesce(p_search, '') = '' or position(lower(p_search) in lower(coalesce(u.email, '') || ' ' || coalesce(p.display_name, '') || ' ' || coalesce(u.raw_user_meta_data->>'full_name', ''))) > 0
    order by u.created_at desc limit 200) s), '[]'::jsonb);
end $$;

revoke all on function public.g1_ping(uuid), public.g1_admin_usage(), public.g1_admin_students(text) from public, anon, authenticated;
grant execute on function public.g1_ping(uuid) to anon, authenticated;
grant execute on function public.g1_admin_usage(), public.g1_admin_students(text) to authenticated;
