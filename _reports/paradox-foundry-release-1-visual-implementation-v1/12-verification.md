# 12 — Verification

## Commands

```text
npm run build
npm run lint
```

## Results

- build: PASS; Next.js 14.2.29; 8 static pages generated;
- lint: 0 errors; 2 warnings in the pre-existing untracked `Paradoxicon_Collective` function files;
- build warnings: Google Fonts stylesheet download skipped; stale Browserslist data;
- required public routes: all rendered with correct H1/title;
- legacy routes: custom 404 surface confirmed for `/evidence`, `/research`, `/magazine`, `/ecosystem`, `/engage`;
- Edition 0 links: both resolve to `/principia#edition-0`;
- assets: all three load with non-empty natural dimensions when in viewport; Edition 0 remains lazy-loaded below the fold;
- responsive: all six routes checked at 1440, 1024, 768, 390 and 320 px; no overflow;
- mobile menu: opens to exactly four primary links, all 44 px high;
- theme: dark/light persisted locally;
- texture: full/reduced persisted locally; reduced mode exposes zero visible decorative SVG fields;
- source grep: no prohibited legacy links, outdated Principia definition or retired-name claims in `src`;
- scope grep: no analytics, forms or newsletter integration.

## Screenshot receipt

Six desktop, six mobile, dark/light variants and reduced-texture proof are stored in `screenshots/`. `CONTACT-SHEET.jpg` is the review index.

## Verdict basis

The implementation is technically ready for Patrick’s visual review. It remains **READY_WITH_GAPS** because identity, copy and several accessibility proofs are not yet approval-complete.
