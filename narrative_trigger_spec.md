# THE LAST SHELTER — Narrative Trigger System v2.2

## Purpose
This specification connects the ten existing segments and their 40 A/B/C/D choices to the four approved ending variables. It does not add segments, named survivors, or arbitrary deaths. The 22 unnamed residents remain category-only records.

## 1. Leadership legitimacy

The Segment 1 decision establishes the initial authority:
- S1-A: player self-appoints.
- S1-B: player receives group approval.
- S1-C: Daniel remains coordinator; player is not leader.
- S1-D: Daniel is selected for competence.

Final derivation:
- **Rejected:** S1-A + S5-B + S7-C, provided S3 was not C. The player self-appointed, rejected Victor, and then confronted Daniel's disclosed history without the mitigating collective review from S3-C.
- **Questioned:** S1-A or S1-C when the full rejection condition is not met.
- **Accepted:** S1-B or S1-D, unless a future authored narrative fact explicitly overrides the result.

This is about the legitimacy of the actual coordinator, not automatically the player's personal leadership.

In the rules below, "S5-B" means Victor was rejected, whether through S5-B or through S5-D.

**S5-D resolution:** Victor is rejected only if the initial mandate was weak (S1-A or S1-C) and there was a disciplinary conflict (S3-A or S3-D). Otherwise he is accepted under supervision.

## 2. Group unity

The engine requires combinations of concrete events rather than treating one disagreement as hostility.

- **Hostile:** S3-D + S5-B + S7-C. The rule violation remains unaddressed, Victor is rejected, and Daniel's history leads to direct confrontation.
- **Divided:** any of these combinations: S3-A + S5-B; S3-A + S7-C; or S4-C + S5-B.
- **United:** none of the above combinations.

The categories are mutually exclusive, with Hostile taking precedence over Divided.

## 3. Bunker condition

- **S6-A:** Marcus attempts the repair. If he is available and the system remains repairable, the generator is repaired.
- **S6-B:** power is conserved, but the temporary generator remains a limitation.
- **S6-C:** the backup generator is activated. It keeps the shelter operating but does not restore full capacity.
- **S6-D:** power rationing leaves the shelter dependent on its limited systems.
- **Critical escalation:** if S6-D is followed by S7-C, the group fails to respond to the ventilation warning during the confrontation. Ventilation fails and the bunker becomes Uninhabitable.

The S6-D + S7-C consequence is a major authored story beat and must be shown explicitly in Segment 7. It is not a random failure.

## 4. Evacuation outcome

### First convoy

The first vehicle still arrives at Segment 9 with 20 seats. However, if S8-D delays the transmission, the onward route is not verified. The vehicle departs with 20 people, but its safe arrival cannot be confirmed by the end of Segment 10. Those 20 remain `in_transit` and are not counted as safely evacuated.

This is the trigger for **Majority Not Saved**: 20 of the initial 30 or 31 people have not reached a confirmed safe location. It does not assert that they died. Their fate is unconfirmed, and the game does not falsely report them as safe.

S8-A, S8-B, and S8-C leave the first convoy's route confirmed.

### Victor

If Victor was rejected and remains outside, his fate remains unresolved unless S8-C coordinates allow the response team to confirm his safety. Unknown is never treated as confirmed safe.

### Protected maintenance refuge

S8-C also establishes access to a pre-existing protected maintenance refuge adjacent to the bunker. If the bunker is Uninhabitable, the people left behind can relocate there after the second vehicle departs. This permits E09 (All Safe + Uninhabitable) without pretending that people are safe inside an uninhabitable bunker.

The refuge is a new environmental detail, not a new segment or character. Segment 8 and Segment 10 must make its existence and use clear.

## 5. Ending route fixtures

Each path below is an exact, reproducible route through the approved 10 segments. The letters are choices for Segments 1–10 in order.

| Ending | S1–S10 path | Derived state |
|---|---|---|
| E01 — A New Dawn | B D C A A A B B A C | Accepted / United / All Safe / Habitable |
| E02 — The Lasting Light | B D C A A B B B A C | Accepted / United / All Safe / Damaged |
| E03 — A Hopeful Departure | B D C A B A B B A C | Accepted / United / Some Safe / Habitable |
| E04 — The Divided Rescue | B D A A B A C C A C | Accepted / Divided / All Safe / Habitable |
| E05 — The Question of Leadership | A D C A A A C B A C | Questioned / United / All Safe / Habitable |
| E06 — The Empty Victory | B B B A A A D D A C | Accepted / United / Majority Not Saved / Habitable |
| E07 — The Uncertain Tomorrow | A D C A B B C B A C | Questioned / United / Some Safe / Damaged |
| E08 — The Broken Alliance | B D A A B B C B A C | Accepted / Divided / Some Safe / Damaged |
| E09 — The Refuge of Doubt | C D A A B D C C A C | Questioned / Divided / All Safe / Uninhabitable |
| E10 — The Fragile Order | A D B A B A C B A C | Rejected / United / Some Safe / Habitable |
| E11 — The Hostile Shelter | C D D A B B C B A C | Questioned / Hostile / Some Safe / Damaged |
| E12 — The Unwanted Leader | A D A A B B C C A C | Rejected / Divided / All Safe / Damaged |
| E13 — Beyond the Ruins | A D D A B D C B A C | Rejected / Hostile / Some Safe / Uninhabitable |
| E14 — The Cost of Authority | B D D A B B C D A C | Accepted / Hostile / Majority Not Saved / Damaged |
| E15 — The Final Silence | A D D A B D C D A C | Rejected / Hostile / Majority Not Saved / Uninhabitable |
| E16 — No One to Lead | C D D A B D C D A C | Questioned / Hostile / Majority Not Saved / Uninhabitable |

## 6. Non-negotiable integrity rules

- No deaths are generated by the ending resolver.
- The first convoy's 20 passengers are unconfirmed, not declared dead, when S8-D is selected.
- The first vehicle remains capped at 20 and the second at 9.
- Player and Maya remain excluded from the first vehicle while alive and present.
- No passenger can appear in both manifests.
- Victor is not inside the bunker unless accepted.
- The 22 anonymous survivors remain anonymous and retain the approved category counts.
- The refuge is used only when coordinates were sent and the bunker is Uninhabitable.
- The ending resolver never rewrites actual state to force a matrix match.
