# BuggyBrain.in — V1.2 development

A static, responsive brain-game experience with a local 80-day mission journey. No account or cloud sync is included.

## Repository structure

- `index.html` — app shell, navigation, dashboard, game library, journey and achievements
- `assets/css/styles.css` — responsive visual system and accessible motion
- `assets/js/script.js` — games, scoring, persistence and journey engine
- `wrangler.jsonc` — isolated V1.2 Cloudflare Worker preview
- `.github/workflows/quality-checks.yml` — JavaScript syntax, structure and configuration checks

## V1.2 features

- Keeps all six V1.1 games and the legacy `buggybrain-progress` storage key.
- Adds an 80-day calendar journey with eight focus phases, daily two-round missions, XP rewards, milestones and achievements.
- Adds journey and progress dashboard panels.
- Adds responsive layout, reduced-motion support and visible keyboard focus styles.
- Uses a separate V1.2 preview Worker name; it does not alter the production Worker or custom domain.

## Progress and privacy

Progress is saved in this browser only. It does not sync across devices. Clearing browser storage may reset journey progress. Do not treat localStorage XP as verified competition results. This release does not include user accounts, cloud sync, global leaderboards or server-side adaptive difficulty.

## Deployment

The V1.2 branch targets the isolated Worker `buggybrain-website-v1-2-preview` and Workers Static Assets at the repository root. It is isolated from the production Worker `buggybrain-website`. Deploy only after a preview-specific test and use a protected Cloudflare credential in CI; never commit tokens.

```sh
npx wrangler deploy --config wrangler.jsonc
```

## QA

Run:
- `node --check assets/js/script.js`
- `node --input-type=module` with checks for asset paths, all game entries and valid Wrangler JSON.

Manual browser QA is required for full game interaction, mobile layout, storage persistence, accessibility and deployed asset delivery.

BuggyBrain is for entertainment and mental exercise. Games are not medical tests and do not guarantee cognitive improvement. Encourage breaks and healthy play.
