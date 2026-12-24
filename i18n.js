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
    'common.printRecipe': { ro: 'Printează rețeta', en: 'Print recipe' },
    'common.grams':       { ro: 'grame', en: 'grams' },
    'common.close':       { ro: 'Închide', en: 'Close' },
    'common.needTime':    { ro: 'Introdu un timp de dospire mai mare de 0.', en: 'Enter a proofing time above 0.' },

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
    'idx.nav.contact': { ro: 'Contact', en: 'Contact' },
    'idx.install':     { ro: 'Instalează', en: 'Install' },
    'card.drojdie.title': { ro: 'Calculator Drojdie', en: 'Yeast Calculator' },
    'card.drojdie.desc':  { ro: 'Calculează timpul de dospire al aluatului pe baza temperaturii, tipului de drojdie și compoziției. Suportă drojdie instant, uscată, proaspătă și maia naturală, cu calculator DDT și retardare la rece.', en: 'Calculate dough proofing time from temperature, yeast type and composition. Supports instant, dry and fresh yeast plus natural sourdough, with a DDT calculator and cold retard.' },
    'card.cozonac.title': { ro: 'Calculator Cozonaci', en: 'Cozonac Calculator' },
    'card.cozonac.desc':  { ro: 'Calculează exact câtă făină, lapte, ouă și umplutură ai nevoie pentru oricâți cozonaci vrei să faci — cu Mac, Nucă sau Rahat. Include calculator de drojdie bazat pe temperatura și durata fermentării.', en: 'Work out exactly how much flour, milk, eggs and filling you need for any number of cozonaci — with poppy seed, walnut or Turkish delight. Includes a yeast calculator based on fermentation temperature and time.' },
    'idx.nav.label':      { ro: 'Navigare principală', en: 'Main navigation' },
    'idx.footer.label':   { ro: 'Linkuri subsol', en: 'Footer links' },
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
    'dj.mode.group': { ro: 'Nivel de complexitate', en: 'Level of detail' },
    'dj.loaf.dec':   { ro: 'Scade numărul de pâini', en: 'Fewer loaves' },
    'dj.loaf.inc':   { ro: 'Crește numărul de pâini', en: 'More loaves' },
    'dj.loaf.title': { ro: 'Număr de pâini / aluaturi', en: 'Number of loaves / doughs' },
    'dj.loaf.hint':  { ro: 'Multiplică toate cantitățile la final', en: 'Multiplies all amounts at the end' },
    'dj.ing.title':  { ro: 'Ingrediente', en: 'Ingredients' },
    'dj.lbl.flour':  { ro: 'Făină (bază)', en: 'Flour (base)' },
    'dj.lbl.water':  { ro: 'Apă (hidratare)', en: 'Water (hydration)' },
    'dj.lbl.salt':   { ro: 'Sare', en: 'Salt' },
    'dj.lbl.doughStyle': { ro: 'Tip aluat', en: 'Dough type' },
    'dj.opt.bread':  { ro: 'Pâine', en: 'Bread' },
    'dj.opt.pizza':  { ro: 'Pizza', en: 'Pizza' },
    'dj.pizza.note': { ro: 'Calibrat după 18 rezultate din aplicația Ooni, cu drojdie uscată, la 4–10°C în frigider și 15–28°C la cameră. În rest este o estimare. Nu este formula oficială Ooni.', en: 'Calibrated on 18 results from the Ooni app, with active dry yeast, at 4–10°C in the fridge and 15–28°C at room temperature. Elsewhere it is an estimate. This is not Ooni’s official formula.' },
    'dj.pizza.outside': { ro: 'Temperatura este în afara intervalului din aplicația Ooni (1–35°C), deci rezultatul e nesigur.', en: 'The temperature is outside the range of the Ooni app (1–35°C), so this result is unreliable.' },
    'dj.lbl.yeastType': { ro: 'Tip drojdie', en: 'Yeast type' },
    'dj.opt.idy':    { ro: 'Drojdie instant (IDY)', en: 'Instant dry yeast (IDY)' },
    'dj.opt.ady':    { ro: 'Drojdie uscată (ADY)', en: 'Active dry yeast (ADY)' },
    'dj.opt.cy':     { ro: 'Drojdie proaspătă (CY)', en: 'Fresh yeast (CY)' },
    'dj.opt.sd':     { ro: 'Maia naturală', en: 'Natural sourdough' },
    'dj.lbl.yeast':  { ro: 'Drojdie', en: 'Yeast' },
    'dj.lbl.sdHydration': { ro: 'Hidratare maia', en: 'Starter hydration' },
    'dj.perLoaf':    { ro: 'Pentru o pâine', en: 'For one loaf' },
    'dj.optional':   { ro: 'Ingrediente opționale', en: 'Optional ingredients' },
    'dj.lbl.sugar':  { ro: 'Zahăr', en: 'Sugar' },
    'dj.lbl.milk':   { ro: 'Lapte', en: 'Milk' },
    'dj.lbl.eggs':   { ro: 'Ouă', en: 'Eggs' },
    'dj.lbl.fat':    { ro: 'Grăsime', en: 'Fat' },
    'dj.sf.title':   { ro: 'Calculator Drojdie Simplu', en: 'Simple Yeast Calculator' },
    'dj.cold.label': { ro: 'Fermentare la frigider', en: 'Cold (fridge) fermentation' },
    'dj.cold.hint':  { ro: 'Dospire lentă la rece (opțional)', en: 'Slow cold proofing (optional)' },
    'dj.col.fridge': { ro: 'Frigider', en: 'Fridge' },
    'dj.col.room':   { ro: 'Cameră', en: 'Room' },
    'dj.lbl.temp':   { ro: 'Temp.', en: 'Temp.' },
    'dj.lbl.time':   { ro: 'Timp', en: 'Time' },
    'dj.fr.title':   { ro: 'Fermentare', en: 'Fermentation' },
    'dj.fr.modeGroup': { ro: 'Ce calculezi', en: 'What to calculate' },
    'dj.fr.modeYeast': { ro: 'Drojdie', en: 'Yeast' },
    'dj.fr.modeTime':  { ro: 'Timp', en: 'Time' },
    'dj.lbl.doughTemp':{ ro: 'Temp. aluat', en: 'Dough temp.' },
    'dj.lbl.desiredTime': { ro: 'Timp dorit', en: 'Desired time' },
    'dj.lbl.coldProof':{ ro: 'Dospire la rece', en: 'Cold proof' },
    'dj.lbl.fridgeTemp': { ro: 'Temp. frigider', en: 'Fridge temp.' },
    'dj.lbl.ambientBefore': { ro: 'Ore ambient înainte', en: 'Ambient hours before' },
    'dj.ddt.title':  { ro: 'Calculator DDT', en: 'DDT Calculator' },
    'dj.ddt.target': { ro: 'DDT (Țintă)', en: 'DDT (Target)' },
    'dj.ddt.air':    { ro: 'Temp. aer', en: 'Air temp.' },
    'dj.ddt.flour':  { ro: 'Temp. făină', en: 'Flour temp.' },
    'dj.ddt.starter':{ ro: 'Temp. maia', en: 'Starter temp.' },
    'dj.ddt.friction': { ro: 'Frecare', en: 'Friction' },
    'dj.ddt.water':  { ro: 'Temp. apă necesară', en: 'Required water temp.' },
    'dj.res.title':  { ro: 'Rezultate', en: 'Results' },
    'dj.res.totalLabel': { ro: 'Gramaj total aluat', en: 'Total dough weight' },
    'dj.res.hydration':  { ro: 'Hidratare %', en: 'Hydration %' },
    'dj.bp.title':   { ro: 'Procentaj de brutar & Totale', en: "Baker's percentage & Totals" },
    'dj.bp.ingredient': { ro: 'Ingredient', en: 'Ingredient' },
    'dj.bp.amount':  { ro: 'Cantitate Totală', en: 'Total Amount' },
    /* drojdie dynamic */
    'dj.pctFlour':   { ro: '% făină ({s})', en: '% flour ({s})' },
    'dj.gPerLoaf':   { ro: 'g {s} / pâine', en: 'g {s} / loaf' },
    'dj.gTotal':     { ro: 'g {s} total', en: 'g {s} total' },
    'dj.equivNote':  { ro: 'Ore echivalente la {t}°C: {h} h', en: 'Equivalent hours at {t}°C: {h} h' },
    'dj.coldStages': { ro: '{a} h la {t}°C, apoi {c} h la frigider, la {f}°C', en: '{a} h at {t}°C, then {c} h in the fridge at {f}°C' },
    'dj.adyLag':     { ro: '−15 min lag ADY', en: '−15 min ADY lag' },
    'dj.ingFactor':  { ro: 'factor ingrediente ×{f}', en: 'ingredient factor ×{f}' },
    'dj.sdNote':     { ro: 'Cantitatea de maia se stabilește experimental.', en: 'Starter amount is best set experimentally.' },
    'dj.sheet.title':     { ro: 'Rețetă de aluat', en: 'Dough recipe' },
    'dj.sheet.hydration': { ro: 'Hidratare {h}', en: 'Hydration {h}' },
    'dj.sheet.waterTemp': { ro: 'Apă la {t}', en: 'Water at {t}' },
    'dj.res.time':   { ro: 'Timp estimat', en: 'Estimated time' },
    'dj.res.yeastAmt': { ro: 'Cantitate drojdie', en: 'Yeast amount' },

    /* ════════════ COZONAC ════════════ */
    'cz.docTitle': { ro: 'Calculator Cozonaci — Fabrica de Bun', en: 'Cozonac Calculator — Fabrica de Bun' },
    'cz.appTitle': { ro: 'Calculator Cozonaci', en: 'Cozonac Calculator' },
    'cz.cfg.title':   { ro: 'Număr de cozonaci', en: 'Number of cozonaci' },
    'cz.piece.poppy':   { ro: 'Cu Mac', en: 'With Poppy Seed' },
    'cz.piece.walnut':  { ro: 'Cu Nucă', en: 'With Walnut' },
    'cz.piece.delight': { ro: 'Cu Rahat', en: 'With Turkish Delight' },
    'cz.dec.poppy':   { ro: 'Scade cozonacii cu mac', en: 'Fewer with poppy seed' },
    'cz.inc.poppy':   { ro: 'Crește cozonacii cu mac', en: 'More with poppy seed' },
    'cz.dec.walnut':  { ro: 'Scade cozonacii cu nucă', en: 'Fewer with walnut' },
    'cz.inc.walnut':  { ro: 'Crește cozonacii cu nucă', en: 'More with walnut' },
    'cz.dec.delight': { ro: 'Scade cozonacii cu rahat', en: 'Fewer with Turkish delight' },
    'cz.inc.delight': { ro: 'Crește cozonacii cu rahat', en: 'More with Turkish delight' },
    'cz.sum.pieces': { ro: 'Cozonaci', en: 'Cozonaci' },
    'cz.sum.dough':  { ro: 'Aluat', en: 'Dough' },
    'cz.sum.poppy':  { ro: 'Mac', en: 'Poppy' },
    'cz.sum.walnut': { ro: 'Nucă', en: 'Walnut' },
    'cz.sum.delight':{ ro: 'Rahat', en: 'Delight' },
    'cz.base.title':   { ro: 'Proporții de bază', en: 'Base proportions' },
    'cz.acc.dough':   { ro: 'Aluat', en: 'Dough' },
    'cz.acc.poppy':   { ro: 'Umplutură Mac', en: 'Poppy Seed Filling' },
    'cz.acc.walnut':  { ro: 'Umplutură Nucă', en: 'Walnut Filling' },
    'cz.acc.delight': { ro: 'Umplutură Rahat', en: 'Turkish Delight Filling' },
    'cz.base':        { ro: 'Bază', en: 'Base' },
    'cz.tbl.ingredient': { ro: 'Ingredient', en: 'Ingredient' },
    'cz.ferm.title':  { ro: 'Calculator Drojdie', en: 'Yeast Calculator' },
    'cz.cold.label':  { ro: 'Fermentare la frigider', en: 'Cold (fridge) fermentation' },
    'cz.cold.sub':    { ro: 'Optimizează cantitatea pentru dospire la rece', en: 'Optimizes the amount for cold proofing' },
    'cz.yeastType.label': { ro: 'Tip drojdie', en: 'Yeast type' },
    'cz.opt.idy': { ro: 'Uscată instantă (IDY)', en: 'Instant dry (IDY)' },
    'cz.opt.ady': { ro: 'Uscată activă (ADY)', en: 'Active dry (ADY)' },
    'cz.opt.cy':  { ro: 'Proaspătă (CY)', en: 'Fresh (CY)' },
    'cz.stage.fridge': { ro: 'Frigider', en: 'Fridge' },
    'cz.stage.room':   { ro: 'Cameră', en: 'Room' },
    'cz.lbl.temp': { ro: 'Temp.', en: 'Temp.' },
    'cz.lbl.time': { ro: 'Timp', en: 'Time' },
    'cz.final.title':   { ro: 'Calcul final', en: 'Final calculation' },
    'cz.final.empty':   { ro: 'Alege câți cozonaci faci ca să vezi cantitățile.', en: 'Choose how many cozonaci you are making to see the amounts.' },
    'cz.section.dough':   { ro: 'Aluat total', en: 'Total dough' },
    'cz.section.poppy':   { ro: 'Umplutură Mac', en: 'Poppy Seed Filling' },
    'cz.section.walnut':  { ro: 'Umplutură Nucă', en: 'Walnut Filling' },
    'cz.section.delight': { ro: 'Umplutură Rahat', en: 'Turkish Delight Filling' },
    'cz.sheet.title':      { ro: 'Rețetă de cozonac', en: 'Cozonac recipe' },
    'cz.sheet.plainDough': { ro: 'Aluat pentru 1 cozonac', en: 'Dough for 1 cozonac' },
    /* cozonac dynamic */
    'cz.yl.idy': { ro: 'Drojdie uscată (IDY)', en: 'Instant dry yeast (IDY)' },
    'cz.yl.ady': { ro: 'Drojdie activă (ADY)', en: 'Active dry yeast (ADY)' },
    'cz.yl.cy':  { ro: 'Drojdie proaspătă (CY)', en: 'Fresh yeast (CY)' },
    'cz.pctFlour':  { ro: '% făină ({s})', en: '% flour ({s})' },
    'cz.gPerPiece': { ro: 'g {s} / buc', en: 'g {s} / piece' },
    'cz.gTotal':    { ro: 'g {s} total', en: 'g {s} total' },
    'cz.equivNote': { ro: 'Ore echivalente la {t}°C: {h} h', en: 'Equivalent hours at {t}°C: {h} h' },
    'cz.adyLag':    { ro: '−15 min lag ADY', en: '−15 min ADY lag' }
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

  function decimal(text) {
    return lang === 'ro' ? String(text).replace(/(\d)\.(\d)/g, '$1,$2') : String(text);
  }

  var api = {
    get lang() { return lang; },
    t: tr,
    f: fmt,
    decimal: decimal,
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
