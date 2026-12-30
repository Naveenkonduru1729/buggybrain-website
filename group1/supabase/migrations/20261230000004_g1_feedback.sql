-- Feedback and mistake reports from the site. Additive only; the games app's feedback tables are not touched.
create table public.g1_feedback (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('Mistake', 'Problem', 'Idea', 'Other')),
  message text not null check (char_length(message) between 5 and 2000),
  about text not null default '' check (char_length(about) <= 300),
  reply_to text check (reply_to is null or (char_length(reply_to) <= 200 and reply_to ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$')),
  user_id uuid references auth.users(id) on delete set null,
  status text not null default 'new' check (status in ('new', 'done')),
  created_at timestamptz not null default now()
);
create index g1_feedback_created_idx on public.g1_feedback (created_at desc);
create index g1_feedback_user_idx on public.g1_feedback (user_id);
alter table public.g1_feedback enable row level security;
revoke all on public.g1_feedback from public, anon, authenticated;
grant select on public.g1_feedback to authenticated;
grant update (status) on public.g1_feedback to authenticated;
create policy g1_feedback_admin_read on public.g1_feedback for select to authenticated using ((select public.g1_is_admin()));
create policy g1_feedback_admin_edit on public.g1_feedback for update to authenticated using ((select public.g1_is_admin())) with check ((select public.g1_is_admin()));

create function public.g1_send_feedback(p_kind text, p_message text, p_about text default '', p_reply_to text default null) returns void
language plpgsql security definer set search_path = '' as $$
declare v_uid uuid := auth.uid();
begin
  if v_uid is not null and (select count(*) from public.g1_feedback f where f.user_id = v_uid and f.created_at > now() - interval '1 day') >= 20 then
    raise exception 'You have sent many messages today. Please try again tomorrow.' using errcode = '22023';
  end if;
  if (select count(*) from public.g1_feedback f where f.created_at > now() - interval '1 day') >= 500 then
    raise exception 'We cannot take more messages today. Please use email instead.' using errcode = '22023';
  end if;
  insert into public.g1_feedback (kind, message, about, reply_to, user_id)
  values (p_kind, btrim(p_message), left(coalesce(p_about, ''), 300), nullif(btrim(coalesce(p_reply_to, '')), ''), v_uid);
end $$;
revoke all on function public.g1_send_feedback(text, text, text, text) from public, anon, authenticated;
grant execute on function public.g1_send_feedback(text, text, text, text) to anon, authenticated;
