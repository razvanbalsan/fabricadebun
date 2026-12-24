/*
 * check-fermentation.mjs
 * Checks the two-stage (room, then fridge) proofing maths in calculator-drojdie.html.
 * Usage: node check-fermentation.mjs
 */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const page = readFileSync(new URL('./calculator-drojdie.html', import.meta.url), 'utf8');
const between = (start, end) => page.slice(page.indexOf(start), page.indexOf(end));
const model = runInNewContext(`${between('const CT_A', 'let complexity')}
${between('function equivHoursAt25', 'function describeColdStages')}
${between('const idyFromEquivHours', 'function calculate()').split('\n')[0]}
({ equivHoursAt25, hoursToReach, equivHoursForIdy, idyFromEquivHours })`);

const cold = { ambientHours: 2, fridgeTemp: 6 };
const isClose = (actual, expected, rule) =>
  assert.ok(Math.abs(actual - expected) < 1e-6, `${rule}: expected ${expected}, got ${actual}`);

for (const hours of [1, 2, 4, 26, 72]) {
  isClose(model.hoursToReach(model.equivHoursAt25(hours, 21, cold), 21, cold), hours, 'cold proof time round-trips');
  isClose(model.hoursToReach(model.equivHoursAt25(hours, 21, null), 21, null), hours, 'warm proof time round-trips');
}
for (const idyPct of [0.05, 0.4, 2]) {
  isClose(model.idyFromEquivHours(model.equivHoursForIdy(idyPct, 1.2), 1.2), idyPct, 'yeast dose round-trips');
}
assert.ok(model.equivHoursAt25(26, 21, cold) < model.equivHoursAt25(26, 21, null), 'fridge time ferments slower than room time');
assert.equal(model.equivHoursForIdy(0, 1), Infinity, 'dough without yeast never proofs');
console.log('fermentation checks passed');
