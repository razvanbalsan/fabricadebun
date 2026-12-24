# Ooni hides its formula; test Craig's chart

**Ooni does not publish how its app computes yeast, so no one can implement "the Ooni formula" from public sources.** What Ooni does publish is the input list, the ranges and the direction of each effect: more time or warmth means less yeast, and the yeast type changes only the weight required. The best lead on the underlying model is unverified forum talk that the app's numbers match TXCraig1's yeast prediction chart, a community table of hours by temperature and yeast percentage. The best-supported implementation is therefore an **approximation**: look up that chart, add the fraction of fermentation completed in the room and in the fridge, and solve for the yeast percentage that makes the fractions sum to 1. Your calculator currently gives **about 4 to 7 times more yeast than the chart on room-only schedules and 13% to 58% less on fridge schedules**, so the choice of model matters. Run a small grid of inputs in the app before replacing anything.

## Ooni confirms the inputs but not the maths

Ooni's help article lists 1 to 100 dough balls of 5 to 1000 g, water 50 to 100%, salt 0 to 6%, oil 0 to 6%, and **three yeast types: active dry, instant dry and fresh**. It takes two optional or separate stages: **cold proof 0 to 72 hours at 1 to 10°C, and room proof 1 to 72 hours at 1 to 35°C**. The room hours include the time after balling. Ball weight stays fixed when percentages change ([Ooni help](https://ooni.us-1.gladly.com/api/v1/orgs/OBv5IiuOT7KlNGeqosarfA/answers/Fel_Xx3mSyukjwog-Sh1UQ?lng=en-us)). The article predates a late-2025 redesign, so these ranges describe the classic calculator and not necessarily the Advanced or Detroit ones. The app has since added sourdough and preferments, and version 3.8.1 (30 November 2026) announced unspecified calculator "improvements" ([App Store](https://apps.apple.com/us/app/ooni-pizza-ovens/id1043854726)).

No formula, constants, reference table or default times and temperatures appear in anything found. The agency that built an Ooni app says only that the calculator takes temperature, hydration, ball size, yeast type and proofing time into account ([Ollico case study](https://web.archive.org/web/20240623085014/https://www.ollicosoftware.com/case-studies/ooni)). That is marketing copy and does not show that hydration changes the yeast percentage. No web version of the calculator turned up, so there is no public script to read.

**Ooni's yeast conversion factors are also unpublished.** Its blog says instant needs 25% less than active dry, and fresh about 70% more than instant ([Ooni blog](https://ooni.com/blogs/ooni-insights/explainer-all-you-knead-is-yeast)). Its own [classic recipe](https://ooni.com/blogs/recipes/classic-pizza-dough) lists 3.5 g active dry, 2.7 g instant and 8.5 g fresh, which puts fresh near three times instant. Do not treat either as the app's constants. The recipes cannot calibrate the temperature model either, because they state no numeric room or fridge temperature.

## User reports point to Craig's chart, weakly

None of the following could be verified. pizzamaking.com refused page fetches, so every forum statement here comes from a search tool's summary, with unknown authors, dates and app versions. Reddit was not accessible.

One member reportedly said the Ooni app "matches the yeast prediction chart exactly", and another that the figures agreed to one decimal place; in the same thread PizzApp gave 3.84 g where Ooni gave 3.7 g for 44 hours cold plus 1 hour warm ([thread 79284](https://www.pizzamaking.com/forum/index.php/topic,79284.0.html)). Other users report Ooni running slightly high, for example 0.3 g against 0.21 g from another calculator ([thread 70997](https://www.pizzamaking.com/forum/index.php?topic=70997.0)). The only report with both times and temperatures, 8 hours at 70°F against 48 hours at 41°F, exists in two summaries that swap the two yeast weights ([thread 61509](https://www.pizzamaking.com/forum/index.php?topic=61509.0)). It cannot be used to fit anything. The same thread calls 41°F the app's lowest temperature, while the help article allows 1°C, so either the app changed or one source is wrong.

No reverse engineering, reimplementation or formula from Ooni was found. Ooni was not contacted.

## The chart gives a workable time and temperature model

Craig's model is a chart, not a closed formula. Each cell gives the hours a dough needs at one temperature with one instant-yeast percentage ([extended chart](https://raw.githubusercontent.com/mariodiodoardo/Pizzametric/HEAD/research/fermentation/txcraig_full/Fermentation-Table---Extended.jpg), a third-party copy). The fridge is treated as a slower part of the same scale. For two stages, divide each stage's hours by the chart's hours at that temperature, then find the yeast percentage where **room fraction plus fridge fraction equals 1** ([dough-calculator.com](https://dough-calculator.com/)). The chart's columns imply **active dry = 1.31 times instant and fresh = 3.125 times instant** ([base chart](https://raw.githubusercontent.com/mariodiodoardo/Pizzametric/HEAD/research/fermentation/txcraig_full/Yeast-Chart.png)).

Other published models agree reasonably at room temperature and split on cold schedules. All figures below are instant yeast as a percentage of flour. "24+4" means 24 hours at 4°C followed by 4 hours at 20°C.

| Model | 8 h at 20°C | 24 h at 20°C | 24 h at 25°C | 24+4 | 72+4 |
|---|---|---|---|---|---|
| [Craig chart](https://raw.githubusercontent.com/mariodiodoardo/Pizzametric/HEAD/research/fermentation/txcraig_full/Fermentation-Table---Extended.jpg) | 0.128 | 0.029 | 0.011 | 0.182 | 0.087 |
| [Loosemond, chart fit](https://github.com/Loosemond/pizza-yeast-calculator) | 0.113 | 0.019 | 0.008 | 0.187 | 0.065 |
| [Stadler Made](https://www.makerclub.com/wp-content/themes/stadler/assets/script/pizza-calculator/build/assets/index-11f1ff0a.js) | 0.182 | 0.049 | 0.020 | 0.057 | 0.016 |
| Your calculator today | 0.598 | 0.109 | 0.062 | 0.159 | 0.037 |

The values are interpolations computed from each source. The chart and project rows were recomputed for this report; the Loosemond and Stadler rows come from the research notes. Stadler adds 2.75 hours to the room time internally, and its figures were not compared with its live interface. No controlled experiment validating any of these fridge treatments was found. A calculator author also reports Craig's own 2014 remark that the chart seems light at fridge temperatures ([dough-calculator.com](https://dough-calculator.com/)).

## Your calculator needs a new dose law, not new inputs

`calculator-drojdie.html` already has the inputs Ooni uses for commercial yeast: room hours and temperature, fridge hours and temperature, and yeast type. It also already uses the temperature curve that one open-source calculator attributes to Craig's fit ([Loosemond](https://github.com/Loosemond/pizza-yeast-calculator)). The differences are elsewhere. It applies its own time exponent and baseline (1% instant at 25°C for about 4 hours), then handles the fridge with a separate rate of 0.43 relative to 25°C at 4°C. The chart-fitted curve counts an hour at 4°C as only about 0.10 of an hour at 21°C. That is why the current results sit far above the chart at long room times and below it after a long cold proof.

The project's `Calculating Dough Proofing Times.md` should not be used to settle this. Its "2 hours, 1% instant, 22°C" baseline is attributed to TXCraig1, but the cited page never mentions him ([fermentation-calculator.com](https://www.fermentation-calculator.com/how-it-works)). Its example of 0.16% for 8 hours at 19°C also misses the chart, which gives 8 hours near 0.128%.

The recommended approximation has four parts. Take the table from [zaCalc](https://github.com/stevehollx/zaCalc), which is MIT-licensed, stores it in active dry yeast and converts with instant = 0.762 times active dry; keep the licence notice and credit Craig. Interpolate on a logarithmic scale between yeast columns and between temperature rows. Solve the stage-fraction sum by bisection in yeast mode, and use the same fractions to find the remaining time in time mode. Keep your existing conversions (active dry = instant divided by 0.75, fresh = instant divided by 0.33), which are within about 3% of the chart's.

Three limits need explicit handling. The table has edges, roughly 1.7 to 35°C in the base chart, so inputs outside it should show a message instead of an extrapolation. Chart hours are whole numbers, so expect several percent of interpolation error. Salt needs a decision: your multiplier is 1.0 at 2% salt but about **1.45 at 3%**, within Ooni's usual Neapolitan range of 2.5 to 3%. The chart's salt assumption is unverified, and the Loosemond model, which assumes 2.8% salt as its baseline, raises yeast only 8% at 3%. Leave the salt multiplier off the chart-based lean-dough result until app tests show that salt moves Ooni's figure. Sugar and fat are outside the chart's scope, and sourdough should stay on its current path.

Label the result in both languages as an estimate based on TXCraig1's chart. Do not call it Ooni's formula.

## Conclusion

The open question is cheap to settle and more reading will not settle it. In the current app, use a large batch such as 10 balls of 1000 g so that 0.1 g rounding matters less. Record the app version and test room-only points (8 and 24 hours at 20 and 25°C) and cold points (24, 48 and 72 hours at 5°C plus 4 hours at 20°C). Then repeat one point with salt at 2% and 3%, hydration at 60% and 70%, and each yeast type. Those runs show whether the app follows the chart, what it converts with, and whether salt or hydration enter at all.

If the app matches the chart, adopt it with more confidence. If it does not, fit to the recorded outputs and keep the result labelled as an approximation of one app version. Either way, the gap between your current model and every published one in the table deserves a test bake, because a calculator that agrees with Ooni is still only as good as the dough it produces.

## Update: 15 readings from the Ooni app (formula superseded by the second update below)

After this report was written, 15 readings were taken from the app's Original calculator (24 December 2026): 4 balls of 250 g, active dry yeast, 65% water, 2% salt, 1.5% oil, 593 g flour.

| Room proof | Cold proof | Yeast (g) |
|---|---|---|
| 4 h at 20°C | none | 2.9 |
| 2 h at 21°C | none | 6.2 |
| 4 h at 21°C | none | 2.3 |
| 8 h at 21°C | none | 0.8 |
| 1 h at 22°C | none | 13.6 |
| 2 h at 22°C | none | 5.0 |
| 4 h at 22°C | none | 1.8 |
| 8 h at 22°C | none | 0.7 |
| 4 h at 20°C | 2 h at 4°C | 2.7 |
| 4 h at 20°C | 6 h at 4°C | 2.5 |
| 4 h at 20°C | 12 h at 4°C | 2.3 |
| 4 h at 20°C | 2 h at 5°C | 2.7 |
| 4 h at 20°C | 6 h at 5°C | 2.5 |
| 4 h at 20°C | 12 h at 5°C | 2.2 |
| 4 h at 20°C | 24 h at 5°C | 1.8 |

**The app does not follow Craig's chart exactly.** A curve fitted to the chart was up to 27% low on cold proofs. This formula reproduces all 15 readings to 0.1 g:

- rate(T) = (g(T) / g(25))^1.3332, where g(T) = (45 - T)^2.037 x exp(-0.199 x (45 - T)), the Craig curve
- E = room hours x rate(room) + cold hours x rate(cold)
- active dry yeast, % of flour = 1.252 x E^-1.442

Four other temperature curves (exponential, Arrhenius, a power of °F and a power of the chart's own rates) could not match all 15. This is still a fit, not Ooni's published formula. Room temperatures outside 20 to 22°C, fridge temperatures outside 4 to 5°C, other yeast types, and the effect of salt, water or oil were not tested. The flour stays at 593 g in every reading, so the app leaves yeast out of the dough weight.

## Second update: three more readings replace the formula above

Three further readings (24 December 2026, active dry yeast, 65% water, 2% salt, 0% oil, 599 g flour) were predicted with the 15-reading formula before anything was refitted. It missed all three:

| Proof | Ooni | 15-reading formula | New formula |
|---|---|---|---|
| 24 h at 10°C + 4 h at 24°C | 0.7 g | 0.64 g | 0.69 g |
| 4 h at 28°C | 0.5 g | 0.61 g | 0.50 g |
| 8 h at 15°C | 3.2 g | 3.51 g | 3.19 g |

No setting of the Craig curve fits all 18 readings. This formula does, to 0.1 g:

- rate(T) = exp(0.1525 x (T - 25))
- E = room hours x rate(room) + 0.66 x fridge hours x rate(fridge)
- active dry yeast, % of flour = 1.184 x E^-1.442

Settings that match all 18 lie in a narrow range: temperature factor 0.151 to 0.1555, time exponent 1.438 to 1.454, fridge weight 0.605 to 0.69. Refitted without each new reading in turn, the formula still predicted that reading (0.67 to 0.71 g, 0.47 to 0.51 g and 3.13 to 3.35 g). The form was chosen after seeing all 18 readings, so it has not yet been tested on a reading it had no part in.

Oil at 0% or 1.5% needs no correction. Still untested: instant and fresh yeast, salt other than 2%, other water levels, and temperatures outside 4 to 10°C in the fridge and 15 to 28°C in the room. It remains a fit, not Ooni's published formula.
