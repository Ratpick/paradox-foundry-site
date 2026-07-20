# 09 — Accessibility and Responsive Review

## Passed

- one H1 per route and ordered semantic sections;
- skip link and `main` landmark;
- accessible names for navigation, theme, texture and candidate assets;
- mobile menu uses `aria-controls` and `aria-expanded`;
- all visible links/buttons measured at or above 44×44 px;
- 0 px horizontal overflow on all six routes at 1440, 1024, 768, 390 and 320 px;
- information graphics retain selectable text and complete text equivalents;
- no colour-only status or connector meaning;
- focus outline: 3 px with 4 px offset;
- reduced-motion removes smooth scroll/transitions;
- reduced-texture hides all decorative tessellation;
- forced-colours CSS removes patterns/relief and restores system borders;
- Privacy uses solid colour and readable line length.

## Limitations

- the in-app browser did not advance native Tab focus through its automation bridge, so DOM order, control visibility and focus CSS were verified but a recorded end-to-end keyboard traversal remains for manual review;
- forced-colours was source-audited, not natively emulated;
- 200% was represented by the equivalent 720–768 px reflow state because native browser zoom was not exposed;
- formal screen-reader announcement and automated contrast tooling remain future independent checks.

These limitations justify `READY_WITH_GAPS`, not an accessibility-complete claim.
