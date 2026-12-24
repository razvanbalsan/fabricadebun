/*
 * check-fermentation.mjs
 * Checks the two-stage (room, then fridge) proofing maths and the match with the Ooni app readings in calculator-drojdie.html.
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
({ DOUGH_MODELS, YEAST_TO_IDY, equivHoursAt25, hoursToReach, equivHoursForIdy, idyFromEquivHours })`);

const cold = { ambientHours: 2, fridgeTemp: 6 };
const isClose = (actual, expected, rule) =>
  assert.ok(Math.abs(actual - expected) < 1e-6, `${rule}: expected ${expected}, got ${actual}`);

for (const [style, doughModel] of Object.entries(model.DOUGH_MODELS)) {
  for (const hours of [1, 2, 4, 26, 72]) {
    isClose(model.hoursToReach(model.equivHoursAt25(hours, 21, cold, doughModel), 21, cold, doughModel), hours, `${style} cold proof time round-trips`);
    isClose(model.hoursToReach(model.equivHoursAt25(hours, 21, null, doughModel), 21, null, doughModel), hours, `${style} warm proof time round-trips`);
  }
  for (const idyPct of [0.05, 0.4, 2]) {
    isClose(model.idyFromEquivHours(model.equivHoursForIdy(idyPct, 1.2, doughModel), 1.2, doughModel), idyPct, `${style} yeast dose round-trips`);
  }
  assert.ok(model.equivHoursAt25(26, 21, cold, doughModel) < model.equivHoursAt25(26, 21, null, doughModel), `${style} fridge time ferments slower than room time`);
  assert.equal(model.equivHoursForIdy(0, 1, doughModel), Infinity, `${style} without yeast never proofs`);
}

const { bread, pizza } = model.DOUGH_MODELS;
isClose(model.idyFromEquivHours(model.equivHoursAt25(4, 25, null, bread), 1, bread), 8.547 * 4 ** -1.548, 'bread dose is unchanged');

const flourGrams = oilPct => 1000 / (1 + 0.65 + 0.02 + oilPct / 100);
const OONI_ACTIVE_DRY_READINGS = [
  { room: [4, 20], grams: 2.9 }, { room: [4, 22], grams: 1.8 }, { room: [1, 22], grams: 13.6 },
  { room: [2, 22], grams: 5.0 }, { room: [2, 21], grams: 6.2 }, { room: [4, 21], grams: 2.3 },
  { room: [8, 21], grams: 0.8 }, { room: [8, 22], grams: 0.7 },
  { room: [4, 20], fridge: [2, 4], grams: 2.7 }, { room: [4, 20], fridge: [2, 5], grams: 2.7 },
  { room: [4, 20], fridge: [6, 4], grams: 2.5 }, { room: [4, 20], fridge: [6, 5], grams: 2.5 },
  { room: [4, 20], fridge: [12, 4], grams: 2.3 }, { room: [4, 20], fridge: [12, 5], grams: 2.2 },
  { room: [4, 20], fridge: [24, 5], grams: 1.8 },
  { room: [4, 24], fridge: [24, 10], oilPct: 0, grams: 0.7 },
  { room: [4, 28], oilPct: 0, grams: 0.5 }, { room: [8, 15], oilPct: 0, grams: 3.2 }
];
for (const { room, fridge = [0, 4], oilPct = 1.5, grams } of OONI_ACTIVE_DRY_READINGS) {
  const [roomHours, roomTempC] = room, [fridgeHours, fridgeTempC] = fridge;
  const equivHours = model.equivHoursAt25(roomHours + fridgeHours, roomTempC, { ambientHours: roomHours, fridgeTemp: fridgeTempC }, pizza);
  const yeastGrams = model.idyFromEquivHours(equivHours, 1, pizza) / model.YEAST_TO_IDY.ady / 100 * flourGrams(oilPct);
  assert.equal(yeastGrams.toFixed(1), grams.toFixed(1), `pizza ${roomHours} h at ${roomTempC}°C + ${fridgeHours} h at ${fridgeTempC}°C matches the Ooni app`);
}
console.log('fermentation checks passed');
