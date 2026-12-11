-- BuggyBrain Feedback Center
create table if not exists public.feedback_admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.feedback_admins enable row level security;
revoke all on public.feedback_admins from anon, authenticated;
create or replace function public.is_feedback_admin()
returns boolean language sql stable security definer
set search_path = '' as $$
  select exists (select 1 from public.feedback_admins a where a.user_id = (select auth.uid()));
$$;
revoke all on function public.is_feedback_admin() from public;
grant execute on function public.is_feedback_admin() to authenticated;

create table if not exists public.feedback_submissions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  category text not null check (category in ('New Game Suggestion','Existing Game Improvement','Bug Report','UI/UX Improvement','Feature Request','Performance Issue','General Feedback')),
  subject text not null check (char_length(subject) between 5 and 120),
  description text not null check (char_length(description) between 20 and 5000),
  related_game text check (related_game is null or char_length(related_game) <= 100),
  contact_email text check (contact_email is null or char_length(contact_email) <= 254),
  attachment_path text check (attachment_path is null or char_length(attachment_path) <= 500),
  status text not null default 'Submitted' check (status in ('Submitted','Under Review','Planned','In Progress','Completed','Declined')),
  admin_notes text,
  public_response text check (public_response is null or char_length(public_response) <= 3000),
  idempotency_key uuid not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, idempotency_key)
);
create index if not exists feedback_submissions_user_created_idx on public.feedback_submissions(user_id, created_at desc);
create index if not exists feedback_submissions_status_created_idx on public.feedback_submissions(status, created_at desc);
create index if not exists feedback_submissions_category_idx on public.feedback_submissions(category);
alter table public.feedback_submissions enable row level security;
revoke all on public.feedback_submissions from anon, authenticated;
grant insert (user_id, category, subject, description, related_game, contact_email, attachment_path, idempotency_key) on public.feedback_submissions to authenticated;
grant select (id, user_id, category, subject, description, related_game, contact_email, attachment_path, status, public_response, created_at, updated_at) on public.feedback_submissions to authenticated;
create policy "feedback owners read own" on public.feedback_submissions for select to authenticated using (user_id = (select auth.uid()));
create policy "feedback owners submit own" on public.feedback_submissions for insert to authenticated with check (user_id = (select auth.uid()));
create policy "feedback admins read all" on public.feedback_submissions for select to authenticated using (public.is_feedback_admin());

create or replace function public.feedback_touch_updated_at()
returns trigger language plpgsql set search_path = '' as $$
begin new.updated_at = now(); return new; end;
$$;
drop trigger if exists feedback_touch_updated_at on public.feedback_submissions;
create trigger feedback_touch_updated_at before update on public.feedback_submissions
for each row execute function public.feedback_touch_updated_at();

create or replace function public.feedback_rate_limit()
returns trigger language plpgsql security definer set search_path = '' as $$
declare recent_count integer;
begin
  perform pg_advisory_xact_lock(hashtextextended(new.user_id::text, 0));
  select count(*) into recent_count from public.feedback_submissions
   where user_id = new.user_id and created_at > now() - interval '10 minutes';
  if recent_count >= 3 then raise exception 'Feedback limit reached. Please try again in a few minutes.' using errcode = 'P0001'; end if;
  return new;
end;
$$;
drop trigger if exists feedback_rate_limit on public.feedback_submissions;
create trigger feedback_rate_limit before insert on public.feedback_submissions
for each row execute function public.feedback_rate_limit();

create or replace function public.admin_list_feedback(
  p_search text default null, p_category text default null, p_status text default null, p_sort text default 'newest'
)
returns setof jsonb language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.is_feedback_admin() then raise exception 'Not authorized' using errcode = '42501'; end if;
  return query
  select to_jsonb(f) from public.feedback_submissions f
  where (p_search is null or f.subject ilike '%'||p_search||'%' or f.description ilike '%'||p_search||'%')
    and (p_category is null or f.category = p_category)
    and (p_status is null or f.status = p_status)
  order by case when p_sort = 'oldest' then f.created_at end asc,
           case when p_sort <> 'oldest' then f.created_at end desc;
end;
$$;
revoke all on function public.admin_list_feedback(text,text,text,text) from public;
grant execute on function public.admin_list_feedback(text,text,text,text) to authenticated;

create or replace function public.admin_update_feedback(
  p_id uuid, p_status text, p_admin_notes text default null, p_public_response text default null
)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if not public.is_feedback_admin() then raise exception 'Not authorized' using errcode = '42501'; end if;
  if p_status not in ('Submitted','Under Review','Planned','In Progress','Completed','Declined') then raise exception 'Invalid status'; end if;
  if p_admin_notes is not null and char_length(p_admin_notes) > 5000 then raise exception 'Internal note too long'; end if;
  if p_public_response is not null and char_length(p_public_response) > 3000 then raise exception 'Public response too long'; end if;
  update public.feedback_submissions set status=p_status,
    admin_notes=coalesce(p_admin_notes,admin_notes),
    public_response=coalesce(p_public_response,public_response)
  where id=p_id;
  if not found then raise exception 'Feedback not found'; end if;
end;
$$;
revoke all on function public.admin_update_feedback(uuid,text,text,text) from public;
grant execute on function public.admin_update_feedback(uuid,text,text,text) to authenticated;

insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types)
values ('feedback-attachments','feedback-attachments',false,5242880,array['image/jpeg','image/png','image/webp','application/pdf'])
on conflict (id) do update set public=false,file_size_limit=5242880,allowed_mime_types=array['image/jpeg','image/png','image/webp','application/pdf'];
create policy "feedback attachment owner upload" on storage.objects for insert to authenticated
with check (bucket_id='feedback-attachments' and (storage.foldername(name))[1]=(select auth.uid()::text));
create policy "feedback attachment owner read" on storage.objects for select to authenticated
using (bucket_id='feedback-attachments' and ((storage.foldername(name))[1]=(select auth.uid()::text) or public.is_feedback_admin()));
create policy "feedback attachment owner delete" on storage.objects for delete to authenticated
using (bucket_id='feedback-attachments' and (storage.foldername(name))[1]=(select auth.uid()::text));

-- One-time bootstrap: grant dashboard access to the verified founder account, if it already exists.
insert into public.feedback_admins(user_id)
select id from auth.users where lower(email)='founder@buggybrain.in'
on conflict do nothing;
