# What Ooni itself publishes about the yeast calculation in its dough calculator

Retrieved 24 December 2026. "Help API" links are the public, unauthenticated endpoint that the widget on https://ooni.com/pages/help-center calls; a reader can also open the article through that page (e.g. https://ooni.com/pages/help-centre?a=How-to-use-the-Ooni-App-dough-calculator---id--OPXZQvqyS1CkmHs4CIQKtQ).

Base for help links: https://ooni.us-1.gladly.com/api/v1/orgs/OBv5IiuOT7KlNGeqosarfA/answers/

## Inputs, options, ranges and defaults

### Takeaway
Ooni publishes the input list and ranges for what it calls the dough calculator: balls, ball weight, yeast type, water, salt, oil, cold-proof hours and temperature, room-proof hours and temperature. Defaults are not stated in text; a store screenshot shows 4 balls, 250 g, active dry and 60% water.

### Cited Findings
- Dough balls: "any number between 1 and 100 dough balls." Ingredients listed: "flour, water, salt, yeast and oil." — [Help: Understanding the Dough Calculator, updated 2025-05-02](https://ooni.us-1.gladly.com/api/v1/orgs/OBv5IiuOT7KlNGeqosarfA/answers/Fel_Xx3mSyukjwog-Sh1UQ?lng=en-us) (same article for all bullets down to room temperature)
- Ball weight: "between 5g and 1000g"; "a 250-gram dough ball is best for a 12-inch pizza. A 330-gram dough ball is best for a 16-inch pizza."
- Yeast type: "Choose between Active Dry, Instant Dry or Fresh." Effect on other variables: "It doesn't. Changing the yeast type will only change the weight of yeast you require."
- Water: "between 50% and 100%"; "60% Hydration is a good starting point."
- Salt: "between 0% and 6%"; normal Neapolitan range given as 2.5 to 3%.
- Oil: "between 0% and 6%"; "Normal percentages of oil are between 2% and 3%."
- Ball weight is held constant when percentages change: "This is to ensure the dough ball weight remains the same."
- Cold-proof hours (optional, can be turned off in Settings): "between 0 and 72 hours." "The longer the dough is cold-proofing, the less yeast will be required."
- Cold-proof temperature: "between 1°C and 10°C (33 to 50°F)". "The colder the temperature, the more yeast is needed."
- Room proof hours: "between 1 and 72 hours." It "might include the first proof... This time also includes the time after balling the dough balls, before cooking." "The shorter the proofing time, the more yeast is needed."
- Room temperature: "between 1 and 35°C. (33 and 95°F)". "The higher the room temperature, the less yeast is required."
- The second calculator article (screenshot dated 2025-04-02 in its filename) repeats the ingredient table with the same ranges; it shows no proofing table and no formula. — [Help: How to use the Ooni App dough calculator, updated 2026-07-16](https://ooni.us-1.gladly.com/api/v1/orgs/OBv5IiuOT7KlNGeqosarfA/answers/OPXZQvqyS1CkmHs4CIQKtQ?lng=en-us)
- Store screenshot of a screen titled "Classic calculator": Dough balls 4, Ball weight 250g, Yeast type "Active dry", Hydration (water) 60%, Salt field below (value hidden), "Calculate" button. — [App Store listing](https://apps.apple.com/us/app/ooni-pizza-ovens/id1043854726)
- Store description: "You can adjust settings for temperature, hydration, yeast type, and proofing time to dial in exactly what you're looking for." Developer: OONI LIMITED. Play listing "Updated on 3 Dec 2026". — [Google Play](https://play.google.com/store/apps/details?id=com.ooni.app&hl=en_GB)
- App Store release notes (calculator-related) — [App Store version history](https://apps.apple.com/us/app/ooni-pizza-ovens/id1043854726):
  - 3.2.7 (2025-08-21): sourdough added "as your fermentation agent in the Dough Calculator"
  - 3.3.2 (2025-09-18): "adds the option to increase the oil percentage in the Dough Calculator" (conflicts in timing/scope with the help article's 0 to 6% oil; which calculator mode each refers to is not stated)
  - 3.3.8 (2025-10-29): reliability fix for the "Classic Calculator"
  - 3.3.9 (2025-11-18) and 3.3.10 (2025-11-24): new Detroit-style calculator, then a bug fix
  - 3.4.0 (2025-12-10): refreshed pizza-style selection UI, preferments added to the "Advanced Calculator"
  - 3.5.2 (2026-01-14): fix for preferment temperature calculations in Fahrenheit
  - 3.6.5 (2026-03-23): fix for incorrect values in saved advanced calculations
  - 3.7.3 (2026-10-14): display issue with sourdough recipe calculations fixed
  - 3.8.1 (2026-11-30): "Improvements to the calculators to help you make consistently great dough."
  - 3.8.2 (2026-12-07): newest; unspecified tweaks
  - Release-note years for 2026 entries are read from the listing order after 3.4.0 (12/10/2025). Notes other than the quoted strings are paraphrased.
- Old user review (March 2020, not Ooni's statement): proof time offered only preset periods, few yeast types, no cold-proof option. — [Google Play reviews](https://play.google.com/store/apps/details?id=com.ooni.app&hl=en_GB)

### Inferences
- There are now several calculators (Classic, Advanced, Detroit, per the release notes). The help article probably predates the late-2025 redesign (it embeds 2023 screenshots), so its ranges may not describe the current Advanced calculator.
- Sugar is not in the help article's input list; whether the current Advanced or Detroit calculator has it is not published.

### Gaps
- No published defaults for salt, oil, times or temperatures.
- No published ranges or options for preferments, sourdough percentage, the Advanced or Detroit calculators.
- The two images embedded in the help article from 2023 now return 404.

## Yeast types and conversion ratios

### Takeaway
Three types: active dry, instant dry, fresh. Ooni publishes no conversion factor for the calculator, and its own blog and recipes give ratios that disagree with each other.

### Cited Findings
- Blog: instant yeast "requires 25% less than active dry yeast." For fresh: "we recommend using roughly 70% more fresh yeast versus instant yeast, or around 60% more than active dry yeast." Published 2020-09-10, modified 2026-12-07, author Federica Scanavini. — [All You Knead is Yeast](https://ooni.com/blogs/ooni-insights/explainer-all-you-knead-is-yeast)
- Recipe triples (active dry / instant / fresh), grams:
  - Classic: 3.5 / 2.7 / 8.5 — [recipe](https://ooni.com/blogs/recipes/classic-pizza-dough)
  - Cold-proof: 1.6 / 1.4 / 4.1 — [recipe](https://ooni.com/blogs/recipes/cold-prove-pizza-dough)
  - Quick: 11.25 / 9 / 27 — [recipe](https://ooni.com/blogs/recipes/quick-pizza-dough)
  - Poolish: 3 / 2 / 5 — [recipe](https://ooni.com/blogs/recipes/our-best-poolish-dough)
  - Previous classic recipe: 9.2 / 7 / 20 — [Help: Classic Dough Recipe: Has it changed?, 2025-05-02](https://ooni.us-1.gladly.com/api/v1/orgs/OBv5IiuOT7KlNGeqosarfA/answers/SyPW-ovPSgevSkZwN3X4XQ?lng=en-us)

### Inferences
- Computed from those triples, instant : active dry : fresh is about 1 : 1.3 : 3.1 (classic), 1 : 1.14 : 2.9 (cold), 1 : 1.25 : 3.0 (quick), 1 : 1.5 : 2.5 (poolish), 1 : 1.31 : 2.86 (old classic).
- The blog's fresh ratio (1.7 x instant) is far from the recipes (about 3 x instant) and looks wrong or means something else. It should not be assumed to be what the calculator uses. Recipe ratios are rounded kitchen quantities, not calculator constants.

### Gaps
- The calculator's actual conversion factors: not published.

## Stated method, formula or model

### Takeaway
Not published. I found no formula, table, model or source named by Ooni or by the agency that says it built the app; only the direction of each effect is described.

### Cited Findings
- Agency case study: Ollico Software says "we helped Ooni build an app", with a calculator "which takes every variable into consideration: temperature, hydration, dough ball size, type of yeast and proofing time." No formula or source; undated page, footer © 2024. — [Ollico case study, archived 2024-06-23](https://web.archive.org/web/20240623085014/https://www.ollicosoftware.com/case-studies/ooni)
- A designer's portfolio page about an "Ooni Mobile App 2.0" redesign reportedly says the first app was made by an external agency. SEEN ONLY AS A SEARCH-RESULT SUMMARY; the page returned 404 when fetched, so treat as unverified. — [mikekdw.com/work/ooni-mobile-app](https://mikekdw.com/work/ooni-mobile-app)
- Help: "The type of yeast you use doesn't matter, but the quantity does. This is because the longer you proof your dough, the less yeast is needed." and "Use the Dough Calculator to work out how much yeast you need for cold fermentation. The app will allow you to enter the number of hours and exact proofing temperature." — [Help: When can I put homemade dough in the fridge, updated 2026-07-16](https://ooni.us-1.gladly.com/api/v1/orgs/OBv5IiuOT7KlNGeqosarfA/answers/UQD6zqKOSLuGUogqikJ19Q?lng=en-us)
- Release notes mention calculator fixes and "improvements" but never the yeast method. — [App Store](https://apps.apple.com/us/app/ooni-pizza-ovens/id1043854726)

### Inferences
- From the published ranges: separate room and cold stages, each with hours and temperature, feed one yeast amount. How the stages are combined, and whether hydration, salt or oil affect the yeast percentage, is not stated. The agency sentence about "every variable" is marketing copy and does not establish that hydration changes the yeast percentage.
- The "Fermentation Explained" help article says the app lets users consider dough quantity, hydration, salt and yeast type to work out proofing time ([link](https://ooni.us-1.gladly.com/api/v1/orgs/OBv5IiuOT7KlNGeqosarfA/answers/Lg9dWyVnTmavGtQUXiF_Qw?lng=en-us)); this is also not evidence of the maths.

### Gaps
- Formula, constants, reference table, inspiration (e.g. any community yeast model), and any change made in 3.8.1: not published in anything found.
- Developer replies on Google Play could not be extracted from the page HTML. A search summary claimed one about "Advanced Mode" / "Original calculator"; I could not verify it.

## Public web version on ooni.com

### Takeaway
I found no web version of the calculator, current or past, so there is no openly served calculation script to record. This is "not found", not proof that none ever existed.

### Cited Findings
- https://ooni.com/pages/dough-calculator, /pages/pizza-dough-calculator and /pages/ooni-app return HTTP 404. — [ooni.com](https://ooni.com/pages/dough-calculator)
- The Wayback availability API returned no snapshot for ooni.com/pages/dough-calculator, /pages/calculator, /pages/ooni-app or /pages/app (queries for /pages/pizza-dough-calculator and uk.ooni.com/pages/dough-calculator timed out). — [Wayback API](https://archive.org/wayback/available?url=ooni.com/pages/dough-calculator)
- Ooni's help content directs users to the app: "Download the app here, or from your mobile app store, it's free!" — [Help article](https://ooni.us-1.gladly.com/api/v1/orgs/OBv5IiuOT7KlNGeqosarfA/answers/OPXZQvqyS1CkmHs4CIQKtQ?lng=en-us)

### Inferences
- The calculator is distributed only in the mobile app.

### Gaps
- Broader Wayback CDX searches timed out, so regional subdomains and other paths were not exhaustively checked.

## Yeast amounts in Ooni's published recipes

### Takeaway
Ooni's recipes give yeast from about 0.14% instant (overnight-plus cold) to 1.25% instant (under an hour). None states a room temperature, so they cannot calibrate a temperature model by themselves.

### Cited Findings
Recipe pages were modified in late 2026 where dated (classic 2026-11-23, cold-proof 2026-11-23, first published 2020).

| Recipe | Flour g | Water g | Salt g | Active dry / instant / fresh g | Stated schedule |
|---|---|---|---|---|---|
| [Classic](https://ooni.com/blogs/recipes/classic-pizza-dough) | 613 "00" | 368 | 18 | 3.5 / 2.7 / 8.5 | 2 h rise or until doubled, then 30 to 60 min as balls ("warm place"); headline "3 to 4 hours" |
| [Cold-proof](https://ooni.com/blogs/recipes/cold-prove-pizza-dough) | 607 "00" | 368 | 18 | 1.6 / 1.4 / 4.1 | 24 to 72 h fridge, then 5 h on the counter as balls |
| [Quick](https://ooni.com/blogs/recipes/quick-pizza-dough) | 720 bread | 480 | 18 | 11.25 / 9 / 27 | warm place 20 to 30 min, balls 15 to 20 min; under 1 h total |
| [New York](https://ooni.com/blogs/recipes/new-york-style-pizza-dough) (also oil, sugar) | 872 bread | 567 | 26 | 2 / 1.25 / none | folds with 1 h rests, fridge "16 to 52 hours" (step text says "overnight"), out 3 h before cooking |
| [Poolish](https://ooni.com/blogs/recipes/our-best-poolish-dough) | 350 + 700 | 350 + 280 | 30 | 3 / 2 / 5 (all in poolish) | poolish 12 h; dough 2 h; then fridge overnight or 4 to 6 h room |
| [Old classic](https://ooni.us-1.gladly.com/api/v1/orgs/OBv5IiuOT7KlNGeqosarfA/answers/SyPW-ovPSgevSkZwN3X4XQ?lng=en-us) (superseded) | 607 | 364 | 18 | 9.2 / 7 / 20 | not stated in that article |

- [Sourdough recipe](https://ooni.com/blogs/recipes/sourdough-pizza-dough) (Bryan Ford): 200 g levain, 425 g "00"/bread flour plus 75 g whole grain, 310 g water, 10 g salt; levain 3 to 4 h at room temperature; balls cold-proofed, then about 2 h at room temperature. No commercial yeast.
- General help guidance: doubling takes "2 to 4 hours" warm, "up to 24 hours" at room temperature, "24 to 72 hours" in the fridge. — [Help: Fermentation Explained](https://ooni.us-1.gladly.com/api/v1/orgs/OBv5IiuOT7KlNGeqosarfA/answers/Lg9dWyVnTmavGtQUXiF_Qw?lng=en-us)

### Inferences
- Percent of flour (active dry / instant / fresh), computed: Classic 0.57 / 0.44 / 1.39; Cold-proof 0.26 / 0.23 / 0.68; Quick 1.56 / 1.25 / 3.75; New York 0.23 / 0.14; Poolish (of 1050 g total flour) 0.29 / 0.19 / 0.48; Old classic 1.52 / 1.15 / 3.29.
- Recipes are not necessarily generated by the calculator; nothing says they are.

### Gaps
- No Ooni recipe or article gives a table of yeast percentage against time and temperature.
- Recipes not surveyed exhaustively (Neapolitan variants, Detroit, pan, gluten-free and Halo mixer recipes were not checked).
