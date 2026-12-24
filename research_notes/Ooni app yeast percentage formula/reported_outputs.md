# Reported outputs of the Ooni app dough calculator (researched 2026-12-24)

Reliability warning, applies to every pizzamaking.com item below: the site returned HTTP 403 to page fetches, so none of those posts was read directly. All of them come from a search tool's summaries of the pages. Wording inside quotation marks is as the search tool reproduced it and is unverified. Post dates and usernames are unknown. Reddit is not accessible to the search tool, so no Reddit data was collected.

## What exact yeast amounts have users reported from the Ooni app?

### Takeaway
Only a handful of calculator outputs were found, none with a complete set of inputs, a verified date and a direct read of the source. At best they are weak sanity checks, not a fitting set.

### Cited Findings

Calculator outputs (reported by users, not Ooni recipes):

| ID | Yeast type | Yeast | Flour | Baker's % | Hours | Temp | Proof | Salt | Hydration | Dough | Date | Source |
|----|-----------|-------|-------|-----------|-------|------|-------|------|-----------|-------|------|--------|
| A1 | IDY | 2.2 g (conflicting, see below) | ~541 g (derived) | ~0.41 | 8 | 70 F / 21 C | room | 3% | 63% | 5 x 180 g | unknown (thread about 2020) | [61509](https://www.pizzamaking.com/forum/index.php?topic=61509.0) |
| A2 | IDY | 0.5 g (conflicting, see below) | ~542 g (derived) | ~0.09 | 48 | 41 F / 5 C | cold | 3% | 63% | 5 x 180 g | same | [61509](https://www.pizzamaking.com/forum/index.php?topic=61509.0) |
| B | unknown | 3.7 g | unknown | unknown | 44 cold + 1 room | 37 F / 3 C, then 72 F / 22 C | cold + room | unknown | unknown | unknown | unknown (search tool said 2023) | [79284](https://www.pizzamaking.com/forum/index.php?topic=79284.0) |
| C1 | "dry yeast" | ~2.2 g | unknown | unknown | 24 | unknown | cold | unknown | unknown | unknown | unknown | [81921](https://www.pizzamaking.com/forum/index.php?topic=81921.0) |
| C2 | "dry yeast" | ~0.9 g | unknown | unknown | 72 | unknown | cold | unknown | unknown | same as C1 | unknown | [81921](https://www.pizzamaking.com/forum/index.php?topic=81921.0) |
| D | unknown | 0.3 g | unknown | unknown | unknown | unknown | unknown | unknown | unknown | 5 Neapolitan pizzas | unknown | [70997](https://www.pizzamaking.com/forum/index.php?topic=70997.0) |
| E | IDY | not given | unknown | 0.26 (app attribution uncertain) | unknown | unknown | cold | unknown | unknown | unknown | unknown (about mid-2022) | [75193](https://www.pizzamaking.com/forum/index.php?topic=75193.0) |

- A1/A2 conflict. One summary of thread 61509 reads: "With an 8 hour proof at 70f it recommended 2.2g of IDY. I upped it to 48 hours at 41f (lowest the app goes) and the number shot down to .5g of IDY." Another reads: "8 proof hours at RT (70f) gives me 0.5g pg IDY (making 5 180g balls) where 48 hours at 41f (lowest app goes) with everything else the same gives 2.2g." The pairing is reversed. It may be two different posts, one post with a typo, or a summary error. — [61509](https://www.pizzamaking.com/forum/index.php?topic=61509.0)
- Derivation of A flour and %: flour = (900 g - yeast) / (1 + 0.63 + 0.03). This assumes the app treats ball weight x count as the total dough weight. "pg" in the quote is unexplained; if it means a per-ball figure, the percentages are wrong by 5x.
- B: PizzApp gave 3.84 g for the same inputs, and the Ooni app called for 1 g more water and 2 g more flour for the same dough weight. — [79284](https://www.pizzamaking.com/forum/index.php?topic=79284.0)
- C: the same poster says the app lowers the yeast percentage as fermentation time increases. Ratio 24 h / 72 h is about 2.4. — [81921](https://www.pizzamaking.com/forum/index.php?topic=81921.0)
- D: another calculator from a forum thread gave 0.21 g where the Ooni app gave 0.3 g; other outputs matched. — [70997](https://www.pizzamaking.com/forum/index.php?topic=70997.0)
- E: a user reported 0.07% from one calculator and 0.26% from another for identical cold-proof inputs, and called PizzApp's result underfermented. That 0.26% is the Ooni figure is implied, not confirmed; a narrower follow-up search did not reproduce these numbers. — [75193](https://www.pizzamaking.com/forum/index.php?topic=75193.0)

Ooni WRITTEN RECIPES (not calculator output; percentages computed here; pages show only "Copyright (c) 2026", read on 2026-12-24):

| Recipe | Flour | IDY | ADY | Fresh | Time / temp | Salt | Hydration | Source |
|--------|-------|-----|-----|-------|-------------|------|-----------|--------|
| Classic | 613 g | 2.7 g = 0.44% | 3.5 g = 0.57% | 8.5 g = 1.39% | 2 h rise + 30-60 min, temperature not numeric | 18 g = 2.94% | 368 g = 60.0% | [Ooni classic](https://ooni.com/blogs/recipes/classic-pizza-dough) |
| Cold-proof | 607 g | 1.4 g = 0.23% | 1.6 g = 0.26% | 4.1 g = 0.68% | 24-72 h fridge + 5 h room, temperature not numeric | 18 g = 2.97% | 368 g = 60.6% | [Ooni cold-proof](https://ooni.com/blogs/recipes/cold-prove-pizza-dough) |

### Inferences
- The yeast-type ratios in the written recipes (IDY:ADY:fresh about 1:1.14:2.9 and 1:1.3:3.15) are not consistent with each other, probably because of rounding or spoon measures. They should not be used to infer the calculator's conversion factors.
- Only A1/A2 has both time and temperature together with dough inputs, and it is the point with the unresolved conflict.

### Gaps
- No data point has a confirmed app version or post date.
- No YouTube transcript or description with numbers could be retrieved; the Ooni launch video page returned only its title. — [YouTube](https://www.youtube.com/watch?v=Cvl6Nvnb_yM)
- Reddit, app-store review bodies (Google Play truncated) and the Facebook Ooni groups gave no numbers.
- The fastest way to get a real fitting set is for someone to run a grid of inputs in the app by hand (for example 2, 8, 24, 48, 72 h at 5, 20, 25 C with 1000 g flour) and record the outputs.

## How do people compare it with PizzApp, the Craig tables, Stadler Made and others?

### Takeaway
Opinions are split. One or two users say it tracks Craig's yeast chart and differs from PizzApp by rounding only; others say it runs higher than PizzApp or other calculators.

### Cited Findings
- A user says the Ooni app's figures match Craig's yeast prediction chart to one decimal place, while PizzApp's did not match. Single opinion, not verified. — [79284](https://www.pizzamaking.com/forum/index.php?topic=79284.0)
- Same thread: Ooni 3.7 g vs PizzApp 3.84 g on a 44 h cold ferment. — [79284](https://www.pizzamaking.com/forum/index.php?topic=79284.0)
- A commenter finds the Ooni app "a little high on the yeast side most of the time". — [70997](https://www.pizzamaking.com/forum/index.php?topic=70997.0)
- A user found the Ooni app slightly overfermenting and PizzApp "seriously underfermented" with cold proof selected; another replied that the Ooni figure "sounds right on the money". — [75193](https://www.pizzamaking.com/forum/index.php?topic=75193.0)
- Ooni community thread (February 2019, per the search tool; the host no longer resolves, so it was not read): a user said Ooni and PizzApp proportions are "wildly different"; a reply suggested Ooni's recipe is meant to be quick and simple with more yeast, and described PizzApp as a digital version of pizzamaking.com yeast tables. This may concern Ooni's recipe rather than the calculator. — [Ooni community](https://ooni.vanillacommunity.com/discussion/68/why-is-there-such-a-disparity-between-ooni-and-pizzapp-dough-recipes)

### Inferences
- The calculator may have changed between 2019 and 2023, which could explain the differing verdicts. No source confirms a change.

### Gaps
- No yeast comparison between the Ooni app and Stadler Made was found.
- No side-by-side table with full inputs was found for any pair of calculators.

## Has anyone reverse engineered it or received the formula from Ooni?

### Takeaway
No reverse engineering, GitHub reimplementation or Ooni reply with a formula was found.

### Cited Findings
- The only claim about its model is the forum remark that its figures match Craig's chart to one decimal place. That is an observation, not a statement from Ooni. — [79284](https://www.pizzamaking.com/forum/index.php?topic=79284.0)

### Inferences
- A candidate formula built on Craig's IDY table is a reasonable first hypothesis to test, on the strength of one unverified observation.

### Gaps
- Ooni's help article on the calculator returned 404 at both addresses the search surfaced ([Gorgias](https://ooni-gorgias.gorgias.help/en-US/how-to-use-the-ooni-app-dough-calculator-810824), [Kustomer](https://ooni.kustomer.support/en_us/ooni-app-dough-calculator-explained-HJuEmn0M3)).
- Ooni was not contacted.

## What minimums, rounding and time or temperature limits do users notice?

### Takeaway
The only reported limits are a lowest temperature of 41 F (5 C) and fermentation up to 3 days, both from old forum posts. No minimum yeast amount or rounding rule was found.

### Cited Findings
- 41 F is the "lowest app goes". — [61509](https://www.pizzamaking.com/forum/index.php?topic=61509.0)
- A user notes the app allows fermentation up to 3 days and temperatures down to 41 F. — [65276](https://www.pizzamaking.com/forum/index.php?topic=65276.0)
- Conflicts with the above: thread 79284 reports a 37 F input for the Ooni app, so the limit was either lowered in a later version or the 37 F applied only to the PizzApp side. Unresolved. — [79284](https://www.pizzamaking.com/forum/index.php?topic=79284.0)
- Reported amounts are given to 0.1 g (0.3, 0.5, 0.9, 2.2, 3.7 g). — sources as in the first table
- The current app lets users set temperature, hydration, yeast type and proofing time. — [App Store](https://apps.apple.com/us/app/ooni-pizza-ovens/id1043854726)
- A Google Play review reportedly complained that custom proofing and temperature options had gone, and the developer replied that they were under "Advanced Mode" or the "Original calculator". Seen only as a search summary; date unknown. — [Google Play](https://play.google.com/store/apps/details?id=com.ooni.app&hl=en_GB)
- Another review reportedly said cold-proof buttons were added but the yeast amount still came from the normal proofing setting, and a later one that cold proofing works well. Seen only as a search summary; dates unknown. — [Google Play](https://play.google.com/store/apps/details?id=com.ooni.app&hl=en_AU&gl=US)

### Inferences
- The app has had more than one calculator version, including an "Original" and a newer one, so data points from different periods may follow different formulas and should not be pooled without checking.

### Gaps
- Current slider ranges, step sizes, minimum hours, minimum yeast and rounding are unknown.
