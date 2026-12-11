-- Additive feedback-center hardening and email-only notification queue.
-- Existing feedback tables are reused; no Telegram resource is modified.
create schema if not exists private;
revoke all on schema private from public, anon;
grant usage on schema private to authenticated;

create table if not exists private.feedback_admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table private.feedback_admins enable row level security;
revoke all on private.feedback_admins from public, anon, authenticated;

create or replace function private.is_feedback_admin()
returns boolean
language sql stable security definer
set search_path = pg_catalog, auth, private
as $$
  select exists (
    select 1 from private.feedback_admins a
    where a.user_id = auth.uid()
  );
$$;
revoke all on function private.is_feedback_admin() from public, anon;
grant execute on function private.is_feedback_admin() to authenticated;

-- The allowlist is keyed to the founder's authenticated account, never user-editable metadata.
insert into private.feedback_admins(user_id)
select id from auth.users where lower(email)='founder@buggybrain.in'
on conflict do nothing;

alter table public.feedback_submissions
  add column if not exists client_request_id uuid;
create unique index if not exists feedback_submissions_user_request_unique
  on public.feedback_submissions(user_id, client_request_id)
  where client_request_id is not null;
create index if not exists feedback_submissions_created_desc_idx
  on public.feedback_submissions(created_at desc);
create index if not exists feedback_submissions_category_status_idx
  on public.feedback_submissions(category,status);

-- Admins can manage submissions; normal users retain owner-only read and insert policies.
drop policy if exists feedback_submissions_admin_read on public.feedback_submissions;
create policy feedback_submissions_admin_read on public.feedback_submissions
  for select to authenticated using ((select private.is_feedback_admin()));
drop policy if exists feedback_submissions_admin_update on public.feedback_submissions;
create policy feedback_submissions_admin_update on public.feedback_submissions
  for update to authenticated using ((select private.is_feedback_admin()))
  with check ((select private.is_feedback_admin()));
grant update(status,priority) on public.feedback_submissions to authenticated;

-- Private replies are visible only to admins; users see only public replies for their own ticket.
drop policy if exists feedback_replies_admin_read on public.feedback_replies;
create policy feedback_replies_admin_read on public.feedback_replies
  for select to authenticated using ((select private.is_feedback_admin()));
drop policy if exists feedback_replies_admin_insert on public.feedback_replies;
create policy feedback_replies_admin_insert on public.feedback_replies
  for insert to authenticated with check (
    (select private.is_feedback_admin())
    and sender_role='admin'
    and user_id=(select auth.uid())
  );
grant select,insert on public.feedback_replies to authenticated;

-- Admin-only view of notification queue; users cannot enumerate notification state.
alter table public.feedback_notifications enable row level security;
drop policy if exists feedback_notifications_admin_all on public.feedback_notifications;
create policy feedback_notifications_admin_all on public.feedback_notifications
  for all to authenticated
  using ((select private.is_feedback_admin()))
  with check ((select private.is_feedback_admin()));
grant select,update on public.feedback_notifications to authenticated;

-- Track an in-flight send to prevent two concurrent invocations delivering the same message.
alter table public.feedback_notifications
  drop constraint if exists feedback_notifications_delivery_status_check;
alter table public.feedback_notifications
  add constraint feedback_notifications_delivery_status_check
  check (delivery_status in ('pending','processing','sent','failed'));
create unique index if not exists feedback_email_notification_once
  on public.feedback_notifications(submission_id,channel,event_type);

create or replace function private.enqueue_feedback_email()
returns trigger language plpgsql security definer
set search_path = pg_catalog, public, private
as $$
begin
  insert into public.feedback_notifications(submission_id,channel,event_type,delivery_status)
  values (new.id,'email','new_submission','pending')
  on conflict (submission_id,channel,event_type) do nothing;
  return new;
end;
$$;
revoke all on function private.enqueue_feedback_email() from public, anon, authenticated;
drop trigger if exists feedback_enqueue_email on public.feedback_submissions;
create trigger feedback_enqueue_email
after insert on public.feedback_submissions
for each row execute function private.enqueue_feedback_email();

-- A user's request UUID makes retries idempotent. Existing rows are preserved.

create or replace function public.is_feedback_admin()
returns boolean language sql stable security invoker
set search_path = pg_catalog, private
as $$ select private.is_feedback_admin(); $$;
revoke all on function public.is_feedback_admin() from public, anon;
grant execute on function public.is_feedback_admin() to authenticated;

insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values ('feedback-attachments','feedback-attachments',false,5242880,array['image/jpeg','image/png','image/webp','application/pdf'])
on conflict (id) do update set public=false,file_size_limit=5242880,allowed_mime_types=array['image/jpeg','image/png','image/webp','application/pdf'];
drop policy if exists feedback_attachment_owner_upload on storage.objects;
create policy feedback_attachment_owner_upload on storage.objects
for insert to authenticated with check (
 bucket_id='feedback-attachments'
 and (storage.foldername(name))[1]=(select auth.uid()::text)
);
drop policy if exists feedback_attachment_owner_read on storage.objects;
create policy feedback_attachment_owner_read on storage.objects
for select to authenticated using (
 bucket_id='feedback-attachments'
 and ((storage.foldername(name))[1]=(select auth.uid()::text) or (select private.is_feedback_admin()))
);
drop policy if exists feedback_attachment_owner_delete on storage.objects;
create policy feedback_attachment_owner_delete on storage.objects
for delete to authenticated using (
 bucket_id='feedback-attachments'
 and (storage.foldername(name))[1]=(select auth.uid()::text)
);

create or replace function private.limit_feedback_submissions()
returns trigger language plpgsql security definer
set search_path = pg_catalog, public, private
as $$
declare recent_count integer;
begin
  perform pg_advisory_xact_lock(hashtextextended(new.user_id::text, 0));
  select count(*) into recent_count
    from public.feedback_submissions
   where user_id=new.user_id and created_at > now()-interval '10 minutes';
  if recent_count >= 3 then
    raise exception 'Feedback limit reached. Please wait before submitting again.'
      using errcode='P0001';
  end if;
  return new;
end;
$$;
revoke all on function private.limit_feedback_submissions() from public, anon, authenticated;
drop trigger if exists feedback_submission_rate_limit on public.feedback_submissions;
create trigger feedback_submission_rate_limit
before insert on public.feedback_submissions
for each row execute function private.limit_feedback_submissions();

-- Explicit Data API grants are required in addition to RLS policies.
grant select on public.feedback_submissions to authenticated;
grant insert(user_id,category,subject,description,related_game,attachment_path,contact_email,client_request_id)
  on public.feedback_submissions to authenticated;
grant select,insert on public.feedback_replies to authenticated;
grant select,update on public.feedback_notifications to authenticated;
grant select on public.game_sessions,public.game_results,public.game_answer_events to authenticated;
