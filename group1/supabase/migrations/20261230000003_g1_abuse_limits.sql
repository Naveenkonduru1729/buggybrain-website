-- Limits that stop one account from filling the database.
create function public.g1_limit_rows() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if tg_table_name = 'g1_attempts' then
    if (select count(*) from public.g1_attempts a where a.user_id = new.user_id and a.started_at > now() - interval '1 day') >= 30 then
      raise exception 'You have reached the limit of 30 tests in a day. Try again tomorrow.' using errcode = '22023';
    end if;
  elsif not exists (select 1 from public.g1_progress p where p.user_id = new.user_id and p.kind = new.kind and p.ref = new.ref)
    and (select count(*) from public.g1_progress p where p.user_id = new.user_id) >= 3000 then
    raise exception 'Your saved list is full. Remove some items first.' using errcode = '22023';
  end if;
  return new;
end $$;
revoke all on function public.g1_limit_rows() from public, anon, authenticated;
create trigger g1_attempts_limit before insert on public.g1_attempts for each row execute function public.g1_limit_rows();
create trigger g1_progress_limit before insert on public.g1_progress for each row execute function public.g1_limit_rows();
