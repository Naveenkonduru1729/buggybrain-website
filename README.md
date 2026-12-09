# BuggyBrain.in — V1.2

A static, responsive brain-game experience with a local 80-day mission journey. No account or cloud sync is included.

## Repository structure

- `index.html` — app shell, navigation, dashboard, game library, journey and achievements
- `assets/css/styles.css` — responsive visual system and accessible motion
- `assets/js/script.js` — games, scoring, persistence and journey engine
- `wrangler.jsonc` — Cloudflare Workers Static Assets and branch Preview configuration
- `_headers` — security and browser caching headers
- `.github/workflows/quality-checks.yml` — JavaScript syntax, structure and configuration checks

## V1.2 features

- Keeps all six V1.1 games and the legacy `buggybrain-progress` storage key.
- Adds an 80-day calendar journey with eight focus phases, daily two-round missions, XP rewards, milestones and achievements.
- Adds journey and progress dashboard panels.
- Adds responsive layout, reduced-motion support and visible keyboard focus styles.
- Uses Workers Previews for `v1.2-development`. Preview builds are isolated branch previews under the existing Worker; they do not change production traffic or the `buggybrain.in` custom domain.
- The production Worker name remains `buggybrain-website`, matching the existing domain attachment.

## Progress and privacy

Progress is saved in this browser only. It does not sync across devices. Clearing browser storage may reset journey progress. Do not treat localStorage XP as verified competition results. This release does not include user accounts, cloud sync, global leaderboards or server-side adaptive difficulty.

## Deployment

Cloudflare Workers Builds is connected to this repository with `main` as the production branch and branch Previews enabled. Pushes to non-production branches run `npx wrangler preview`; pushes to `main` run `npx wrangler deploy`.

The Wrangler config must keep the production Worker name `buggybrain-website` so production deployments continue to serve the existing custom domain. The empty `previews` object is required by Wrangler for Workers Previews. Preview deployments remain separate from the production deployment.

Do not deploy a preview by changing the custom domain, DNS records, production branch, or Worker traffic percentages.

## QA

The GitHub Actions workflow checks:
- JavaScript syntax using Node.js
- Required HTML, CSS and JavaScript files and their asset references
- Six game registrations and preservation of legacy progress storage
- 80-day mission tracker presence
- Responsive and reduced-motion CSS
- Wrangler Worker name, static asset directory, observability and preview configuration
- Duplicate static HTML IDs

Manual browser QA is still required for game interaction, mobile layout, storage persistence, accessibility and deployed asset delivery.

BuggyBrain is for entertainment and mental exercise. Games are not medical tests and do not guarantee cognitive improvement. Encourage breaks and healthy play.
