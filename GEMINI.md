# Fabrica de Bun - Project Context

## Project Overview
**Fabrica de Bun** ("The Good Factory") is a collection of simple, beautiful, and practical web-based tools designed for daily life, with a strong focus on baking and cooking. The project is implemented as a mobile-first, offline-capable **Progressive Web App (PWA)**.

### Main Technologies
- **Frontend:** Vanilla HTML5, CSS3, and JavaScript (ES6+).
- **Styling:** Custom CSS using CSS Variables (design system inspired by Ant Design's Illustration Theme).
- **Offline Support:** Service Workers (`sw.js`) and Web App Manifest (`manifest.json`).
- **Domain Focus:** Baking science (fermentation, ingredient calculations).

## Directory Structure & Key Files
- `index.html`: The main landing page and app directory.
- `manifest.json`: PWA configuration.
- `sw.js`: Service worker for offline functionality and caching.
- `icon.svg`: The primary brand icon.
- `Calculating Dough Proofing Times.md`: Extensive technical documentation on the science and mathematics of dough fermentation (DDT, Arrhenius equation, TXCraig1 model, etc.). This serves as the logic reference for the calculators.

### Apps / Tools
- `calculator-drojdie.html` (**Calculator Drojdie**): A sophisticated yeast and proofing time calculator based on biological and thermodynamic models.
- `cozonac-calculator.html` (**Calculator Cozonaci**): A tool for calculating ingredients for Romanian "Cozonac" based on quantity and fillings.
- `retete-curate.html` (**Rețete Curate**): A recipe extractor and manager that strips ads/noise from online recipes and saves them locally.

### Other Assets
- `calcul cozonaci.xlsx`: Excel version/prototype of the cozonac calculator logic.

## Development Conventions
- **No Build Step:** The project uses vanilla technologies and can be served directly by any web server.
- **Privacy First:** All calculations and data storage (via `localStorage`) happen locally on the user's device. No data is sent to a server.
- **Mobile-First Design:** UI components are optimized for touch and small screens, using a "Neo-brutalist" aesthetic (thick borders, sharp shadows).
- **Multilingual:** The primary language of the application is **Romanian** (`ro`).

## Building and Running
1. **Running locally:** Simply open `index.html` in a web browser.
2. **Offline Testing:** Requires a local web server (e.g., `npx serve .` or `python -m http.server`) to correctly register the Service Worker via HTTPS/localhost.
3. **PWA Installation:** After serving over a local server, the "Install" button in the UI or browser bar can be used to test the PWA installation.

## Project Guidelines
- Maintain the "Neo-brutalist" / Ant Design Illustration style for any new UI components.
- Ensure all new features work offline by updating the `sw.js` cache if necessary.
- Refer to `Calculating Dough Proofing Times.md` when modifying fermentation-related logic.
