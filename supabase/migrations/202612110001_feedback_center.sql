-- BuggyBrain Feedback & Suggestions Center
-- Apply this migration to the intended development Supabase environment before enabling UI access.
-- Admin membership is managed in a non-exposed schema; no user-editable JWT metadata grants admin.

create table if not exists public.feedback_submissions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  category text not null check (category in (
    'New Game Suggestion','Existing Game Improvement','Bug Report',
    'UI/UX Improvement','Feature Request','Performance Issue','General Feedback'
  )),
  subject text not null check (char_length(btrim(subject)) between 5 and 120),
  description text not null check (char_length(btrim(description)) between 20 and 5000),
  related_game text null check (related_game is null or char_length(related_game) <= 100),
  attachment_path text null check (attachment_path is null or char_length(attachment_path) <= 500),
  status text not null default 'Submitted' check (status in (
    'Submitted','Under Review','Planned','In Progress','Completed','Declined'
  )),
  public_response text null check (public_response is null or char_length(public_response) <= 4000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists feedback_submissions_user_created_idx
  on public.feedback_submissions(user_id, created_at desc);
create index if not exists feedback_submissions_status_created_idx
  on public.feedback_submissions(status, created_at desc);
create index if not exists feedback_submissions_category_idx
  on public.feedback_submissions(category);

create schema if not exists private;
grant usage on schema private to authenticated;

create table if not exists private.feedback_admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  granted_at timestamptz not null default now()
);
alter table private.feedback_admins enable row level security;
revoke all on private.feedback_admins from public, anon, authenticated;

create table if not exists private.feedback_admin_notes (
  feedback_id uuid primary key references public.feedback_submissions(id) on delete cascade,
  admin_notes text null check (admin_notes is null or char_length(admin_notes) <= 4000),
  updated_at timestamptz not null default now()
);
alter table private.feedback_admin_notes enable row level security;
revoke all on private.feedback_admin_notes from public, anon, authenticated;

alter table public.feedback_submissions enable row level security;
revoke all on public.feedback_submissions from anon, authenticated;
grant select (id,user_id,category,subject,description,related_game,attachment_path,status,public_response,created_at,updated_at)
  on public.feedback_submissions to authenticated;
grant insert (user_id,category,subject,description,related_game,attachment_path)
  on public.feedback_submissions to authenticated;

create or replace function private.is_feedback_admin()
returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from private.feedback_admins a where a.user_id = (select auth.uid())
  )
$$;
revoke all on function private.is_feedback_admin() from public, anon;
grant execute on function private.is_feedback_admin() to authenticated;

create or replace function public.is_feedback_admin()
returns boolean language sql stable security invoker set search_path = ''
as $$ select private.is_feedback_admin() $$;
revoke all on function public.is_feedback_admin() from public, anon;
grant execute on function public.is_feedback_admin() to authenticated;

-- One-time founder bootstrap: only the pre-verified founder email may claim admin.
-- The database checks auth.users.email directly and requires a confirmed email.
create or replace function public.claim_feedback_admin()
returns boolean language plpgsql security definer set search_path = ''
as $$
declare v_uid uuid := auth.uid();
begin
  if v_uid is null or not exists (
    select 1 from auth.users u
    where u.id = v_uid
      and lower(u.email) = 'naveenkonduru1729@gmail.com'
      and u.email_confirmed_at is not null
  ) then
    raise exception 'Not eligible for administrator access' using errcode = '42501';
  end if;
  insert into private.feedback_admins(user_id) values (v_uid)
  on conflict (user_id) do nothing;
  return true;
end
$$;
revoke all on function public.claim_feedback_admin() from public, anon;
grant execute on function public.claim_feedback_admin() to authenticated;

drop policy if exists feedback_owner_select on public.feedback_submissions;
create policy feedback_owner_select on public.feedback_submissions
for select to authenticated
using ((select auth.uid()) = user_id or (select private.is_feedback_admin()));

drop policy if exists feedback_owner_insert on public.feedback_submissions;
create policy feedback_owner_insert on public.feedback_submissions
for insert to authenticated
with check (
  (select auth.uid()) = user_id
  and status = 'Submitted'
  and public_response is null
  and created_at <= now() + interval '1 minute'
);

create or replace function public.set_feedback_updated_at()
returns trigger language plpgsql set search_path = ''
as $$ begin new.updated_at = now(); return new; end $$;
drop trigger if exists feedback_updated_at on public.feedback_submissions;
create trigger feedback_updated_at before update on public.feedback_submissions
for each row execute function public.set_feedback_updated_at();

create or replace function public.admin_list_feedback()
returns jsonb language plpgsql security definer set search_path = ''
as $$
declare v_result jsonb;
begin
  if not private.is_feedback_admin() then
    raise exception 'Administrator access required' using errcode = '42501';
  end if;
  select coalesce(jsonb_agg(jsonb_build_object(
    'id', f.id, 'user_id', f.user_id, 'category', f.category,
    'subject', f.subject, 'description', f.description,
    'related_game', f.related_game, 'attachment_path', f.attachment_path,
    'status', f.status, 'public_response', f.public_response,
    'admin_notes', n.admin_notes, 'created_at', f.created_at, 'updated_at', f.updated_at
  ) order by f.created_at desc), '[]'::jsonb)
  into v_result
  from public.feedback_submissions f
  left join private.feedback_admin_notes n on n.feedback_id = f.id;
  return v_result;
end
$$;
revoke all on function public.admin_list_feedback() from public, anon;
grant execute on function public.admin_list_feedback() to authenticated;

create or replace function public.admin_update_feedback(
  p_feedback_id uuid,
  p_status text,
  p_admin_notes text,
  p_public_response text
) returns boolean language plpgsql security definer set search_path = ''
as $$
begin
  if not private.is_feedback_admin() then
    raise exception 'Administrator access required' using errcode = '42501';
  end if;
  if p_status not in ('Submitted','Under Review','Planned','In Progress','Completed','Declined') then
    raise exception 'Invalid feedback status' using errcode = '22023';
  end if;
  update public.feedback_submissions
     set status = p_status, public_response = nullif(p_public_response,''), updated_at = now()
   where id = p_feedback_id;
  if not found then return false; end if;
  insert into private.feedback_admin_notes(feedback_id,admin_notes,updated_at)
  values (p_feedback_id,nullif(p_admin_notes,''),now())
  on conflict (feedback_id) do update set admin_notes = excluded.admin_notes, updated_at = now();
  return true;
end
$$;
revoke all on function public.admin_update_feedback(uuid,text,text,text) from public, anon;
grant execute on function public.admin_update_feedback(uuid,text,text,text) to authenticated;

-- Database-level duplicate and rate protection. Per-user advisory lock serializes duplicate checks.
create or replace function public.guard_feedback_insert()
returns trigger language plpgsql security invoker set search_path = ''
as $$
begin
  perform pg_advisory_xact_lock(hashtextextended(new.user_id::text, 0));
  if exists (
    select 1 from public.feedback_submissions f
    where f.user_id = new.user_id
      and lower(btrim(f.subject)) = lower(btrim(new.subject))
      and f.description = btrim(new.description)
      and f.created_at > now() - interval '2 minutes'
  ) then
    raise exception 'Duplicate feedback submission' using errcode = '23505';
  end if;
  if not public.check_rate_limit(new.user_id, 'feedback_submission', 5, 3600) then
    raise exception 'Feedback rate limit reached. Try again later.' using errcode = 'P0001';
  end if;
  return new;
end
$$;
drop trigger if exists feedback_guard_insert on public.feedback_submissions;
create trigger feedback_guard_insert before insert on public.feedback_submissions
for each row execute function public.guard_feedback_insert();

-- Private attachment bucket: no public URL; 5 MB; allow-list only.
insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types)
values ('feedback-attachments','feedback-attachments',false,5242880,
  array['image/jpeg','image/png','image/webp','application/pdf'])
on conflict (id) do update set
  public = false, file_size_limit = 5242880,
  allowed_mime_types = array['image/jpeg','image/png','image/webp','application/pdf'];

drop policy if exists feedback_attachment_upload on storage.objects;
create policy feedback_attachment_upload on storage.objects
for insert to authenticated
with check (
  bucket_id = 'feedback-attachments'
  and (storage.foldername(name))[1] = (select auth.uid())::text
);

drop policy if exists feedback_attachment_read on storage.objects;
create policy feedback_attachment_read on storage.objects
for select to authenticated
using (
  bucket_id = 'feedback-attachments'
  and ((storage.foldername(name))[1] = (select auth.uid())::text
       or (select private.is_feedback_admin()))
);

-- In-app founder notification using existing notifications table; no paid provider required.
create or replace function public.notify_feedback_admins()
returns trigger language plpgsql security definer set search_path = ''
as $$
begin
  insert into public.notifications(user_id,type,payload)
  select a.user_id, 'feedback_submitted',
    jsonb_build_object('feedback_id',new.id,'category',new.category,'subject',new.subject,'created_at',new.created_at)
  from private.feedback_admins a;
  return new;
end
$$;
revoke all on function public.notify_feedback_admins() from public, anon, authenticated;
drop trigger if exists feedback_notify_admins on public.feedback_submissions;
create trigger feedback_notify_admins after insert on public.feedback_submissions
for each row execute function public.notify_feedback_admins();
