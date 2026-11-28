# THE LAST SHELTER — Exhaustive Branching Report v2.2

## Scope
- Engine version: 2.2
- All raw paths enumerated: `4^10 = 1,048,576`
- Choices per segment: A, B, C, D
- All runs used a fixed seed (`20261128`) for reproducible lottery outcomes.
- Simulation includes narrative triggers, transport confirmation, and protected refuge logic.

## Result

**PASS**

- Total paths: **1,048,576**
- Valid paths: **1,048,576**
- Invalid paths: **0**
- Reachable endings: **16 / 16**

## Ending reachability

| Ending | Reachable paths | Reachability |
|---|---:|---|
| E01 | 78,720 | Reachable |
| E02 | 205,440 | Reachable |
| E03 | 43,008 | Reachable |
| E04 | 36,480 | Reachable |
| E05 | 275,328 | Reachable |
| E06 | 109,056 | Reachable |
| E07 | 118,912 | Reachable |
| E08 | 43,392 | Reachable |
| E09 | 101,376 | Reachable |
| E10 | 3,072 | Reachable |
| E11 | 5,632 | Reachable |
| E12 | 9,216 | Reachable |
| E13 | 6,144 | Reachable |
| E14 | 8,192 | Reachable |
| E15 | 2,048 | Reachable |
| E16 | 2,560 | Reachable |
| **Total** | **1,048,576** | **All paths processed** |

## Interpretation

1. All sixteen approved ending identities have at least one exact, reproducible choice path.
2. Stable and intermediate endings are more common. Catastrophic endings are rarer and require more specific combinations.
3. E06, E14, E15, and E16 use the delayed first-convoy route in Segment 8. Twenty people remain in transit without confirmed safe arrival. They are not declared dead; their safety is unconfirmed at the end.
4. E09 uses the protected maintenance refuge enabled by Segment 8-C. This allows All Safe even though the main bunker is Uninhabitable.
5. No ending is selected randomly. Actual state is derived first and matched to the approved ending matrix.

## Focused test suite

`node test_regression.js` also passes. Counts above were re-run after the post-v2.2 logic fixes.

`node test.js` passes: 40 choice-position integration checks, 16/16 exact ending route fixtures, Victor/refuge/transport/roster checks, and explicit narrative-fact override checks.

## Scope limitation

This is a verified systems prototype. The final prose of Segments 7, 8, and 10 is now included in `final_narrative_segments_7_8_10.md`. Static narrative QA passes for the ventilation failure, the unverified first-convoy route, the protected maintenance refuge, Victor continuity, Maya consent, and vehicle capacities. The prose addition does not alter the already exhaustively tested engine transitions.


## Final narrative QA

`node narrative_qa.js` passes. It checks all three completed segment choice sets (12 A/B/C/D options total) and the required continuity anchors.
