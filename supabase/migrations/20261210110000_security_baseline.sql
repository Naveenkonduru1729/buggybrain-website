-- BuggyBrain V1.3: least-privilege database baseline.
-- This migration is intentionally reviewed in GitHub before application to Supabase.
-- Client roles may read only opted-in public leaderboard scores. All writes remain server-owned.

-- Internal security and matchmaking state is service-role only. RLS remains enabled
-- with no client policies, so anon/authenticated requests are denied by default.
REVOKE ALL PRIVILEGES ON TABLE
  public.abuse_flags,
  public.match_private_state,
  public.rate_limits
FROM PUBLIC, anon, authenticated;

GRANT ALL PRIVILEGES ON TABLE
  public.abuse_flags,
  public.match_private_state,
  public.rate_limits
TO service_role;

-- Leaderboard scores are readable only when the profile owner explicitly opts in
-- AND their profile visibility is public. Clients cannot insert/update/delete scores.
REVOKE ALL PRIVILEGES ON TABLE public.leaderboard_scores
FROM PUBLIC, anon, authenticated;

GRANT SELECT ON TABLE public.leaderboard_scores TO authenticated;
GRANT ALL PRIVILEGES ON TABLE public.leaderboard_scores TO service_role;

DROP POLICY IF EXISTS leaderboard_scores_public_read ON public.leaderboard_scores;
CREATE POLICY leaderboard_scores_public_read
  ON public.leaderboard_scores
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1
      FROM public.profiles AS p
      WHERE p.id = leaderboard_scores.user_id
        AND p.show_on_leaderboards IS TRUE
        AND p.profile_visibility = 'public'::public.profile_visibility
    )
  );

-- SECURITY INVOKER means the RPC is constrained by the caller's table grants and RLS.
CREATE OR REPLACE FUNCTION public.get_leaderboard(
  p_period text DEFAULT 'weekly',
  p_game_id text DEFAULT 'overall',
  p_limit integer DEFAULT 50
)
RETURNS TABLE(
  rank bigint,
  username text,
  display_name text,
  avatar_path text,
  score bigint
)
LANGUAGE sql
STABLE
SECURITY INVOKER
SET search_path TO ''
AS $function$
  SELECT
    rank() OVER (ORDER BY s.score DESC),
    p.username,
    p.display_name,
    p.avatar_path,
    s.score
  FROM public.leaderboard_scores AS s
  JOIN public.profiles AS p ON p.id = s.user_id
  WHERE p_period IN ('weekly', 'all_time')
    AND p.show_on_leaderboards IS TRUE
    AND p.profile_visibility = 'public'::public.profile_visibility
    AND s.period_type = p_period
    AND s.game_id = p_game_id
    AND s.period_start = CASE
      WHEN p_period = 'weekly'
        THEN date_trunc('week', now())::date
      ELSE date '1970-01-01'
    END
  ORDER BY s.score DESC
  LIMIT LEAST(GREATEST(COALESCE(p_limit, 50), 1), 100)
$function$;

REVOKE ALL PRIVILEGES ON FUNCTION public.get_leaderboard(text, text, integer)
FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_leaderboard(text, text, integer)
TO authenticated, service_role;

COMMENT ON TABLE public.abuse_flags IS
  'Server-only abuse and integrity records. RLS intentionally has no client policies; use trusted server-side operations.';
COMMENT ON TABLE public.match_private_state IS
  'Server-only private match state. Never expose through direct client table access.';
COMMENT ON TABLE public.rate_limits IS
  'Server-only rate-limit counters. Clients must not read or mutate these records.';
COMMENT ON TABLE public.leaderboard_scores IS
  'Client SELECT is limited by RLS to public profiles that opted into leaderboards. All score writes are server-owned.';
COMMENT ON FUNCTION public.get_leaderboard(text, text, integer) IS
  'Authenticated read-only leaderboard RPC. SECURITY INVOKER enforces leaderboard_scores RLS and public profile opt-in.';
