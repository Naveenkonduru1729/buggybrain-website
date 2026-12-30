insert into public.g1_feeds (id, source, region, official, url, link_prefix, keep, skip) values
 ('hindu-science', 'The Hindu', 'Science', false, 'https://www.thehindu.com/sci-tech/science/feeder/default.rss', 'https://www.thehindu.com/', null, 'quiz|crossword|horoscope'),
 ('hindu-environment', 'The Hindu', 'Environment', false, 'https://www.thehindu.com/sci-tech/energy-and-environment/feeder/default.rss', 'https://www.thehindu.com/', null, 'quiz|crossword'),
 ('hindu-education', 'The Hindu', 'Education', false, 'https://www.thehindu.com/education/feeder/default.rss', 'https://www.thehindu.com/', null, 'quiz|crossword|sponsored');
update public.g1_feeds set region = 'Finance' where region = 'Economy';
