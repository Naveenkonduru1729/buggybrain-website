# BuggyBrain Group 1

Telangana Group 1 preparation site. Next.js (static export), TypeScript, Tailwind CSS, Supabase, Cloudflare Workers static assets.

## Run it
    npm install
    npm run dev
    npm run typecheck && npm run lint && npm run build   # output goes to out/
    npm run deploy:preview                               # needs a Cloudflare login

## Where things are
- `src/content`: syllabus, lessons, starter articles, words, library links and exam information
- `src/views`: one file for each area of the site; `src/app`: routes
- `src/lib/supabase.ts`: connection (publishable key only); `src/lib/store.ts`: student progress
- `supabase/migrations`: database tables, security rules and exam marking

## Rules
- Exam answer keys live only in the database. Never commit them.
- Never add a Supabase service-role key to this project.
- `wrangler.jsonc` uses the Worker name `buggybrain-website`, which must match the project in the Cloudflare dashboard. Do not change it to an older BuggyBrain Worker.
- Tables for this site start with `g1_`. Other tables belong to the earlier games app.

## Make someone an admin
After they create an account, run in the Supabase SQL editor:

    insert into public.g1_admins (user_id) select id from auth.users where email = 'their@email';

## Publishing
Every push to `group1-platform` is built and published by the Cloudflare project `buggybrain-website`.
