# BuggyBrain V1.3 — Master Architecture & Backend Readiness

**Owner:** Founder approval — Naveen Konduru  
**Status:** Approved architecture; implementation proceeds through reviewable development branches.

## Binding architecture

- **Primary backend:** Supabase only (Auth, PostgreSQL, RLS, Realtime, Storage when needed, Edge Functions).
- **No Firebase:** Do not add Firebase as a second primary backend.
- **Multiplayer:** Both live real-time and asynchronous turn-based modes are required.
- **Registration:** Email/password plus Google OAuth; additional OAuth providers only when useful and supported.
- **Free-first product:** Core games, XP, achievements and difficulty progression remain free. No paid XP, paid unlocks or mandatory subscription. Do not upgrade infrastructure or incur charges without founder approval.
- **Trust boundary:** Browser-submitted scores, XP, turns and match outcomes are untrusted. Trusted server-side operations validate game state and award XP idempotently.
- **Production safety:** Develop and test on feature branches. Do not deploy to the production Worker or change production DNS/custom-domain routing without explicit founder approval.

## Existing infrastructure verified

- Supabase organization: `BuggyBrain`.
- Supabase project: `buggybrain` (`vceyadiklpzxuwdpvjhq`), Mumbai (`ap-south-1`), Free plan, active/healthy.
- Existing schema includes profiles, game sessions/results, XP transactions, achievements, difficulty progression, training history, friendships, rooms, matches, moves, match results, notifications, leaderboard scores, daily challenges, abuse flags and rate limits.
- Existing RLS is enabled on inspected public tables.
- GitHub repository: `Naveenkonduru1729/buggybrain-website`.
- V1.2 stores progress in browser localStorage and does not yet provide account-based cloud sync.
- Cloudflare zone `buggybrain.in` is active. Existing production Worker is `buggybrain-website`; preview Worker exists separately.

## Security baseline

- `profiles`, `game_results`, `game_sessions`, `xp_transactions`, player stats and progression are not client-writable by default.
- `abuse_flags`, `match_private_state` and `rate_limits` are service-role-only tables; RLS intentionally has no client policies.
- `leaderboard_scores` is readable only for authenticated users and only for profiles that are public and opted into leaderboards. All writes remain server-owned.
- `get_leaderboard` must run as SECURITY INVOKER so its results are constrained by table grants and RLS.
- Never expose a Supabase service-role key in browser code, repository files, build logs or client configuration.

## Authentication rollout requirements

1. Configure Supabase Auth site URL and exact redirect allow-list for the production origin and approved preview origin(s).
2. Enable email/password and email verification; verify recovery flow and secure session persistence.
3. Configure Google OAuth only after the founder supplies/creates the Google OAuth client credentials and the redirect URI is registered with Google.
4. Create/verify profile rows from trusted auth lifecycle logic; enforce unique usernames and safe profile updates.
5. Implement account deletion through a trusted server-side operation and document data-retention behavior.
6. Add privacy controls for profile visibility, leaderboard opt-in and friend/match invitations.
7. Add browser Supabase client using only the project URL and publishable key. The publishable key is public by design; service-role keys are never public.

## Server-authoritative game progression

- Edge Functions or tightly scoped database RPCs validate completed rounds and match state.
- XP awards use unique idempotency keys and database constraints to prevent duplicate awards.
- Client-provided score/XP totals are never accepted as authoritative.
- Difficulty unlocks combine verified performance with XP/achievement requirements. No paid unlocks.
- Match operations verify participant membership, expected turn, turn number/state version, deadline and game-specific legal moves.
- Realtime broadcasts only authorized room/match state; private state stays server-side.
- Rate limits and abuse flags are written by trusted server operations.

## Delivery sequence

1. Audit and baseline existing schema (complete).
2. Apply reviewed security migration to a non-production Supabase branch or approved test project.
3. Test RLS as anon, authenticated owner, another authenticated user and service role.
4. Implement email/password auth and profile lifecycle.
5. Configure and test Google OAuth after credentials are supplied.
6. Persist sessions, results, XP, achievements and difficulty progression.
7. Implement individual games with server-verified completion.
8. Implement turn-based multiplayer.
9. Implement real-time multiplayer and authorized Realtime subscriptions.
10. Add cognitive performance analytics with privacy controls.
11. Run security, abuse, mobile, accessibility and load tests.
12. Deploy a preview, obtain founder approval, then separately approve production release.

## Founder approvals still needed

- Google OAuth client ID/secret and Google Cloud OAuth app setup.
- Exact production and preview redirect URLs.
- Approval before applying migrations to the existing production Supabase project.
- Approval before any paid infrastructure change.
- Approval before production Worker deployment or DNS/routing changes.
