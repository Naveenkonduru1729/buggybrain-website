-- Up to 20 newest headlines from each topic, so a busy topic cannot crowd out the others.
create or replace function public.g1_latest_headlines(p_limit integer default 40) returns jsonb language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('checked', (select max(last_ok) from public.g1_feeds),
    'items', coalesce((select jsonb_agg(to_jsonb(x) - 'place' order by x.at desc) from (
      select h.id, h.title, h.url, h.published_at as at, f.source, f.region, f.official,
        row_number() over (partition by f.region order by h.published_at desc) as place
      from public.g1_headlines h join public.g1_feeds f on f.id = h.feed_id where not h.hidden and f.active) x
      where x.place <= least(greatest(p_limit, 1), 20)), '[]'::jsonb))
$$;
