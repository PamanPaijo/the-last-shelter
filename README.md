# THE LAST SHELTER — Branching Engine v2.2

## Files
- `engine.js`: deterministic branching engine for all ten segments.
- `test.js`: integration tests, exact ending route fixtures, Victor/refuge/transport/roster tests.
- `exhaustive.js`: enumerates all 1,048,576 raw choice paths.
- `exhaustive_chunk.js`: chunk runner used for the full exhaustive run.
- `exhaustive_report.md`: latest exhaustive simulation results.
- `narrative_trigger_spec.md`: complete trigger rules and one verified path for each ending.

## Run
Requires Node.js 18 or newer.

```bash
node test.js
node test_regression.js
node exhaustive.js
```

For a lower-memory/chunked exhaustive run:

```bash
node exhaustive_chunk.js 0 50000
```

## What v2.2 implements
- All 40 approved A/B/C/D choice transitions across the ten approved segments.
- All 16 approved endings are reachable through at least one exact choice path.
- Initial population remains 30; accepting Victor makes it 31.
- The 22 unnamed survivors remain category-only records. Thomas remains one of the three medically vulnerable survivors.
- First vehicle capacity remains 20; second vehicle capacity remains 9.
- Player and Maya remain excluded from the first vehicle while alive and present.
- Seeded, reproducible selection for lotteries.
- Event-based leadership and unity facts are recorded after Segment 7.
- Bunker status is derived from generator, power, ventilation, water, and structure conditions.
- The Segment 8 delayed-transmission branch records the first convoy as in transit with safety unconfirmed.
- The Segment 8 coordinates branch can confirm Victor's safety and enables the protected maintenance refuge for people left behind if the bunker is uninhabitable.
- Validation checks capacity, duplicates, passenger life status, Victor's location, and first-convoy location consistency.
- Ending resolution preserves the actual state and uses the approved matrix; it does not rewrite facts to fit an ending.

## Important narrative assumptions introduced in v2.2
1. **S8-D:** the first vehicle reaches the bunker but its onward route is unverified. Its 20 passengers are not declared dead; their safe arrival is unconfirmed. Because they have not reached a confirmed safe location by the end, they count as not saved for the ending state.
2. **S8-C:** the coordinates establish access to a pre-existing protected maintenance refuge adjacent to the bunker. This is necessary for E09 to be logically possible.
3. **S6-D + S7-C:** the ventilation warning is not addressed during the confrontation, ventilation fails, and the bunker becomes uninhabitable. This must be explicitly represented in Segment 7.

These are story mechanics, not random deaths. They must be reflected in the final scene text so the engine and narrative do not diverge.

## Fixes after v2.2
- Non-exact endings now show an epilogue built from the four actual states.
- Noah is included in the S9-A vulnerable priority; Daniel keeps his S9-C skill priority.
- S9-D ranks by the `health` field. All characters are currently `healthy`, so it behaves like a lottery until the story sets other conditions.
- S5-D can now reject Victor (see the trigger spec).
- S10-D no longer lets Maya be drawn as the second stayer.
- Keyboard shortcuts ignore modifier keys and key repeat.
- Run `node test_regression.js` for these checks.

## Test status
The latest focused test suite passes:
- 40 choice-position integration checks.
- 16 of 16 exact ending route fixtures.
- Victor accepted/rejected and unknown/confirmed fate checks.
- Refuge activation and safety checks.
- First-convoy unconfirmed-safety checks.
- Vehicle capacity, duplicate manifest, and roster checks.
- Explicit narrative-fact override checks.

The latest exhaustive simulation processed all `4^10 = 1,048,576` choice paths:
- Valid paths: 1,048,576
- Invalid paths: 0
- Reachable endings: 16 of 16

See `exhaustive_report.md` for the ending counts.

## Final narrative integration
- `final_narrative_segments_7_8_10.md`: final integrated prose for Segments 7, 8, and 10, plus the Segment 9 transition and continuity lock.
- `narrative_qa.js`: static narrative-integrity checks for all three A/B/C/D choice sets and required story triggers.

Run the narrative QA with:

```bash
node narrative_qa.js
```

Both `node test.js` and `node narrative_qa.js` pass. The exhaustive report records the full 1,048,576-path v2.2 run; the narrative prose addition does not change engine code or transition behavior.
