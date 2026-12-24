---
version: 1
slug: "calculator-drojdie-html"
primary_target: "calculator-drojdie.html"
related_targets: ["index.html","cozonac-calculator.html"]
---

Mode: operate. Covers the home page and both calculators.
Audience and job: keen hobby bakers adjusting a formula mid-bake, at arm's length, with floury hands.
Constraints: sections keep their order; vanilla HTML/CSS/JS; offline; Romanian and English; calculations unchanged.
User decision: the pinned yeast answer belongs to the yeast calculator only. In the cozonac calculator every ingredient is equally important, so it has no pinned answer.
User decision: the printed recipe stays colourful, with its own ingredient colours.
Chosen by the user on the decision page: Baker's Formula (`.impeccable/mocks/decision/formula.html`).

## Direction contract

THESIS: The app is one baker's formula table you can operate with a thumb. It refuses the stack of white cards with small boxed inputs.
OWN-WORLD: Flour-white ground #FBFBF8, rye ink #17202B, marker yellow #FFD84D, blue #1D5FBF for selection only. Barlow Semi Condensed throughout. Ruled rows, 3px ink rules between sections, no card boxes or shadows.
STORY: The baker reads percent and grams, taps the row to change, and watches the yeast answer update without scrolling.
FIRST VIEWPORT: Title and level tabs, then loaves and the formula with name, percent and large grams. The yeast answer is pinned at the bottom in ink with a 56px yellow figure.
FORM: Printed baker's formula table, first on the grounded list, chosen by the user over the roll. seed:3b7047a198f4cdee. Signature: the row being edited turns marker yellow, its figure grows, and full-width minus and plus buttons open beneath it.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
