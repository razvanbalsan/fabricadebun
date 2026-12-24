# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

"Fabrica de Bun" is a mobile-first, offline-capable PWA of baking calculators in vanilla HTML/CSS/JS. All computation happens in the browser; nothing is sent to a server.

## Running

There is no build step, package manager or linter. Open `index.html` directly, or serve the folder when testing the service worker, offline mode or installation:

    python3 -m http.server

Pushing to `main` deploys to https://fabricadebun.ro through Cloudflare Workers Builds (Worker `fabricadebun`, configured in `wrangler.jsonc`). Every file in the repo is published unless `.assetsignore` excludes it. `html_handling` is `none` because the service worker precaches `.html` URLs and cannot serve redirected responses to navigations; `_redirects` therefore maps `/` to `index.html`.

`node check-fermentation.mjs` checks the two-stage proofing maths of the yeast calculator and the pizza model against readings from the Ooni app. Validate everything else manually: edge-case inputs, both languages, print preview (Cmd+P), and offline mode in DevTools. The cozonac calculator can be compared with its prototype, `calcul cozonaci.xlsx`.

## Architecture

Each page (`index.html`, `calculator-drojdie.html`, `cozonac-calculator.html`) holds its own markup and inline logic with inline event handlers. Pages share these files:

- `styles.css`: the design tokens (`:root`) and all shared components, print and responsive rules. The font (Barlow Semi Condensed) is self-hosted in `fonts/` so it works offline.
- `row-stepper.js`: marks the `.form-row` or `.acc-head` being edited and opens its large − and + buttons. They change the row's first editable number field by its `step` and fire an `input` event, so a new row needs no extra wiring.
- `i18n.js`: the RO/EN dictionary and `window.i18n`. It must load synchronously in `<head>`, because the inline scripts call it immediately.
- `recipe-sheet.js`: the printed one-page recipe of both calculators. Each calculator defines `buildRecipe()`; the sheet is rendered on `beforeprint`, so Cmd+P and the Print button give the same page.

### Service worker

`sw.js` serves HTML network-first and everything else cache-first. Returning users keep the old `styles.css`, `i18n.js` or `icon.svg` until `CACHE_NAME` is bumped, so bump it with every asset change. Add new pages and assets to `PRECACHE_URLS`; one missing file makes the whole install fail.

### Translations

Romanian is the primary language and the fallback; preserve diacritics (`ă â î ș ț`). Every user-visible string needs `ro` and `en` entries in `DICT`.

- Static markup: `data-i18n`, `data-i18n-ph`, `data-i18n-aria`, `data-i18n-title`.
- Numbers shown as text: `i18n.decimal(text)` gives Romanian decimal commas; `setText` already applies it. Do not use it for input values.
- Text generated in JS: `i18n.t(key)`, or `i18n.f(key, vars)` for `{placeholder}` strings. Pages must re-render this text in an `i18n.onChange` callback.

### Fermentation models

The two calculators use separate models. Changing constants in one does not affect the other. The yeast calculator holds two models in `DOUGH_MODELS`, picked by the dough type field.

- `calculator-drojdie.html`, `bread`: a cardinal-temperature gassing curve relative to 25°C, a power law in time, a separately calibrated fridge rate, and an enrichment multiplier for salt, sugar and fat. The constants are fitted to the anchor tables in `Calculating Dough Proofing Times.md`; the comment block at the top of the script explains the calibration.
- `calculator-drojdie.html`, `pizza`: the rate grows exponentially with temperature (`exp(0.1525 × (T − 25))`), fridge hours count at 0.66 of that rate, and yeast follows its own power law in time. The constants are fitted to 18 readings from the Ooni app (active dry yeast, 4–10°C fridge, 15–28°C room, 2% salt, 0% and 1.5% oil), which `check-fermentation.mjs` reproduces to 0.1 g. Ooni does not publish its formula, so do not present this as official. Salt, sugar and fat do not change it; the effect of salt and sugar, and the instant and fresh yeast conversions, are untested against the Ooni app. Sourdough always uses `bread`.
- `cozonac-calculator.html`: a simpler model for enriched dough, where the rate doubles every 8°C relative to 21°C and yeast % is `K_ENRICHED / equivalent hours`.

Check the research document before changing any constant.

### Calculation flow

In `calculator-drojdie.html`, `showAnswer()` fills the yeast answer bar pinned to the bottom of the screen. The cozonac calculator has no such bar on purpose: all its ingredients are equally important.

In `calculator-drojdie.html`, ingredient percentages of flour are the source of truth and gram fields are derived (`DUAL_FIELDS`, with `name` and `name-g` input ids). In simple mode, `calculate()` and `calculateSimpleYeast()` call each other; `_sfLock` prevents infinite recursion.

In `cozonac-calculator.html`, the mutable `*Base` arrays hold recipe proportions that are scaled to the per-piece targets and piece counts. `onFermChange()` overwrites the yeast entry in `doughBase` and then rebuilds the tables, so a manual yeast edit lasts only until the next fermentation or count change. Editing a final amount sets that group's `userScale`, which survives fermentation changes and resets when a count or per-piece target changes.

## Outdated documentation

`.github/copilot-instructions.md` and `GEMINI.md` predate the current code. Where they conflict, follow the code:

- Design tokens live only in `styles.css`, not in each HTML file.
- The style is a ruled baker's formula table (flour white, ink, marker yellow, blue for selection), not cards with thick borders and flat offset shadows.
- The UI is bilingual, not Romanian only.
- The code converts active dry yeast to instant with ×0.75, not ×0.8.
- `retete-curate.html` does not exist in this folder. Its styles and strings were removed from `styles.css` and `i18n.js`; commit `8ddf6a5` still has them.
