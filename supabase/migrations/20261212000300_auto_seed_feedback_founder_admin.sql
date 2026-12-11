-- Automatically grant feedback-admin access only when the verified founder mailbox
-- creates or updates its Supabase Auth identity. Authorization is not based on user metadata.
create or replace function private.seed_feedback_founder_admin()
returns trigger language plpgsql security definer
set search_path=pg_catalog,private
as $$
begin
 if lower(coalesce(new.email,''))='founder@buggybrain.in' then
  insert into private.feedback_admins(user_id) values(new.id) on conflict do nothing;
 end if;
 return new;
end;
$$;
revoke all on function private.seed_feedback_founder_admin() from public,anon,authenticated;
drop trigger if exists seed_buggybrain_feedback_founder_admin on auth.users;
create trigger seed_buggybrain_feedback_founder_admin
after insert or update of email on auth.users
for each row execute function private.seed_feedback_founder_admin();
