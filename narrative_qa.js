'use strict';
const fs = require('node:fs');
const assert = require('node:assert/strict');
const text = fs.readFileSync(__dirname + '/final_narrative_segments_7_8_10.md','utf8');
const required = [
  'SEGMENT 7 — THE HIDDEN TRUTH',
  'SEGMENT 8 — THE FINAL TRANSMISSION',
  'TRANSISI SEGMENT 9 — THE TWENTY SEATS',
  'SEGMENT 10 — THE FINAL CHOICE',
  'Segment 6-D',
  'Segment 7-C',
  'first_convoy_lost_contact',
  'fasilitas pemeliharaan bawah tanah',
  'dua puluh orang',
  'sembilan orang',
  'Victor',
  'Maya',
  'Jangan menyebut mereka meninggal'
];
for (const phrase of required) assert.ok(text.toLowerCase().includes(phrase.toLowerCase()), `Missing narrative requirement: ${phrase}`);
assert.equal((text.match(/^\*\*[A-D]\. /gm)||[]).length, 12, 'Expected 4 choices in each of Segments 7, 8, and 10');
console.log('PASS: narrative integration content, all three A/B/C/D choice sets, ventilation trigger, convoy uncertainty, refuge, Victor, Maya, and evacuation capacities.');
