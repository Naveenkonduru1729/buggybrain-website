-- create extension pg_net, pg_cron first.
-- Every 30 minutes: ask the feeds, then read the answers two minutes later. Needs pg_net and pg_cron.
update public.g1_feeds set skip = 'sensex|nifty|opens? (higher|lower|flat)|markets? (end|trad|open)|gold prices|oil prices|against (the )?US dollar' where id = 'air-business';
update public.g1_feeds set skip = skip || '|detained|fraud|CCTV' where id = 'hindu-telangana';
delete from public.g1_headlines h using public.g1_feeds f where f.id = h.feed_id and h.title ~* f.skip;
select cron.schedule('g1-news-ask', '*/30 * * * *', 'select public.g1_news_ask()');
select cron.schedule('g1-news-read', '2,32 * * * *', 'select public.g1_news_read()');
select cron.schedule('g1-news-tidy', '17 21 * * *', $$delete from cron.job_run_details where end_time < now() - interval '7 days'$$);
