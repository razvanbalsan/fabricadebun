/*
 * recipe-sheet.js
 * Renders the printable one-page recipe shared by the calculators.
 * Usage: load after i18n.js, define buildRecipe() in the page and call printRecipe().
 * buildRecipe() returns { title, summary: [text], groups: [{ name, tint, rows: [{ key, name, grams, share }] }],
 * stages: [{ place: 'room' | 'fridge', name, hours, tempC }], note }.
 */
const INGREDIENT_COLORS = {
  flour: '#E9B44C', water: '#3F8FD0', milk: '#A9D3F2', eggs: '#F08A24', fat: '#F9DC6B',
  sugar: '#F29CB7', powderedSugar: '#F8CBDA', salt: '#7D8897', yeast: '#C23C3D',
  poppy: '#4B4E8C', walnut: '#9A6A3F', cocoa: '#5A3423', delight: '#D94F8A'
};

const formatGrams = grams => i18n.decimal(`${+grams.toFixed(grams < 1 ? 2 : 1)} g`);

function formatDuration(hours) {
  const totalMinutes = Math.round(hours * 60);
  const minutes = totalMinutes % 60;
  const wholeHours = `${Math.floor(totalMinutes / 60)} h`;
  return minutes ? `${wholeHours} ${minutes} min` : wholeHours;
}

function renderGroup({ name, tint, rows }) {
  const present = rows.filter(row => row.grams > 0);
  const total = present.reduce((sum, row) => sum + row.grams, 0);
  const segments = present.map(row => `<i style="flex-grow:${row.grams};background:${INGREDIENT_COLORS[row.key]}"></i>`).join('');
  const lines = present.map(row => `
    <tr>
      <th scope="row"><i style="background:${INGREDIENT_COLORS[row.key]}"></i>${row.name}</th>
      <td class="sheet-share">${i18n.decimal(row.share ?? '')}</td>
      <td class="sheet-grams">${formatGrams(row.grams)}</td>
    </tr>`).join('');
  return `
    <section class="sheet-group" style="background:${tint}">
      <h2>${name}<span>${formatGrams(total)}</span></h2>
      <div class="sheet-bar">${segments}</div>
      <table>${lines}</table>
    </section>`;
}

function renderStage({ place, name, hours, tempC }) {
  return `
    <div class="sheet-stage sheet-stage-${place}" style="flex-grow:${hours}">
      <span>${name}</span><strong>${formatDuration(hours)}</strong><span>${tempC}°C</span>
    </div>`;
}

function renderRecipeSheet() {
  const { title, summary, groups, stages, note } = buildRecipe();
  const [mainGroup, ...sideGroups] = groups.map(renderGroup);
  const activeStages = stages.filter(stage => stage.hours > 0 && isFinite(stage.hours));
  const proofing = activeStages.length
    ? `<h2>${i18n.t('dj.fr.title')}</h2><div class="sheet-stages">${activeStages.map(renderStage).join('')}</div>` : '';
  document.getElementById('sheet-title').textContent = title;
  document.getElementById('sheet-summary').innerHTML = summary.map(line => `<span>${line}</span>`).join('');
  document.getElementById('sheet-body').innerHTML = `
    <div class="sheet-groups"><div>${mainGroup}</div>${sideGroups.length ? `<div>${sideGroups.join('')}</div>` : ''}</div>
    ${proofing}
    ${note ? `<p class="sheet-note">${note}</p>` : ''}`;
}

function printRecipe() {
  renderRecipeSheet();
  window.print();
}

document.addEventListener('DOMContentLoaded', () => {
  document.body.insertAdjacentHTML('beforeend', `
    <article id="recipe-sheet">
      <header>
        <img src="icon.svg" alt="" />
        <div><h1 id="sheet-title"></h1><p id="sheet-summary"></p></div>
      </header>
      <div id="sheet-body"></div>
      <footer>Fabrica de Bun · fabricadebun.ro</footer>
    </article>`);
});
window.addEventListener('beforeprint', renderRecipeSheet);
