-- Consolidate owner/admin feedback policies to avoid multiple permissive policy scans.
drop policy if exists feedback_submissions_admin_read on public.feedback_submissions;
drop policy if exists feedback_submissions_select_own on public.feedback_submissions;
create policy feedback_submissions_select_owner_or_admin on public.feedback_submissions
for select to authenticated
using (user_id=(select auth.uid()) or (select private.is_feedback_admin()));

drop policy if exists feedback_replies_admin_read on public.feedback_replies;
drop policy if exists feedback_replies_select_own_public on public.feedback_replies;
create policy feedback_replies_select_owner_public_or_admin on public.feedback_replies
for select to authenticated
using (
  (select private.is_feedback_admin())
  or (
    is_internal=false
    and exists (
      select 1 from public.feedback_submissions s
      where s.id=feedback_replies.submission_id and s.user_id=(select auth.uid())
    )
  )
);

drop policy if exists feedback_replies_admin_insert on public.feedback_replies;
drop policy if exists feedback_replies_insert_own on public.feedback_replies;
create policy feedback_replies_insert_owner_or_admin on public.feedback_replies
for insert to authenticated
with check (
  (
    (select private.is_feedback_admin())
    and sender_role='admin'
    and user_id=(select auth.uid())
  )
  or (
    sender_role='user'
    and is_internal=false
    and user_id=(select auth.uid())
    and exists (
      select 1 from public.feedback_submissions s
      where s.id=feedback_replies.submission_id and s.user_id=(select auth.uid())
    )
  )
);
