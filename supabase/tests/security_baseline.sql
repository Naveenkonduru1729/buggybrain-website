-- Run after applying 20261210110000_security_baseline.sql in a non-production test database.
-- This script is read-only and raises an exception if the expected security boundary is absent.
DO $$
DECLARE
  t text;
BEGIN
  IF NOT (SELECT relrowsecurity FROM pg_class WHERE oid='public.leaderboard_scores'::regclass) THEN
    RAISE EXCEPTION 'leaderboard_scores must have RLS enabled';
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname='public' AND tablename='leaderboard_scores'
      AND policyname='leaderboard_scores_public_read'
      AND cmd='SELECT' AND roles @> ARRAY['authenticated']::name[]
  ) THEN
    RAISE EXCEPTION 'Missing authenticated public leaderboard read policy';
  END IF;

  IF NOT has_table_privilege('authenticated','public.leaderboard_scores','SELECT')
     OR has_table_privilege('authenticated','public.leaderboard_scores','INSERT')
     OR has_table_privilege('authenticated','public.leaderboard_scores','UPDATE')
     OR has_table_privilege('authenticated','public.leaderboard_scores','DELETE') THEN
    RAISE EXCEPTION 'Leaderboard grants are not read-only for authenticated users';
  END IF;

  IF has_table_privilege('anon','public.leaderboard_scores','SELECT') THEN
    RAISE EXCEPTION 'Anonymous users must not read leaderboard scores directly';
  END IF;

  FOREACH t IN ARRAY ARRAY['abuse_flags','match_private_state','rate_limits'] LOOP
    IF NOT (SELECT relrowsecurity FROM pg_class WHERE oid=format('public.%I',t)::regclass) THEN
      RAISE EXCEPTION 'RLS must remain enabled on public.%', t;
    END IF;
    IF has_table_privilege('anon',format('public.%I',t),'SELECT')
       OR has_table_privilege('authenticated',format('public.%I',t),'SELECT')
       OR has_table_privilege('authenticated',format('public.%I',t),'INSERT')
       OR has_table_privilege('authenticated',format('public.%I',t),'UPDATE')
       OR has_table_privilege('authenticated',format('public.%I',t),'DELETE') THEN
      RAISE EXCEPTION 'Client role has unexpected privileges on public.%', t;
    END IF;
    IF EXISTS (
      SELECT 1 FROM pg_policies
      WHERE schemaname='public' AND tablename=t
        AND roles && ARRAY['anon','authenticated']::name[]
    ) THEN
      RAISE EXCEPTION 'Client-facing policy unexpectedly exists on server-only table public.%', t;
    END IF;
  END LOOP;

  IF (SELECT prosecdef FROM pg_proc WHERE oid='public.get_leaderboard(text,text,integer)'::regprocedure) THEN
    RAISE EXCEPTION 'get_leaderboard must be SECURITY INVOKER';
  END IF;

  IF NOT has_function_privilege('authenticated','public.get_leaderboard(text,text,integer)','EXECUTE')
     OR has_function_privilege('anon','public.get_leaderboard(text,text,integer)','EXECUTE') THEN
    RAISE EXCEPTION 'get_leaderboard execute grants are incorrect';
  END IF;
END
$$;

SELECT 'BuggyBrain V1.3 security baseline checks passed.' AS result;
