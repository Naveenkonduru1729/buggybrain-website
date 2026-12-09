# BuggyBrain.in — Version 1.1

A static, responsive brain-game website. V1.1 builds on the existing V1.0 layout and preserves the existing browser progress key (`buggybrain-progress`).

## Files required at the repository root

- `index.html` — page structure and six game cards
- `styles.css` — responsive styling and V1.1 additions
- `script.js` — game logic, difficulty settings, XP, streaks, daily quest and local progress
- `README.md` — setup and deployment notes

## V1.1 updates

- Keeps the V1.0 look, navigation, daily quest, XP, levels, streaks and five original games.
- Adds **Quick Math** as a sixth mini-game.
- Adds Easy, Medium and Hard difficulty selection. Difficulty affects memory pair count, pattern length, number sequences, word sets and Quick Math.
- Keeps the existing `buggybrain-progress` localStorage key so progress saved by V1.0 remains readable in the same browser.
- Fixes the mobile navigation toggle so it uses the actual navigation element.
- Adds the requested footer credit: **Konduru** / **Founder**.
- Adds basic error handling if browser storage is unavailable.

## Deploy safely using a development branch

1. In GitHub, open the `buggybrain-website` repository.
2. Select the `v1.1-development` branch before uploading or editing.
3. Replace the root files with the four files in this package. Keep the filenames exactly the same.
4. Commit to `v1.1-development`, not `main`.
5. Let Cloudflare Pages create a branch preview if branch deployments are enabled.
6. Test all six games, category filtering, difficulty settings, daily quest, progress after refresh, and mobile layout.
7. Only merge or copy V1.1 into `main` after you approve the preview.

## Cloudflare Pages settings

For this static site:
- Framework preset: `None`
- Build command: leave blank
- Build output directory: `/` (or `.` if that is what the project currently uses)
- Root directory: `/` (repository root)

Do not change the production branch or custom domain just to test this development version.

## Progress and limitations

XP, game totals, streak and daily quest progress are stored in the visitor's browser using `localStorage`. They do not sync between devices and are not secure/verified leaderboard scores. Clearing browser data may erase progress. No account system, server, database, global leaderboard, payment feature or AI model is included.

BuggyBrain is for entertainment and mental exercise. Games are not medical tests and do not guarantee improvements in intelligence or cognitive ability.
