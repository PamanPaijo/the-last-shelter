'use strict';
const assert = require('node:assert/strict');
const E = require('./engine');
const base = ['B','D','C','A','C','A','B','B','A','C'];
let count=0;
for(let segment=0;segment<10;segment++){
  for(const choice of ['A','B','C','D']){
    const path=[...base]; path[segment]=choice;
    const result=E.runPath(path,{seed:12345});
    assert.equal(result.validation.valid,true,`invalid segment ${segment+1} choice ${choice}`);
    assert.ok(result.state.firstVehicleManifest.length<=20);
    assert.ok(result.state.secondVehicleManifest.length<=9);
    assert.equal(new Set([...result.state.firstVehicleManifest,...result.state.secondVehicleManifest]).size,
      result.state.firstVehicleManifest.length+result.state.secondVehicleManifest.length);
    count++;
  }
}

// One deterministic, human-auditable route for each of the 16 approved endings.
const ENDING_PATHS = {
  E01:'B D C A A A B B A C',
  E02:'B D C A A B B B A C',
  E03:'B D C A B A B B A C',
  E04:'B D A A B A C C A C',
  E05:'A D C A A A C B A C',
  E06:'B B B A A A D D A C',
  E07:'A D C A B B C B A C',
  E08:'B D A A B B C B A C',
  E09:'C D A A B D C C A C',
  E10:'A D B A B A C B A C',
  E11:'C D D A B B C B A C',
  E12:'A D A A B B C C A C',
  E13:'A D D A B D C B A C',
  E14:'B D D A B B C D A C',
  E15:'A D D A B D C D A C',
  E16:'C D D A B D C D A C'
};
const exactCounts = Object.fromEntries(E.ENDINGS.map(e=>[e.id,0]));
for(const [expected,pathText] of Object.entries(ENDING_PATHS)){
  const result=E.runPath(pathText.split(' '),{seed:12345});
  assert.equal(result.validation.valid,true,`${expected} path invalid`);
  assert.equal(result.ending.id,expected,`${expected} path resolved to ${result.ending.id}: ${JSON.stringify(result.actual)}`);
  assert.equal(result.ending.exact,true,`${expected} must be an exact matrix match`);
  exactCounts[expected]++;
}

// Victor rejected: unknown fate blocks All Safe unless coordinates confirm his safety.
{
  const unknown=E.runPath(['B','D','C','A','B','A','B','B','A','C'],{seed:7});
  assert.notEqual(unknown.actual.evacuation,'All Safe');
  const confirmed=E.runPath(['B','D','C','A','B','A','B','C','A','C'],{seed:7});
  assert.equal(confirmed.state.people.victor.location,'safe_refuge');
}
// Victor accepted: population is 31; first and second vehicle capacity and stay-behind roster remain valid.
{
  const r=E.runPath(['B','D','C','A','A','A','B','B','A','C'],{seed:7});
  assert.equal(r.state.initialPopulation,31);
  assert.equal(r.state.firstVehicleManifest.length,20);
  assert.equal(r.state.secondVehicleManifest.length,9);
  assert.equal(r.state.leftBehind.length,2);
}
// Delayed transmission makes the first convoy's onward safety unconfirmed; the 20-person manifest is not counted safe.
{
  const r=E.runPath(ENDING_PATHS.E06.split(' '),{seed:7});
  assert.equal(r.state.transport.firstVehicleSafe,false);
  assert.ok(r.state.firstVehicleManifest.every(id=>r.state.people[id].location==='in_transit'));
  assert.equal(r.actual.evacuation,'Majority Not Saved');
}
// Uninhabitable bunker + coordinates routes remaining occupants to the protected maintenance refuge.
{
  const r=E.runPath(ENDING_PATHS.E09.split(' '),{seed:7});
  assert.equal(r.actual.bunker,'Uninhabitable');
  assert.ok(r.state.refuge.available);
  assert.ok(r.state.refuge.occupants.length>0);
  assert.equal(r.actual.evacuation,'All Safe');
}
// Every approved matrix row resolves exactly when supplied its own target state.
for (const ending of E.ENDINGS) {
  const actual = { leadership:ending.leadership, unity:ending.unity, evacuation:ending.evacuation, bunker:ending.bunker };
  const resolved = E.resolveEnding(actual);
  assert.equal(resolved.id, ending.id);
  assert.equal(resolved.exact, true);
}
// Explicit narrative facts remain supported for scene-authored facts and epilogue integrations.
{
  const s=E.createInitialState();
  E.recordNarrativeFact(s,'leadership_rejected',7);
  E.recordNarrativeFact(s,'unity_hostile',8);
  assert.equal(E.deriveFinalState(s).leadership,'Rejected');
  assert.equal(E.deriveFinalState(s).unity,'Hostile');
}
console.log(`PASS: ${count} choice-position integration checks, 16/16 exact ending routes, Victor/refuge/transport/roster checks, and explicit narrative-fact checks.`);
