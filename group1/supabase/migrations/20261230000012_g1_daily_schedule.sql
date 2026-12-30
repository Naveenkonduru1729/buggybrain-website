-- Checks every 30 minutes, so a missed run is made up at the next one.
select cron.schedule('g1-daily-tests', '1,31 * * * *', 'select public.g1_make_daily()');
