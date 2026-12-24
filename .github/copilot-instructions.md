# Fabrica de Bun — Workspace Guidelines

Romanian-language Progressive Web App with vanilla HTML/CSS/JS. Mobile-first cooking utilities with scientific calculation engines.

## Architecture

**Single-file components**: Each page is self-contained HTML with embedded CSS/JS. No build step, no framework.

- Entry: [index.html](../index.html)
- Tools: [calculator-drojdie.html](../calculator-drojdie.html), [cozonac-calculator.html](../cozonac-calculator.html), [retete-curate.html](../retete-curate.html)
- PWA: [manifest.json](../manifest.json), [sw.js](../sw.js)
- Domain knowledge: [Calculating Dough Proofing Times.md](../Calculating%20Dough%20Proofing%20Times.md)

## Design System: "Ant Design Illustration Theme"

Custom CSS tokens (copy-pasted into each HTML file):

```css
:root {
  --c-primary: #FF6B6C;     /* Coral/terracotta */
  --c-border: #5B5F97;      /* Dark blue-purple */
  --c-shadow: 4px 4px 0 #5B5F97;  /* Flat offset, no blur */
  --r: 12px; --r-lg: 16px; --r-sm: 8px;  /* Border radius */
  --lw: 3px;  /* Border thickness everywhere */
}
```

**Illustration box pattern** (apply to all interactive elements):
```css
.component {
  border: var(--lw) solid var(--c-border);
  box-shadow: var(--c-shadow);
  border-radius: var(--r);
}
```

**Critical**: Changing design tokens requires editing **all HTML files**.

## Code Conventions

### HTML Structure
- **Component pattern**: `.card` → `.card-header` (label + title + decorative SVG) + `.card-body`
- **Navigation**: Back button in `.app-bar`, offset shadow buttons for primary actions
- **Print functionality**: All pages have comprehensive print styles with branded header
  - Print button triggers `window.print()` or page-specific print function
  - Hides: navigation, buttons, interactive controls, app bars, accordions triggers
  - Shows: all content expanded, formatted tables/lists, branded "Fabrica de Bun" header
  - Formatted for A4 portrait with proper page breaks
- **Print styles**: Hide controls, expand accordions — test `@media print` after edits

### JavaScript
- **Vanilla JS only**: Direct DOM manipulation, no frameworks
- **Inline handlers**: `onclick="calculate()"`, `oninput="updateResult()"`
- **Calculation functions**: Always named `calculate()` or `calc*()` pattern
- **State management**: Read values from input fields on each calculation

### CSS
- **Single breakpoint**: `@media (max-width: 480px)` for mobile adjustments
- **Responsive first**: Test mobile layout (the primary use case)

## Language: Romanian (ro)

**All UI text in Romanian.** Preserve diacritics: `ă â î ș ț`

Common terms:
- Drojdie (yeast), Făină (flour), Apă (water)
- Temperatură (temperature), Timp (time)
- Calculează (calculate), Resetează (reset)

**Critical**: Search/replace on English terms will break the UI.

## Scientific Formulas

Baking calculations use peer-reviewed thermodynamic models. See [Calculating Dough Proofing Times.md](../Calculating%20Dough%20Proofing%20Times.md) for:

- **Q₁₀ temperature coefficient**: Fermentation rate doubles per 10°C increase
- **Arrhenius equation**: Activation energy ~83 kJ/mol for yeast
- **Yeast conversions**: Fresh (CY) → Instant (IDY) = ×0.33, Active (ADY) → IDY = ×0.8
- **DDT formula**: Desired Dough Temperature accounting for ingredient temps

**Do not modify constants** without checking source documentation.

## PWA & Caching

Service worker strategy:
- **HTML**: Network-first (always fresh)
- **Assets**: Cache-first (fonts, icons, SVG)

**After editing files**: Increment `CACHE_NAME` in [sw.js](../sw.js) (e.g., `'fabricadebun-v4'`) to bust user caches.

## Testing & Deployment

**No automated tests.** Manual validation required:

1. Input validation (edge cases, negative numbers)
2. Formula accuracy (compare with Excel prototype: `calcul cozonaci.xlsx`)
3. Print layout (Cmd/Ctrl + P)
4. Offline mode (disconnect network in DevTools)

**Local development**: Open HTML directly in browser (no server needed)  
**PWA testing**: Use `npx serve` or `python -m http.server` to enable service worker  
**Deployment**: Static hosting (GitHub Pages, Netlify, Vercel) — just push files

## Common Gotchas

1. **CSS token duplication**: Update tokens in ALL HTML files when changing colors/spacing
2. **Formula precision**: Hardcoded conversion factors based on research — verify before editing
3. **Romanian strings**: Keep diacritics intact, test character encoding (UTF-8)
4. **Cache staleness**: Users will see old HTML until cache version bumped in sw.js
5. **Mobile keyboard**: Test numeric inputs on iOS/Android — use `inputmode="decimal"` where appropriate
6. **Print layout**: Test print preview (Cmd/Ctrl + P) after any HTML/CSS changes — ensure all necessary info is visible and buttons/controls are hidden
