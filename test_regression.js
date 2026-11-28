'use strict';
const assert = require('node:assert/strict');
const E = require('./engine');
const N = require('./narrative_data');
const run = (p, seed) => E.runPath(p.split(' '), { seed });

// Prioritas S9: 11 rentan (termasuk Noah) dan 8 terampil (termasuk Daniel) selalu naik, untuk semua S1.
for (const s1 of 'ABCD') for (let seed = 1; seed <= 300; seed++) {
  assert.ok(run(`${s1} A C A A A B B A C`, seed).state.firstVehicleManifest.includes('noah'));
  assert.ok(run(`${s1} A C A A A B B C C`, seed).state.firstVehicleManifest.includes('daniel'));
}
// S9-D: orang yang tidak sehat tidak didahulukan.
for (let seed = 1; seed <= 300; seed++) {
  const s = E.createInitialState({ seed });
  'BACAAABB'.split('').forEach((c, i) => E.processChoice(s, i + 1, c));
  E.setCharacterCondition(s, 'resident_1', { health: 'injured' });
  E.processChoice(s, 9, 'D');
  assert.ok(!s.firstVehicleManifest.includes('resident_1'));
}
// S5-D punya dua kemungkinan.
for (const s1 of 'ABCD') for (const s3 of 'ABCD') {
  const r = run(`${s1} A ${s3} A D A B B A C`, 1);
  const rejected = 'AC'.includes(s1) && 'AD'.includes(s3);
  assert.equal(r.state.victorAccepted, !rejected, `S1-${s1} S3-${s3}`);
}
// S10-D: Maya selalu berangkat.
for (const s5 of 'ABCD') for (let seed = 1; seed <= 2000; seed++) {
  assert.ok(run(`B A C A ${s5} A B B B D`, seed * 7919).state.secondVehicleManifest.includes('maya'));
}
// Epilog: cocok persis memakai naskah asli; selain itu mengikuti fakta aktual.
const values = { leadership: ['Accepted','Questioned','Rejected'], unity: ['United','Divided','Hostile'],
  evacuation: ['All Safe','Some Safe','Majority Not Saved'], bunker: ['Habitable','Damaged','Uninhabitable'] };
let combos = 0;
for (const leadership of values.leadership) for (const unity of values.unity)
for (const evacuation of values.evacuation) for (const bunker of values.bunker) {
  const actual = { leadership, unity, evacuation, bunker };
  const ending = E.resolveEnding(actual);
  const text = N.getEpilogue(ending, actual);
  assert.ok(text && !text.includes('undefined'));
  if (ending.exact) assert.equal(text, N.ENDING_NARRATIVES[ending.id].epilogue);
  else if (evacuation !== 'All Safe') assert.ok(!/Semua (orang|penyintas)/.test(text));
  combos++;
}
assert.equal(combos, 81);
console.log('PASS: prioritas S9, S5-D, S10-D (banyak seed), dan epilog 81 kombinasi.');
