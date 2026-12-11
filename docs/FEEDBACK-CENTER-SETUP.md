# BuggyBrain feedback center setup

This feature reuses the existing `feedback_submissions`, `feedback_replies` and `feedback_notifications` tables. It does not modify or invoke Telegram infrastructure.

## Before enabling

1. Review and apply `supabase/migrations/20261212000100_feedback_center_hardening.sql` to the existing Supabase project.
2. Create/sign in to the founder's BuggyBrain Auth account using `founder@buggybrain.in`.
3. If the founder account did not exist when the migration ran, execute this once in the Supabase SQL editor:
   ```sql
   insert into private.feedback_admins(user_id)
   select id from auth.users where lower(email)='founder@buggybrain.in'
   on conflict do nothing;
   ```
4. Deploy `supabase/functions/feedback-email` with JWT verification enabled.
5. Set these Edge Function secrets in Supabase (never in frontend files or GitHub):
   - `ZOHO_SMTP_USER` — the verified Zoho mailbox address, preferably `founder@buggybrain.in`.
   - `ZOHO_SMTP_PASSWORD` — a Zoho app-specific SMTP password.
6. Verify Zoho SMTP is enabled for the mailbox and that the mailbox can send mail.
7. Submit a test ticket and confirm a `feedback_notifications` row moves from `pending` to `sent`. If delivery fails, inspect `last_error` and retry from the founder dashboard.

## Email delivery behavior

- An AFTER INSERT database trigger enqueues one email notification per feedback submission.
- The notification row is committed with the submission; email failure does not delete or roll back the feedback.
- The Edge Function uses a compare-and-set claim and a stale-processing timeout to prevent concurrent duplicate sends.
- A successful SMTP acceptance is recorded as `sent`; failures are recorded as `failed` with a bounded error message.
- Founder dashboard retries are safe. Do not manually mark a message `sent`.

## Admin security

- Founder access is stored in `private.feedback_admins`, not user-editable metadata.
- The private schema and allowlist table are not exposed through the public Data API.
- Normal users can only read their own submissions and public replies.
- Internal replies are visible only to allowlisted admins.
- Attachments remain in the private `feedback-attachments` bucket and are served using short-lived signed URLs.

## Current limitations

- The mailer is configured for Zoho India SMTP (`smtp.zoho.in:465`). Confirm this host for the mailbox's Zoho data center before deploying.
- The function supports manual retry from the admin dashboard; a scheduled automatic retry worker is not configured in this phase.
- The existing app's guest gameplay is not yet connected to authoritative Supabase session creation and per-question event recording. Game History therefore only has a summary source when server-backed game results already exist.
