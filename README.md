# BuggyBrain.in — Version 1.1.1

A responsive, static brain-game website. This release tidies the asset layout and fixes Memory Match card generation while preserving the V1.0 browser progress key.

## Project structure

- `index.html` — accessible page structure and game catalogue
- `assets/css/styles.css` — responsive styles
- `assets/js/script.js` — game logic, XP, streaks, daily quest and local progress
- `wrangler.jsonc` — Cloudflare Workers Static Assets configuration

## Included games

Memory Match, Reaction Rush, Number Sprint, Pattern Peek, Word Shuffle and Quick Math.

Difficulty settings: Easy, Medium and Hard. Progress is stored locally in the visitor's browser under `buggybrain-progress`.

## Development and deployment

1. Work on `v1.1-development`; keep `main` as the production/V1.0 branch until the preview is approved.
2. Cloudflare Workers Static Assets serves the repository root, with `index.html` as the entry page.
3. No build step is required for this plain HTML/CSS/JavaScript project.
4. Preview the development branch and test all six games, filtering, difficulty, mobile navigation, daily quest and progress after refresh.
5. Merge to `main` only after approval and a successful deployment check.

## Local preview

Serve the repository root with any static HTTP server. Opening `index.html` directly also works in modern browsers, though an HTTP server is preferable for realistic testing.

## Progress and limitations

XP, game totals, streak and daily quest progress are stored in localStorage. They do not sync between devices and are not secure or verified leaderboard scores. Clearing browser data may erase progress. There is no account system, backend, database, global leaderboard, payment feature or AI model.

BuggyBrain is for entertainment and mental exercise. Games are not medical tests and do not guarantee improvements in intelligence or cognitive ability.
