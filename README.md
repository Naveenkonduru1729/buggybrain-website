# BuggyBrain.in — Version 1.1.1

A responsive static brain-game website. This branch is the V1.1 development preview and is intentionally isolated from the production Worker and custom domain.

## Project layout

- `index.html` — page structure and game catalogue
- `assets/css/styles.css` — responsive styles
- `assets/js/script.js` — game logic and browser-local progress
- `wrangler.jsonc` — isolated Cloudflare Worker preview configuration
- `.github/workflows/quality-checks.yml` — HTML, JavaScript and configuration checks

## Features

Six games: Memory Match, Reaction Rush, Number Sprint, Pattern Peek, Word Shuffle and Quick Math. Difficulty options are Easy, Medium and Hard. The existing `buggybrain-progress` localStorage key is retained for browser progress compatibility.

## Preview deployment

The preview Worker is named `buggybrain-website-v1-1-preview`. It is separate from the production Worker `buggybrain-website` and has no custom-domain or DNS route configured by this repository.

Deploy from the repository root after authenticating Wrangler with an account API token in a protected environment:

```sh
npx wrangler deploy --config wrangler.jsonc
```

Do not change the production Worker name or custom domain in this preview config.

## Test checklist

- Open the preview URL and verify all CSS and JavaScript load.
- Play and complete each of the six games.
- Check difficulty selection and category filtering.
- Check the daily quest, XP, streak and localStorage persistence.
- Test narrow mobile widths and keyboard modal dismissal.
- Confirm the preview URL does not serve `buggybrain.in`.

## Limitations

XP, game totals, streak and quest progress are stored in localStorage. They do not synchronize across devices and are not verified leaderboard scores. There is no account system, server database, global leaderboard, payment flow or AI model.

BuggyBrain is for entertainment and mental exercise. Games are not medical tests and do not guarantee improvements in intelligence or cognitive ability.
