# 03 — Visual Insertion Contract

**Status:** binding interface between structure, approved assets and later Claude Design work  
**Default:** neutral placeholder or accessible text substitute

## Universal insertion rules

Every visual asset must have:

- slot ID and route;
- production-unit or ticket ID where applicable;
- source file or approved generation record;
- creator/licence/permission state;
- status: supplied, derived, proposed, approved or rejected;
- crop and focal-point instruction;
- light/dark behaviour;
- responsive behaviour;
- informative alt text or an explicit decorative empty-alt decision;
- caption and evidence/limitation where the visual carries a claim;
- Patrick approval record.

No visual may:

- reconstruct, trace or approximate the brand mark from supplied rasters;
- imply product readiness, partnership, scale, availability or validation unsupported by the claim ledger;
- convert candidate or in-world material into a factual diagram;
- carry essential meaning only through colour, motion, spatial position or texture;
- expose private annex material.

## Slot contracts

| Slot | Purpose and routes | Accepted input | Neutral substitute | Responsive/crop | Accessibility | Release class |
|---|---|---|---|---|---|---|
| VS-01 Masthead | identity on / and /about | approved wordmark/mark master | text “Paradox Foundry” | contained; never crop mark | text identity remains; decorative mark alt empty | REQUIRED BUT SUBSTITUTABLE |
| VS-02 Edition 0 hero | threshold on /principia | approved Edition 0 key art or sample | text/status panel | focal point declared; stack below copy | meaningful alt plus caption/limitations | REQUIRED BUT SUBSTITUTABLE |
| VS-03 Tessellation | shared transitions and semantic surface hierarchy | deterministic SVG pattern from approved master | orthogonal grid or no pattern | fixed phase; density steps only | decorative; hidden from accessibility tree | REQUIRED BUT SUBSTITUTABLE |
| VS-04 Relationship map | / and /engine | approved labelled SVG | semantic relationship list | labels stay legible; stack/order at narrow width | equivalent text describes every relationship | REQUIRED BUT SUBSTITUTABLE |
| VS-05 Product cards | / and /ludus | approved image/crop per card | plain linked summaries | fixed aspect by family; no face/mark crop | alt describes information, not appearance | DESIRABLE |
| VS-06 Anatomy | /principia | approved publication diagram | labelled text outline | preserve reading order | complete text alternative | REQUIRED BUT SUBSTITUTABLE |
| VS-07 Sample spread | /principia | permissioned, source-labelled spread | approved excerpt or omission | contained; zoom must not be required | transcript/excerpt and source state | REQUIRED BUT SUBSTITUTABLE |
| VS-08 Ludus graphic | /ludus | approved static system/example | status module | no mandatory board state; fit 320 px | state described in text; no colour-only encoding | REQUIRED BUT SUBSTITUTABLE |
| VS-09 Engine map | /engine | approved boundary/workflow SVG | ordered semantic flow | connectors become explicit sequence | complete nodes/edges in text | REQUIRED BUT SUBSTITUTABLE |
| VS-10 Evidence/status | relevant sections | status iconography and rules | label, border and text | remains adjacent to claim | status written, not colour-only | RELEASE BLOCKER |
| VS-11 Founder image | /about | approved portrait with rights | biography only | face focal point; no misleading crop | useful alt or empty alt if biography duplicates it | DESIRABLE |
| VS-12 Footer | every route | approved minimal identity treatment | plain text + Privacy | no horizontal overflow | Privacy remains a real labelled link | RELEASE BLOCKER |

## Asset-state vocabulary

| State | Meaning |
|---|---|
| SUPPLIED | File exists but has not been approved for the slot. |
| DERIVED | Produced from a recorded source under an approved method. |
| PROPOSED | Candidate composition or crop. |
| APPROVED | Patrick has approved the exact file/version and use. |
| REJECTED | Must not be used. |
| HOLD | Evidence, rights, copy or source-master dependency is open. |

## Supplied brand assets

The supplied Paradoxica/Foundry raster assets are reference material. They demonstrate prior colour, typography and motif use. They do not constitute an approved vector source master for mark reconstruction or tessellation generation. Use them only after the exact file, route, crop and role are approved.

## Insertion acceptance

An insertion passes when:

1. the route builds without the asset;
2. the substitute preserves the communicative function;
3. the manifest identifies the source and rights;
4. the claim ledger covers every factual implication;
5. alt/caption decisions are recorded;
6. light, dark, narrow and high-contrast states remain legible;
7. Patrick approves the exact file and slot.
