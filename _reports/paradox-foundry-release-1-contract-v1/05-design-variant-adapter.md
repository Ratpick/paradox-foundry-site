# 05 — Design Variant Adapter

**Status:** proposed bounded adapter  
**Active shell profile:** neutral

## Purpose

Claude Design may explore Instrument, Editorial Threshold and Demonstration without changing the contract beneath them. A bounded hybrid may combine approved values, but it may not create a fourth narrative or product architecture.

## Variant dimensions

| Dimension | Neutral shell | Instrument | Editorial Threshold | Demonstration |
|---|---|---|---|---|
| Section density | balanced | compressed | open | balanced |
| Layout | single axis | single axis | editorial | demonstration-led |
| Image crop | contained | contained | threshold | evidence-led |
| Spatial transition | rule | sequence | field | sequence |
| Pattern strength | low placeholder | low | medium | off |
| Information graphics | supporting | leading | supporting | leading |
| Editorial framing | restrained | captioned | chaptered | captioned |
| Component treatment | plain | indexed | framed | indexed |

The labels above are configuration hypotheses. Claude Design may return different values or a better bounded mapping. The contract does not prescribe the visual result.

## Invariants excluded from the adapter

The following cannot vary:

- six-route set;
- four-item navigation;
- Edition 0 action and Privacy footer;
- page purpose and hierarchy;
- approved terminology;
- claim wording/status/evidence/limitations;
- public/private boundary;
- accessibility and reduced-motion requirements;
- Ludus naming and automated-vs-human review distinction;
- legal and Patrick approval gates;
- neutral substitution ability;
- no mark reconstruction;
- no new platform, route, architecture, analytics, newsletter or infrastructure.

## Bounded hybrid

A hybrid may select one approved value per adapter dimension when:

1. the result is documented as a value matrix;
2. it does not blend page purposes or claim states;
3. it does not require new components beyond the approved family;
4. it retains consistent navigation, status and evidence treatment;
5. it has one clear rule for each route rather than one-off decoration;
6. Patrick approves the matrix before implementation.

## Implementation adapter

The branch shell defines DirectionProfile data with:

- sectionDensity;
- layout;
- imageCrop;
- spatialTransition;
- patternStrength;
- informationGraphicProminence;
- editorialFraming;
- componentTreatment.

The active profile is neutral. Route contracts and evidence states are separate objects and cannot be changed by a profile.

## Exact Claude Design output request

Claude Design should return:

1. three direction studies named Instrument, Editorial Threshold and Demonstration;
2. one masthead treatment per direction at desktop and 390 px;
3. one Edition 0 hero/threshold per direction;
4. one relationship-map treatment per direction;
5. one evidence/status treatment per direction;
6. one product-card family per direction;
7. one section-transition/tessellation treatment per direction using semantic surface classes and a placeholder symbol until PF-GFX-001 approval;
8. token and component deltas, not a replacement architecture;
9. accessibility, crop, source and responsive notes;
10. an asset manifest and a recommendation with trade-offs.

Claude Design must not return a full-site build, new routes, invented copy, mark reconstruction, a claim rewrite or a deployment.

## Review method

Score each direction against:

- hierarchy clarity;
- distinction between Principia, Ludus and Engine;
- evidence visibility;
- accessibility;
- responsive integrity;
- asset/source discipline;
- substitution resilience;
- production effort;
- fit with current confirmed and inferred tokens;
- absence of unsupported claims.

The highest visual impact is not automatically the best direction. Prefer the strongest contract fit with the lowest truth, accessibility and production risk.
