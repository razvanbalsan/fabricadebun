/* ═══════════════════════════════════════════════════════════════════
   Fabrica de Bun — shared i18n (RO / EN)
   • Language: EN if browser is English, otherwise RO. Remembered after the
     first manual switch (localStorage 'fdb-lang', shared across all apps).
   • Static text: tag it with data-i18n / data-i18n-ph / data-i18n-aria /
     data-i18n-title; <body data-i18n-title="..."> sets document.title.
   • Dynamic text (built in page JS): i18n.t('key') / i18n.f('key',{var}).
   • A RO|EN pill is auto-injected into .app-bar; switching dispatches a
     'langchange' event so pages can re-render generated content.
   Loaded in <head> (synchronous) so window.i18n exists for inline scripts.
   ═══════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var STORE_KEY = 'fdb-lang';

  var DICT = {
    /* ── common ───────────────────────────────────────────────────── */
    'common.back':        { ro: 'Înapoi', en: 'Back' },
    'common.print':       { ro: 'Printează', en: 'Print' },
    'common.open':        { ro: 'Deschide', en: 'Open' },

    /* ── ingredient names (shared) ────────────────────────────────── */
    'ing.flour':   { ro: 'Făină', en: 'Flour' },
    'ing.water':   { ro: 'Apă', en: 'Water' },
    'ing.salt':    { ro: 'Sare', en: 'Salt' },
    'ing.sugar':   { ro: 'Zahăr', en: 'Sugar' },
    'ing.milk':    { ro: 'Lapte', en: 'Milk' },
    'ing.eggs':    { ro: 'Ouă', en: 'Eggs' },
    'ing.fat':     { ro: 'Grăsime', en: 'Fat' },
    'ing.butter':  { ro: 'Unt', en: 'Butter' },
    'ing.yeast':   { ro: 'Drojdie', en: 'Yeast' },
    'ing.starter': { ro: 'Maia', en: 'Starter' },
    'ing.poppy':   { ro: 'Mac', en: 'Poppy seed' },
    'ing.walnut':  { ro: 'Nucă', en: 'Walnut' },
    'ing.cocoa':   { ro: 'Cacao', en: 'Cocoa' },
    'ing.delight': { ro: 'Rahat', en: 'Turkish delight' },
    'ing.powderedSugar': { ro: 'Zahăr pudră', en: 'Powdered sugar' },
    'ing.total':   { ro: 'Total', en: 'Total' },

    /* ════════════ INDEX (landing) ════════════ */
    'idx.docTitle': { ro: 'Fabrica de Bun — Instrumente simple, rezultate extraordinare', en: 'Fabrica de Bun — Simple tools, extraordinary results' },
    'idx.nav.apps':    { ro: 'Aplicații', en: 'Apps' },
    'idx.nav.about':   { ro: 'Despre', en: 'About' },
    'idx.nav.contact': { ro: 'Contact', en: 'Contact' },
    'idx.install':     { ro: 'Instalează', en: 'Install' },
    'idx.hero.subtitle': { ro: 'Aplicații simple, utile și frumoase — create cu grijă pentru lucrurile care contează în fiecare zi.', en: 'Simple, useful and beautiful apps — crafted with care for the things that matter every day.' },
    'idx.hero.cta':    { ro: 'Explorează aplicațiile', en: 'Explore the apps' },
    'idx.hero.more':   { ro: 'Află mai mult', en: 'Learn more' },
    'idx.stat.active': { ro: 'Aplicații active', en: 'Active apps' },
    'idx.stat.dev':    { ro: 'În dezvoltare', en: 'In development' },
    'idx.stat.free':   { ro: 'Gratuit', en: 'Free' },
    'idx.stat.pwa':    { ro: 'Instalabil', en: 'Installable' },
    'idx.section.eyebrow': { ro: 'Aplicații', en: 'Apps' },
    'idx.section.title':   { ro: 'Alege instrumentul potrivit', en: 'Choose the right tool' },
    'idx.chip.all':        { ro: 'Toate', en: 'All' },
    'cat.kitchen':  { ro: 'Bucătărie', en: 'Kitchen' },
    'cat.planning': { ro: 'Planificare', en: 'Planning' },
    'cat.collection': { ro: 'Colecție', en: 'Collection' },
    'badge.new':    { ro: 'Nou', en: 'New' },
    'badge.soon':   { ro: 'În curând', en: 'Coming soon' },
    'badge.soonBtn': { ro: 'În lucru', en: 'In progress' },
    'card.drojdie.title': { ro: 'Calculator Drojdie', en: 'Yeast Calculator' },
    'card.drojdie.desc':  { ro: 'Calculează timpul de dospire al aluatului pe baza temperaturii, tipului de drojdie și compoziției. Suportă drojdie instant, uscată, proaspătă și maia naturală, cu calculator DDT și retardare la rece.', en: 'Calculate dough proofing time from temperature, yeast type and composition. Supports instant, dry and fresh yeast plus natural sourdough, with a DDT calculator and cold retard.' },
    'card.cozonac.title': { ro: 'Calculator Cozonaci', en: 'Cozonac Calculator' },
    'card.cozonac.desc':  { ro: 'Calculează exact câtă făină, lapte, ouă și umplutură ai nevoie pentru oricâți cozonaci vrei să faci — cu Mac, Nucă sau Rahat. Include calculator de drojdie bazat pe temperatura și durata fermentării.', en: 'Work out exactly how much flour, milk, eggs and filling you need for any number of cozonaci — with poppy seed, walnut or Turkish delight. Includes a yeast calculator based on fermentation temperature and time.' },
    'card.retete.title':  { ro: 'Rețete Curate', en: 'Clean Recipes' },
    'card.retete.desc':   { ro: 'Extrage orice rețetă de pe internet fără reclame, comentarii sau zgomot. Salvează-le local în browser, bifează ingredientele pe măsură ce gătești și printează oricând.', en: 'Extract any recipe from the web without ads, comments or clutter. Save them locally in your browser, check off ingredients as you cook, and print anytime.' },
    'card.planner.title': { ro: 'Planificator Meniu', en: 'Meal Planner' },
    'card.planner.desc':  { ro: 'Organizează mesele pentru întreaga săptămână cu drag-and-drop. Generează automat lista de cumpărături pornind de la meniu și salvează planurile preferate.', en: 'Plan meals for the whole week with drag-and-drop. Generate a shopping list from your menu automatically and save your favorite plans.' },
    'card.jurnal.title':  { ro: 'Jurnal de Bucătărie', en: 'Kitchen Journal' },
    'card.jurnal.desc':   { ro: 'Salvează și organizează rețetele tale favorite direct în browser. Adaugă notițe, fotografii și evaluări. Totul rămâne pe dispozitivul tău, fără cont sau cloud.', en: 'Save and organize your favorite recipes right in the browser. Add notes, photos and ratings. Everything stays on your device — no account or cloud.' },
    'tag.yeast':   { ro: 'Drojdie', en: 'Yeast' },
    'tag.recipes': { ro: 'Rețete', en: 'Recipes' },
    'idx.footer.tagline': { ro: 'Instrumente simple, rezultate extraordinare.', en: 'Simple tools, extraordinary results.' },
    'idx.footer.apps':    { ro: 'Aplicații', en: 'Apps' },
    'idx.footer.info':    { ro: 'Informații', en: 'Information' },
    'idx.footer.allApps': { ro: 'Toate aplicațiile', en: 'All apps' },
    'idx.footer.made':    { ro: 'Creat cu drag în România', en: 'Made with love in Romania' },
    'idx.banner.title':   { ro: 'Instalează Fabrica de Bun', en: 'Install Fabrica de Bun' },
    'idx.banner.sub':     { ro: 'Acces rapid și offline', en: 'Fast, offline access' },

    /* ════════════ DROJDIE (yeast calculator) ════════════ */
    'dj.docTitle':   { ro: 'Calculator Drojdie — Fabrica de Bun', en: 'Yeast Calculator — Fabrica de Bun' },
    'dj.appTitle':   { ro: 'Calculator Drojdie', en: 'Yeast Calculator' },
    'dj.mode.simple':{ ro: 'Simplu', en: 'Simple' },
    'dj.mode.sci':   { ro: 'Științific', en: 'Scientific' },
    'dj.loaf.title': { ro: 'Număr de pâini / aluaturi', en: 'Number of loaves / doughs' },
    'dj.loaf.hint':  { ro: 'Multiplică toate cantitățile la final', en: 'Multiplies all amounts at the end' },
    'dj.ing.eyebrow':{ ro: 'Rețetă', en: 'Recipe' },
    'dj.ing.title':  { ro: 'Ingrediente', en: 'Ingredients' },
    'dj.lbl.flour':  { ro: 'Făină (bază)', en: 'Flour (base)' },
    'dj.lbl.water':  { ro: 'Apă (hidratare)', en: 'Water (hydration)' },
    'dj.lbl.salt':   { ro: 'Sare', en: 'Salt' },
    'dj.lbl.yeastType': { ro: 'Tip drojdie', en: 'Yeast type' },
    'dj.opt.idy':    { ro: 'Drojdie instant (IDY)', en: 'Instant dry yeast (IDY)' },
    'dj.opt.ady':    { ro: 'Drojdie uscată (ADY)', en: 'Active dry yeast (ADY)' },
    'dj.opt.cy':     { ro: 'Drojdie proaspătă (CY)', en: 'Fresh yeast (CY)' },
    'dj.opt.sd':     { ro: 'Maia naturală', en: 'Natural sourdough' },
    'dj.lbl.yeast':  { ro: 'Drojdie', en: 'Yeast' },
    'dj.lbl.sdHydration': { ro: 'Hidratare maia', en: 'Starter hydration' },
    'dj.optional':   { ro: 'Ingrediente opționale', en: 'Optional ingredients' },
    'dj.lbl.sugar':  { ro: 'Zahăr', en: 'Sugar' },
    'dj.lbl.milk':   { ro: 'Lapte', en: 'Milk' },
    'dj.lbl.eggs':   { ro: 'Ouă', en: 'Eggs' },
    'dj.lbl.fat':    { ro: 'Grăsime', en: 'Fat' },
    'dj.opt.suffix': { ro: '(opțional)', en: '(optional)' },
    'dj.sf.eyebrow': { ro: 'Fermentare', en: 'Fermentation' },
    'dj.sf.title':   { ro: 'Calculator Drojdie Simplu', en: 'Simple Yeast Calculator' },
    'dj.cold.label': { ro: 'Fermentare la frigider', en: 'Cold (fridge) fermentation' },
    'dj.cold.hint':  { ro: 'Dospire lentă la rece (opțional)', en: 'Slow cold proofing (optional)' },
    'dj.col.fridge': { ro: 'Frigider', en: 'Fridge' },
    'dj.col.room':   { ro: 'Cameră', en: 'Room' },
    'dj.lbl.temp':   { ro: 'Temp.', en: 'Temp.' },
    'dj.lbl.time':   { ro: 'Timp', en: 'Time' },
    'dj.fr.eyebrow': { ro: 'Calcul', en: 'Calculation' },
    'dj.fr.title':   { ro: 'Fermentare', en: 'Fermentation' },
    'dj.fr.modeYeast': { ro: 'Drojdie', en: 'Yeast' },
    'dj.fr.modeTime':  { ro: 'Timp', en: 'Time' },
    'dj.lbl.doughTemp':{ ro: 'Temp. aluat', en: 'Dough temp.' },
    'dj.lbl.desiredTime': { ro: 'Timp dorit', en: 'Desired time' },
    'dj.lbl.coldProof':{ ro: 'Dospire la rece', en: 'Cold proof' },
    'dj.lbl.fridgeTemp': { ro: 'Temp. frigider', en: 'Fridge temp.' },
    'dj.lbl.ambientBefore': { ro: 'Ore ambient înainte', en: 'Ambient hours before' },
    'dj.ddt.eyebrow':{ ro: 'Fizică', en: 'Physics' },
    'dj.ddt.title':  { ro: 'Calculator DDT', en: 'DDT Calculator' },
    'dj.ddt.target': { ro: 'DDT (Țintă)', en: 'DDT (Target)' },
    'dj.ddt.air':    { ro: 'Temp. aer', en: 'Air temp.' },
    'dj.ddt.flour':  { ro: 'Temp. făină', en: 'Flour temp.' },
    'dj.ddt.starter':{ ro: 'Temp. maia', en: 'Starter temp.' },
    'dj.ddt.friction': { ro: 'Frecare', en: 'Friction' },
    'dj.ddt.water':  { ro: 'Temp. apă necesară', en: 'Required water temp.' },
    'dj.res.eyebrow':{ ro: 'Output', en: 'Output' },
    'dj.res.title':  { ro: 'Rezultate', en: 'Results' },
    'dj.res.totalLabel': { ro: 'Gramaj total aluat', en: 'Total dough weight' },
    'dj.res.yeastPct':   { ro: 'Drojdie %', en: 'Yeast %' },
    'dj.res.hydration':  { ro: 'Hidratare %', en: 'Hydration %' },
    'dj.bp.eyebrow': { ro: 'Referință', en: 'Reference' },
    'dj.bp.title':   { ro: 'Procentaj de brutar & Totale', en: "Baker's percentage & Totals" },
    'dj.bp.ingredient': { ro: 'Ingredient', en: 'Ingredient' },
    'dj.bp.amount':  { ro: 'Cantitate Totală', en: 'Total Amount' },
    'dj.bp.pct':     { ro: '%', en: '%' },
    /* drojdie dynamic */
    'dj.pctFlour':   { ro: '% făină ({s})', en: '% flour ({s})' },
    'dj.gPerLoaf':   { ro: 'g {s} / pâine', en: 'g {s} / loaf' },
    'dj.gTotal':     { ro: 'g {s} total', en: 'g {s} total' },
    'dj.equivNote':  { ro: 'Ore echivalente la {t}°C: {h} h', en: 'Equivalent hours at {t}°C: {h} h' },
    'dj.adyLag':     { ro: '−15 min lag ADY', en: '−15 min ADY lag' },
    'dj.ingFactor':  { ro: 'factor ingrediente ×{f}', en: 'ingredient factor ×{f}' },
    'dj.sdNote':     { ro: 'Cantitatea de maia se stabilește experimental.', en: 'Starter amount is best set experimentally.' },
    'dj.res.time':   { ro: 'Timp estimat', en: 'Estimated time' },
    'dj.res.yeastAmt': { ro: 'Cantitate drojdie', en: 'Yeast amount' },
    'dj.short.starter': { ro: 'Maia', en: 'Starter' },

    /* ════════════ COZONAC ════════════ */
    'cz.docTitle': { ro: 'Calculator Cozonaci — Fabrica de Bun', en: 'Cozonac Calculator — Fabrica de Bun' },
    'cz.appTitle': { ro: 'Calculator Cozonaci', en: 'Cozonac Calculator' },
    'cz.cfg.eyebrow': { ro: 'Configurare', en: 'Setup' },
    'cz.cfg.title':   { ro: 'Număr de cozonaci', en: 'Number of cozonaci' },
    'cz.piece.poppy':   { ro: 'Cu Mac', en: 'With Poppy Seed' },
    'cz.piece.walnut':  { ro: 'Cu Nucă', en: 'With Walnut' },
    'cz.piece.delight': { ro: 'Cu Rahat', en: 'With Turkish Delight' },
    'cz.sum.pieces': { ro: 'Cozonaci', en: 'Cozonaci' },
    'cz.sum.dough':  { ro: 'Aluat', en: 'Dough' },
    'cz.sum.poppy':  { ro: 'Mac', en: 'Poppy' },
    'cz.sum.walnut': { ro: 'Nucă', en: 'Walnut' },
    'cz.sum.delight':{ ro: 'Rahat', en: 'Delight' },
    'cz.base.eyebrow': { ro: 'Ingrediente', en: 'Ingredients' },
    'cz.base.title':   { ro: 'Proporții de bază', en: 'Base proportions' },
    'cz.acc.dough':   { ro: 'Aluat', en: 'Dough' },
    'cz.acc.poppy':   { ro: 'Umplutură Mac', en: 'Poppy Seed Filling' },
    'cz.acc.walnut':  { ro: 'Umplutură Nucă', en: 'Walnut Filling' },
    'cz.acc.delight': { ro: 'Umplutură Rahat', en: 'Turkish Delight Filling' },
    'cz.base':        { ro: 'Bază', en: 'Base' },
    'cz.tbl.ingredient': { ro: 'Ingredient', en: 'Ingredient' },
    'cz.tbl.amount':  { ro: 'Cantitate', en: 'Amount' },
    'cz.tbl.pct':     { ro: '%', en: '%' },
    'cz.ferm.eyebrow':{ ro: 'Fermentare', en: 'Fermentation' },
    'cz.ferm.title':  { ro: 'Calculator Drojdie', en: 'Yeast Calculator' },
    'cz.cold.label':  { ro: 'Fermentare la frigider', en: 'Cold (fridge) fermentation' },
    'cz.cold.sub':    { ro: 'Optimizează cantitatea pentru dospire la rece', en: 'Optimizes the amount for cold proofing' },
    'cz.yeastType.label': { ro: 'Tip drojdie', en: 'Yeast type' },
    'cz.yeastType.sub':   { ro: 'Alege tipul de drojdie folosit', en: 'Choose the yeast type used' },
    'cz.opt.idy': { ro: 'Uscată instantă (IDY)', en: 'Instant dry (IDY)' },
    'cz.opt.ady': { ro: 'Uscată activă (ADY)', en: 'Active dry (ADY)' },
    'cz.opt.cy':  { ro: 'Proaspătă (CY)', en: 'Fresh (CY)' },
    'cz.stage.fridge': { ro: 'Frigider', en: 'Fridge' },
    'cz.stage.room':   { ro: 'Cameră', en: 'Room' },
    'cz.lbl.temp': { ro: 'Temp.', en: 'Temp.' },
    'cz.lbl.time': { ro: 'Timp', en: 'Time' },
    'cz.res.gPerPiece': { ro: 'g / buc', en: 'g / piece' },
    'cz.res.gTotal':    { ro: 'g total', en: 'g total' },
    'cz.final.eyebrow': { ro: 'Rezultat', en: 'Result' },
    'cz.final.title':   { ro: 'Calcul final', en: 'Final calculation' },
    'cz.print':         { ro: 'Printează rețeta', en: 'Print recipe' },
    'cz.section.dough':   { ro: 'Aluat total', en: 'Total dough' },
    'cz.section.poppy':   { ro: 'Umplutură Mac', en: 'Poppy Seed Filling' },
    'cz.section.walnut':  { ro: 'Umplutură Nucă', en: 'Walnut Filling' },
    'cz.section.delight': { ro: 'Umplutură Rahat', en: 'Turkish Delight Filling' },
    /* cozonac dynamic */
    'cz.yl.idy': { ro: 'Drojdie uscată (IDY)', en: 'Instant dry yeast (IDY)' },
    'cz.yl.ady': { ro: 'Drojdie activă (ADY)', en: 'Active dry yeast (ADY)' },
    'cz.yl.cy':  { ro: 'Drojdie proaspătă (CY)', en: 'Fresh yeast (CY)' },
    'cz.pctFlour':  { ro: '% făină ({s})', en: '% flour ({s})' },
    'cz.gPerPiece': { ro: 'g {s} / buc', en: 'g {s} / piece' },
    'cz.gTotal':    { ro: 'g {s} total', en: 'g {s} total' },
    'cz.equivNote': { ro: 'Ore echivalente la {t}°C: {h} h', en: 'Equivalent hours at {t}°C: {h} h' },
    'cz.adyLag':    { ro: '−15 min lag ADY', en: '−15 min ADY lag' },

    /* ════════════ REȚETE CURATE ════════════ */
    'rc.docTitle': { ro: 'Rețete Curate — Fabrica de Bun', en: 'Clean Recipes — Fabrica de Bun' },
    'rc.appTitle': { ro: 'Rețete Curate', en: 'Clean Recipes' },
    'rc.tab.extract': { ro: 'Extrage rețetă', en: 'Extract recipe' },
    'rc.tab.saved':   { ro: 'Rețetele mele', en: 'My recipes' },
    'rc.url.title':   { ro: 'Extrage o rețetă', en: 'Extract a recipe' },
    'rc.url.sub':     { ro: 'Lipește adresa oricărei pagini cu rețetă — reclame, comentarii și zgomot dispar automat.', en: 'Paste the address of any recipe page — ads, comments and clutter disappear automatically.' },
    'rc.url.ph':      { ro: 'https://www.jamieoliver.com/recipes/...', en: 'https://www.jamieoliver.com/recipes/...' },
    'rc.url.aria':    { ro: 'URL rețetă', en: 'Recipe URL' },
    'rc.extract':     { ro: 'Extrage', en: 'Extract' },
    'rc.examples':    { ro: 'Exemple:', en: 'Examples:' },
    'rc.err.title':   { ro: 'Nu s-a putut extrage rețeta', en: "Couldn't extract the recipe" },
    'rc.retry':       { ro: 'Încearcă din nou', en: 'Try again' },
    'rc.saved.emptyTitle': { ro: 'Nicio rețetă salvată', en: 'No saved recipes' },
    'rc.saved.emptyBody':  { ro: 'Extrage prima ta rețetă din tab-ul "Extrage rețetă" și salveaz-o aici.', en: 'Extract your first recipe from the "Extract recipe" tab and save it here.' },
    'rc.saved.emptyBtn':   { ro: 'Extrage o rețetă', en: 'Extract a recipe' },
    'rc.search.ph':   { ro: 'Caută în rețete...', en: 'Search recipes...' },
    'rc.search.aria': { ro: 'Caută rețete', en: 'Search recipes' },
    'rc.detail.print':  { ro: 'Printează rețeta', en: 'Print recipe' },
    'rc.detail.delete': { ro: 'Șterge rețeta', en: 'Delete recipe' },
    /* retete dynamic */
    'rc.meta.prep':  { ro: 'Preparare', en: 'Prep' },
    'rc.meta.cook':  { ro: 'Gătire', en: 'Cook' },
    'rc.meta.servings': { ro: 'Porții', en: 'Servings' },
    'rc.word.prep':  { ro: 'preparare', en: 'prep' },
    'rc.word.cook':  { ro: 'gătire', en: 'cook' },
    'rc.word.total': { ro: 'total', en: 'total' },
    'rc.word.servings': { ro: 'porții', en: 'servings' },
    'rc.save':       { ro: 'Salvează rețeta', en: 'Save recipe' },
    'rc.saved.already': { ro: 'Deja salvată', en: 'Already saved' },
    'rc.preview.full':  { ro: 'Previzualizare completă', en: 'Full preview' },
    'rc.sec.ingredients': { ro: 'Ingrediente', en: 'Ingredients' },
    'rc.sec.steps':       { ro: 'Mod de preparare', en: 'Instructions' },
    'rc.reset':      { ro: 'Resetează', en: 'Reset' },
    'rc.by':         { ro: 'de {a}', en: 'by {a}' },
    'rc.source':     { ro: 'Sursa originală', en: 'Original source' },
    'rc.noIngredients': { ro: 'Niciun ingredient găsit.', en: 'No ingredients found.' },
    'rc.noSteps':       { ro: 'Niciun pas găsit.', en: 'No steps found.' },
    'rc.defaultTitle':  { ro: 'Rețetă', en: 'Recipe' },
    'rc.toast.saved':   { ro: 'Rețeta a fost salvată!', en: 'Recipe saved!' },
    'rc.toast.saveErr': { ro: 'Eroare la salvare: {m}', en: 'Save error: {m}' },
    'rc.toast.deleted': { ro: 'Rețeta a fost ștearsă.', en: 'Recipe deleted.' },
    'rc.toast.deleteErr': { ro: 'Eroare la ștergere.', en: 'Delete error.' },
    'rc.confirm.delete':  { ro: 'Ștergi această rețetă?', en: 'Delete this recipe?' },
    'rc.count.filtered':  { ro: '{n} din {total} rețete', en: '{n} of {total} recipes' },
    'rc.count.one':       { ro: '{n} rețetă', en: '{n} recipe' },
    'rc.count.many':      { ro: '{n} rețete', en: '{n} recipes' },
    'rc.noMatch':    { ro: 'Nicio rețetă nu corespunde căutării.', en: 'No recipe matches your search.' },
    'rc.err.badUrl': { ro: 'Te rog introdu un URL valid care începe cu https://', en: 'Please enter a valid URL starting with https://' },
    'rc.err.fetch':  { ro: 'Eroare la accesarea paginii (cod {code}).', en: 'Error accessing the page (code {code}).' },
    'rc.err.noRecipe': { ro: 'Nu s-a găsit nicio rețetă structurată pe această pagină.\nUnele site-uri nu includ date structurate sau blochează accesul extern.', en: 'No structured recipe was found on this page.\nSome sites do not include structured data or block external access.' },
    'rc.err.network': { ro: 'Nu s-a putut accesa pagina. Verifică linkul și conexiunea, apoi încearcă din nou.', en: "Couldn't reach the page. Check the link and your connection, then try again." },
    'rc.err.unknown': { ro: 'A apărut o eroare necunoscută.', en: 'An unknown error occurred.' },
    'rc.dur.h':      { ro: '{h}h', en: '{h}h' },
    'rc.dur.min':    { ro: '{m}min', en: '{m}min' },
    'rc.dur.hmin':   { ro: '{h}h {m}min', en: '{h}h {m}min' }
  };

  function detect() {
    try { var s = localStorage.getItem(STORE_KEY); if (s === 'ro' || s === 'en') return s; } catch (e) {}
    var n = (navigator.language || navigator.userLanguage || 'ro').toLowerCase();
    return n.indexOf('en') === 0 ? 'en' : 'ro';
  }
  var lang = detect();

  function tr(key) {
    var e = DICT[key];
    if (!e) { if (window.console) console.warn('[i18n] missing key:', key); return key; }
    return (e[lang] != null ? e[lang] : e.ro);
  }
  function fmt(key, vars) {
    var s = tr(key);
    if (vars) for (var k in vars) s = s.split('{' + k + '}').join(vars[k]);
    return s;
  }

  function applyStatic() {
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var e = DICT[el.getAttribute('data-i18n')];
      if (e) el.textContent = (e[lang] != null ? e[lang] : e.ro);
      else if (window.console) console.warn('[i18n] missing key:', el.getAttribute('data-i18n'));
    });
    [['data-i18n-ph', 'placeholder'], ['data-i18n-aria', 'aria-label'], ['data-i18n-title', 'title']].forEach(function (p) {
      document.querySelectorAll('[' + p[0] + ']').forEach(function (el) {
        var e = DICT[el.getAttribute(p[0])];
        if (e) el.setAttribute(p[1], (e[lang] != null ? e[lang] : e.ro));
      });
    });
    var bodyKey = document.body && document.body.getAttribute('data-i18n-title');
    if (bodyKey && DICT[bodyKey]) document.title = (DICT[bodyKey][lang] != null ? DICT[bodyKey][lang] : DICT[bodyKey].ro);
    document.documentElement.lang = lang;
  }

  function markToggle() {
    document.querySelectorAll('.lang-toggle button').forEach(function (b) {
      var on = b.getAttribute('data-lang') === lang;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', String(on));
    });
  }

  function buildToggle() {
    var bar = document.querySelector('.app-bar');
    if (!bar || bar.querySelector('.lang-toggle')) return;
    var wrap = document.createElement('div');
    wrap.className = 'lang-toggle';
    ['ro', 'en'].forEach(function (l) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = l.toUpperCase();
      b.setAttribute('data-lang', l);
      b.setAttribute('aria-label', l === 'ro' ? 'Română' : 'English');
      b.addEventListener('click', function () { api.set(l); });
      wrap.appendChild(b);
    });
    bar.appendChild(wrap);
    markToggle();
  }

  var api = {
    get lang() { return lang; },
    t: tr,
    f: fmt,
    set: function (l) {
      if (l !== 'ro' && l !== 'en') return;
      if (l !== lang) { lang = l; try { localStorage.setItem(STORE_KEY, l); } catch (e) {} }
      applyStatic();
      markToggle();
      document.dispatchEvent(new CustomEvent('langchange', { detail: { lang: lang } }));
    },
    apply: applyStatic,
    onChange: function (fn) { document.addEventListener('langchange', function (e) { fn(e.detail.lang); }); }
  };
  window.i18n = api;

  function init() { buildToggle(); applyStatic(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
