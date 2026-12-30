-- Automatic headlines. The database asks trusted RSS feeds for new items and keeps only the headline, link and time.
-- Nothing is rewritten. Explained articles still need an editor's approval (g1_updates).
create table public.g1_feeds (
  id text primary key, source text not null, region text not null, official boolean not null default false,
  url text not null check (url like 'https://%'), link_prefix text not null, keep text, skip text,
  active boolean not null default true, request_id bigint, asked_at timestamptz, last_ok timestamptz, last_error text
);
create table public.g1_headlines (
  id bigint generated always as identity primary key,
  feed_id text not null references public.g1_feeds(id) on delete cascade,
  title text not null check (char_length(title) between 8 and 300),
  url text not null unique check (url like 'https://%' and char_length(url) <= 600),
  published_at timestamptz not null, hidden boolean not null default false,
  added_at timestamptz not null default now()
);
create index g1_headlines_time_idx on public.g1_headlines (published_at desc);
create index g1_headlines_feed_idx on public.g1_headlines (feed_id);
alter table public.g1_feeds enable row level security;
alter table public.g1_headlines enable row level security;
revoke all on public.g1_feeds, public.g1_headlines from public, anon, authenticated;
grant select on public.g1_feeds, public.g1_headlines to authenticated;
grant update (hidden) on public.g1_headlines to authenticated;
create policy g1_feeds_admin on public.g1_feeds for select to authenticated using ((select public.g1_is_admin()));
create policy g1_headlines_admin_read on public.g1_headlines for select to authenticated using ((select public.g1_is_admin()));
create policy g1_headlines_admin_edit on public.g1_headlines for update to authenticated using ((select public.g1_is_admin())) with check ((select public.g1_is_admin()));

insert into public.g1_feeds (id, source, region, official, url, link_prefix, keep, skip) values
 ('air-national', 'Akashvani News', 'National', true, 'https://www.newsonair.gov.in/category/national/feed/', 'https://newsonair.gov.in/', null, null),
 ('air-world', 'Akashvani News', 'International', true, 'https://www.newsonair.gov.in/category/international/feed/', 'https://newsonair.gov.in/', null, null),
 ('air-business', 'Akashvani News', 'Economy', true, 'https://www.newsonair.gov.in/category/business/feed/', 'https://newsonair.gov.in/', null, 'sensex|nifty|opens? (higher|lower|flat)'),
 ('air-sports', 'Akashvani News', 'Sports', true, 'https://www.newsonair.gov.in/category/sports/feed/', 'https://newsonair.gov.in/', null, null),
 ('rbi', 'Reserve Bank of India', 'Economy', true, 'https://www.rbi.org.in/pressreleases_rss.xml', 'https://www.rbi.org.in/', null, 'auction|money market operations|treasury bill|T-Bill|variable rate|underwriting|monetary penalty|directions under section|certificate of registration'),
 ('hindu-telangana', 'The Hindu', 'Telangana', false, 'https://www.thehindu.com/news/national/telangana/feeder/default.rss', 'https://www.thehindu.com/',
  'government|cabinet|scheme|policy|budget|assembly|high court|supreme court|crore|project|irrigation|TGPSC|recruit|notification|census|survey|report|award|heritage|university|agricultur|farmers|tribal|forest|environment|power|industr|investment|metro|Musi|Krishna|Godavari|delimitation|governor|chief minister|bill|act\M|reservation|year in review',
  'traffic|commute|arrest|murder|rape|suicide|accident|ganja|drunk|film|actor|horoscope|weather today');

create function public.g1_plain(s text) returns text language plpgsql immutable set search_path = '' as $$
declare m text;
begin
  s := regexp_replace(coalesce(s, ''), '<!\[CDATA\[|\]\]>', '', 'g');
  for m in select distinct x[1] from regexp_matches(s, '&#(\d{2,6});', 'g') x loop
    if m::int between 32 and 65535 and m::int not between 55296 and 57343 then s := replace(s, '&#' || m || ';', chr(m::int)); end if;
  end loop;
  s := replace(replace(replace(replace(replace(replace(s, '&nbsp;', ' '), '&quot;', '"'), '&apos;', ''''), '&rsquo;', '’'), '&lsquo;', '‘'), '&ndash;', '–');
  s := regexp_replace(replace(s, '&amp;', '&'), '<[^>]*>', '', 'g');
  return btrim(regexp_replace(s, '\s+', ' ', 'g'));
end $$;

create function public.g1_news_ask() returns void language plpgsql security definer set search_path = '' as $$
begin
  update public.g1_feeds f set asked_at = now(), request_id = net.http_get(url := f.url,
    headers := '{"User-Agent":"BuggyBrain/1.0 (+https://buggybrain.in)"}'::jsonb, timeout_milliseconds := 25000) where f.active;
end $$;

create function public.g1_news_read() returns integer language plpgsql security definer set search_path = '' as $$
declare f public.g1_feeds; r record; it text; v_title text; v_url text; v_raw text; v_at timestamptz; n integer := 0; c integer;
begin
  for f in select * from public.g1_feeds where active and request_id is not null loop
    begin
      select h.status_code, h.content, h.error_msg into r from net._http_response h where h.id = f.request_id;
      if not found then update public.g1_feeds set last_error = 'No answer yet' where id = f.id; continue; end if;
      if r.status_code is distinct from 200 or r.content !~ '<item' then
        update public.g1_feeds set last_error = left(coalesce(r.error_msg, 'Status ' || r.status_code), 200), request_id = null where id = f.id; continue;
      end if;
      for it in select x[1] from regexp_matches(left(r.content, 600000), '(<item[ >].*?</item>)', 'g') x limit 60 loop
        begin
          v_title := public.g1_plain((regexp_match(it, '<title>(.*?)</title>'))[1]);
          v_url := replace(public.g1_plain((regexp_match(it, '<link>(.*?)</link>'))[1]), 'http://', 'https://');
          v_raw := public.g1_plain((regexp_match(it, '<pubDate>(.*?)</pubDate>'))[1]);
          if v_raw = '' then continue; end if;
          if v_raw !~ '([+-]\d{4}|GMT|UTC|Z)$' then v_raw := v_raw || ' +0530'; end if;
          v_at := v_raw::timestamptz;
          if v_at > now() + interval '15 minutes' or v_at < now() - interval '7 days' or left(v_url, char_length(f.link_prefix)) <> f.link_prefix
            or (f.keep is not null and v_title !~* f.keep) or (f.skip is not null and v_title ~* f.skip) then continue; end if;
          insert into public.g1_headlines (feed_id, title, url, published_at) values (f.id, v_title, v_url, v_at) on conflict (url) do nothing;
          get diagnostics c = row_count; n := n + c;
        exception when others then continue; -- one bad item must not stop the rest
        end;
      end loop;
      update public.g1_feeds set last_ok = now(), last_error = null, request_id = null where id = f.id;
    exception when others then update public.g1_feeds set last_error = left(sqlerrm, 200) where id = f.id;
    end;
  end loop;
  delete from public.g1_headlines h where h.published_at < now() - interval '30 days';
  return n;
end $$;

create function public.g1_latest_headlines(p_limit integer default 40) returns jsonb language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('checked', (select max(last_ok) from public.g1_feeds),
    'items', coalesce((select jsonb_agg(to_jsonb(x)) from (
      select h.id, h.title, h.url, h.published_at as at, f.source, f.region, f.official
      from public.g1_headlines h join public.g1_feeds f on f.id = h.feed_id where not h.hidden and f.active
      order by h.published_at desc limit least(greatest(p_limit, 1), 100)) x), '[]'::jsonb))
$$;
revoke all on function public.g1_plain(text), public.g1_news_ask(), public.g1_news_read(), public.g1_latest_headlines(integer) from public, anon, authenticated;
grant execute on function public.g1_latest_headlines(integer) to anon, authenticated;
