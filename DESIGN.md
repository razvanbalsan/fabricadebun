---
name: Fabrica de Bun
description: A baker's formula table you can operate with a thumb.
colors:
  marker: "#FFD84D"
  blue: "#1D5FBF"
  ground: "#FBFBF8"
  ink: "#17202B"
  ink-hover: "#2B3848"
  ink-2: "#525C66"
  on-ink-2: "#C5CDD4"
  rule: "#C9CFCB"
  field-line: "#7C868C"
  print-flour: "#E9B44C"
  print-water: "#3F8FD0"
  print-milk: "#A9D3F2"
  print-eggs: "#F08A24"
  print-fat: "#F9DC6B"
  print-sugar: "#F29CB7"
  print-powdered-sugar: "#F8CBDA"
  print-salt: "#7D8897"
  print-yeast: "#C23C3D"
  print-poppy: "#4B4E8C"
  print-walnut: "#9A6A3F"
  print-cocoa: "#5A3423"
  print-delight: "#D94F8A"
  print-tint-dough: "#FFF6E0"
  print-tint-poppy: "#ECECF7"
  print-tint-walnut: "#F6ECE2"
  print-tint-delight: "#FCE8F1"
  print-stage-room: "#FBD98A"
  print-stage-room-text: "#4A3200"
  print-stage-fridge: "#BFDFF7"
  print-stage-fridge-text: "#0F3554"
typography:
  display:
    fontFamily: "'Barlow Semi Condensed', 'Arial Narrow', sans-serif"
    fontSize: "clamp(3.25rem, 14vw, 6rem)"
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "'Barlow Semi Condensed', 'Arial Narrow', sans-serif"
    fontSize: "36px"
    fontWeight: 700
    lineHeight: 1.05
  title:
    fontFamily: "'Barlow Semi Condensed', 'Arial Narrow', sans-serif"
    fontSize: "25px"
    fontWeight: 700
    lineHeight: 1.15
  row-label:
    fontFamily: "'Barlow Semi Condensed', 'Arial Narrow', sans-serif"
    fontSize: "23px"
    fontWeight: 600
    lineHeight: 1.12
  body:
    fontFamily: "'Barlow Semi Condensed', 'Arial Narrow', sans-serif"
    fontSize: "20px"
    fontWeight: 500
    lineHeight: 1.25
  label:
    fontFamily: "'Barlow Semi Condensed', 'Arial Narrow', sans-serif"
    fontSize: "17px"
    fontWeight: 600
    lineHeight: 1.25
  figure-percent:
    fontFamily: "'Barlow Semi Condensed', 'Arial Narrow', sans-serif"
    fontSize: "27px"
    fontWeight: 600
    lineHeight: 1.1
    fontFeature: "lnum, tnum"
  figure-grams:
    fontFamily: "'Barlow Semi Condensed', 'Arial Narrow', sans-serif"
    fontSize: "35px"
    fontWeight: 700
    lineHeight: 1.1
    fontFeature: "lnum, tnum"
  figure-editing:
    fontFamily: "'Barlow Semi Condensed', 'Arial Narrow', sans-serif"
    fontSize: "46px"
    fontWeight: 700
    lineHeight: 1.1
    fontFeature: "lnum, tnum"
  figure-answer:
    fontFamily: "'Barlow Semi Condensed', 'Arial Narrow', sans-serif"
    fontSize: "56px"
    fontWeight: 700
    lineHeight: 1
    fontFeature: "lnum, tnum"
rounded:
  none: "0px"
  button: "6px"
  switch: "19px"
spacing:
  gutter: "18px"
  gutter-wide: "24px"
  gutter-narrow: "12px"
  tap: "48px"
  bar-h: "60px"
  answer-h: "108px"
  percent-col: "72px"
  grams-col: "116px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.marker}"
    rounded: "{rounded.button}"
    padding: "0 18px"
    height: "64px"
  button-primary-hover:
    backgroundColor: "{colors.ink-hover}"
  button-limit:
    backgroundColor: "{colors.rule}"
    textColor: "{colors.ink-2}"
  formula-row:
    textColor: "{colors.ink}"
    typography: "{typography.row-label}"
    padding: "0 18px"
    height: "66px"
  formula-row-editing:
    backgroundColor: "{colors.marker}"
    textColor: "{colors.ink}"
  field-grams:
    textColor: "{colors.ink}"
    typography: "{typography.figure-grams}"
    rounded: "{rounded.none}"
    width: "{spacing.grams-col}"
    height: "52px"
  answer:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.marker}"
    typography: "{typography.figure-answer}"
    height: "{spacing.answer-h}"
  switch-on:
    backgroundColor: "{colors.blue}"
    rounded: "{rounded.switch}"
    width: "68px"
    height: "38px"
  tab-active:
    textColor: "{colors.ink}"
    height: "54px"
  home-entry:
    textColor: "{colors.ink}"
    typography: "{typography.headline}"
    padding: "24px 18px 28px"
  home-entry-hover:
    backgroundColor: "{colors.marker}"
---

# Design System: Fabrica de Bun

## Overview

**Creative North Star: "The Baker's Formula"**

The app is one printed formula table that can be operated with a thumb: name, percent, grams, separated by rules. It is made to be read at arm's length and worked with floury hands, so figures are large, targets are generous and nothing competes with the numbers.

Everything sits on one flour-white sheet. Structure comes from ink rules and type weight, not from boxes. The signature moment is the edited row: it turns marker yellow, its gram figure grows, and two full-width minus and plus buttons open beneath it.

**Key Characteristics:**
- Ruled rows on a single ground, no card boxes or shadows
- One condensed typeface, with grams as the largest figure in each row
- Marker yellow for the row in hand, blue for the chosen state
- Ink buttons with yellow lettering
- A deliberately colourful printed recipe

## Colors

Flour white and rye ink, with one marker yellow and one functional blue. The CSS tokens live in `styles.css`; the ingredient colours live in `recipe-sheet.js`.

### Primary
- **Marker Yellow** (`marker`): the row being edited, lettering on ink buttons, the pinned answer figure, home entries on hover, the install banner, text selection and the print header lettering.

### Secondary
- **Selection Blue** (`blue`): the active tab underline, active language, switched-on toggle, focus ring, focused field line and caret.

### Neutral
- **Flour White** (`ground`): every screen surface, and text on ink.
- **Rye Ink** (`ink`): text, section rules, buttons, footer and the pinned answer. `ink-hover` is its button hover.
- **Soft Ink** (`ink-2`): hints, units, column heads and inactive tabs. `on-ink-2` does the same job on ink.
- **Hairline** (`rule`): lines between rows, and buttons that have reached their limit.
- **Field Line** (`field-line`): the underline that marks a value as editable.

### Print
- **Ingredient colours** (`print-*`): one fixed colour per ingredient, shared by its bar segment and its table swatch. Each recipe group has a pale tint; room and fridge stages have their own warm and cool pair.

### Named Rules
**The Marker Rule.** Yellow always meets ink: ink text on yellow, or yellow text on ink. Never set yellow text on the light ground.

**The Blue Means Chosen Rule.** Blue shows selection or focus. It is not a button fill or a decoration.

**The Colourful Print Rule.** The printed recipe deliberately keeps its own ingredient colours. Do not reduce it to the screen palette, and do not bring its colours onto the screen.

## Typography

**Font:** Barlow Semi Condensed (with Arial Narrow, sans-serif), self-hosted in weights 500, 600 and 700, with Latin Extended files for Romanian diacritics.

**Character:** A single condensed, sturdy face fits long Romanian labels beside large figures. Hierarchy comes from size and weight alone.

### Hierarchy
- **Display** (700, `display`): the home page title only.
- **Headline** (700, 36px): home page entries.
- **Title** (700, 25px): section headings; subsections use 21px, the calculator title 26px.
- **Row label** (600, 23px): ingredient and setting names.
- **Body** (500, 20px): descriptions, up to 62ch.
- **Label** (600, 17px): column heads and summary captions. Row hints use the same size at 500. This is the smallest screen text.
- **Figures**: percent 27px, grams 35px, grams in the edited row 46px, pinned answer 56px. Standalone settings and results use 33px.

### Named Rules
**The Grams Lead Rule.** In a formula row, grams are larger and heavier than the percent beside them.

**The Aligned Figures Rule.** Figures use lining, tabular numerals and align right, so columns can be read down.

## Layout

Calculators are one column up to 560px wide. From 960px the inputs sit in two equal columns with a 48px gap, up to 1120px, and the gutter grows from 18px to 24px. Results (`.col-results`) span the full width below them, with their groups side by side. From 1400px the yeast calculator uses three columns, up to 1400px: formula, fermentation, results. The home page and footer also stop at 1120px.

Rows run the full width of their column with the gutter inside, so rules and the yellow highlight reach the edges. Rows are at least 66px high, or 88px with a counter. Percent and grams keep fixed columns (72px and 116px). Sections are 32px apart.

At 370px and below, the gutter, number columns and figures shrink. At 600px and below, the header links hide and the install button shows only its icon. On screens up to 480px high, the pinned answer drops from 108px to 64px. Touch targets are at least 48px high.

## Elevation & Depth

The system is flat and uses no drop shadows. Fixed layers separate themselves by solid colour: the header by its 3px ink rule, the yeast answer by its ink fill, and the install banner by its yellow fill. The only `box-shadow` is an inset line that draws the active tab underline.

## Shapes

Lines do the work of boxes. A 3px ink rule separates sections, a 2px ink rule introduces totals and results, and a 1px hairline separates rows. Editable values have a 2px underline and square corners.

Buttons have gently rounded corners (6px); the switch is a full pill (19px). The icon is a scored ink loaf on a rounded yellow square. Print is softer, with 4mm corners on groups and stages.

## Components

### Buttons
- **Shape:** gently rounded (6px), solid ink with yellow 700-weight lettering.
- **Size:** 64px high for print and row steppers, 56px square for counters, 48px for install.
- **Hover / Active / Focus:** lighter ink on hover, scale to 0.97 on press, 3px blue outline with a 2px offset on focus. The outline is yellow on ink surfaces.
- **At a limit:** hairline-grey fill with soft-ink lettering; the button stays focusable through `aria-disabled`.

### Formula row (signature)
- **At rest:** name, percent and grams on the ground, with a hairline above.
- **Editing:** the row turns yellow, its top rule and field lines turn ink, grams grow from 35px to 46px, and two equal 64px buttons open below. Each button states its step, such as "+ 1 %".
- **Behaviour:** one row is edited at a time. On touch screens the first tap marks the row and does not open the keyboard; a second tap on the number does.
- **Motion:** the buttons fade in over 0.2s with `cubic-bezier(.16, 1, .3, 1)`. Reduced-motion settings remove all transitions.

### Inputs / Fields
- **Style:** transparent, right-aligned figure with an underline and no box. Read-only values lose the underline.
- **Focus:** a 4px blue underline, or ink inside the yellow row.
- **Select:** the same underline with an ink chevron.

### Tabs, switch and disclosure
- **Tabs:** 21px text with a 4px blue underline on the active tab.
- **Switch:** 68 by 38px, ink outline, blue when on.
- **Disclosure:** a chevron before the label turns 90 degrees when open.

### Navigation
- **Header:** sticky, 60px high, ground-coloured, with a 3px ink rule. Calculators show a back arrow and title; the home page shows the logo and links.
- **Home entries:** full-width ruled rows with a large title, description and arrow. The whole row turns yellow on hover or press.
- **Footer:** solid ink, with yellow headings and links at least 48px high.

### Pinned yeast answer
- **Style:** a full-width ink bar fixed to the bottom, with the yeast type and percent on the left and a 56px yellow gram figure on the right.
- **Scope:** yeast calculator only. In the cozonac calculator every ingredient is equally important, so none is pinned.

### Printed recipe
- **Style:** one A4 page with an ink header, tinted ingredient groups, a proportional ingredient bar, colour-keyed rows and proofing stages.

## Do's and Don'ts

### Do:
- **Do** build new settings as ruled rows with the label on the left and the value on the right.
- **Do** keep touch targets at least 48px high and screen text at least 17px.
- **Do** keep text contrast at 4.5:1 or higher.
- **Do** use the shared tokens in `styles.css` for new screen styles.
- **Do** check Romanian labels at 320px wide.

### Don't:
- **Don't** put sections in card boxes or add drop shadows.
- **Don't** put values in boxed inputs; the underline marks an editable value.
- **Don't** pin an answer in the cozonac calculator or make one of its ingredients more prominent than the others.
- **Don't** recolour the printed recipe to match the screen palette.
