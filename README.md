# BuggyBrain.in — static game portal

A playful, responsive brain-game landing page with five mini-games and local progress tracking.

## Files
- `index.html` — page structure
- `styles.css` — responsive design
- `script.js` — games, XP, daily quest and local progress

## Deploy with Cloudflare Pages + GitHub
1. Upload all three files to the root of your GitHub repository (`buggybrain-website`).
2. Commit the changes to the production branch (usually `main`).
3. In Cloudflare, open **Workers & Pages** → your Pages project.
4. Confirm the project is a **Pages** project connected to this GitHub repository.
5. In **Settings → Builds & deployments**, set:
   - Framework preset: `None`
   - Build command: leave blank
   - Build output directory: `/`
   - Root directory: `/` (or leave default)
6. Save. A new deployment should start automatically after the GitHub commit.
7. Open the deployment URL ending in `.pages.dev`.
8. Under **Custom domains**, add `buggybrain.in` and `www.buggybrain.in` if desired. Follow Cloudflare's DNS instructions.

## Notes
- This is a static website; no server or database is required for this first version.
- XP, streak and game totals are stored in the visitor's browser using `localStorage`. They do not sync between devices and are not secure/verified leaderboard scores.
- For real accounts, cross-device progress, and trustworthy leaderboards, add a backend and database (for example, Supabase) in a later phase.
- The Google Fonts import is optional; the site falls back to system fonts if unavailable.
- The games are for entertainment and practice, not medical or IQ assessments.
