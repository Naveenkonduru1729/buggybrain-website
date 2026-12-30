-- The student's name: taken from Google the first time, then theirs to change. A name they saved or cleared is never replaced.
create function public.g1_my_name() returns text
language plpgsql security definer set search_path = '' as $$
declare v_uid uuid := auth.uid(); v_name text;
begin
  if v_uid is null then return ''; end if;
  select p.display_name into v_name from public.g1_profiles p where p.user_id = v_uid;
  if v_name is not null then return v_name; end if;
  select nullif(left(btrim(coalesce(u.raw_user_meta_data->>'full_name', u.raw_user_meta_data->>'name', '')), 80), '') into v_name from auth.users u where u.id = v_uid;
  insert into public.g1_profiles (user_id, display_name) values (v_uid, v_name)
  on conflict (user_id) do update set display_name = excluded.display_name where public.g1_profiles.display_name is null;
  return coalesce(v_name, '');
end $$;
revoke all on function public.g1_my_name() from public, anon, authenticated;
grant execute on function public.g1_my_name() to authenticated;
