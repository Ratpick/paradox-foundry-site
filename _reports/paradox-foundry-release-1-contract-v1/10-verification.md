# 10 — Verification

**Verification date:** 18 July 2026  
**Branch:** codex/release-1-contract-v1  
**Verdict:** PASS WITH DOCUMENTED DECISIONS

## A. Contract completeness

| Check | Result |
|---|---|
| Main contract plus files 01–10 present | PASS |
| DOCX present and rendered | PASS — 53 pages rendered and visually inspected |
| Google Docs export note present | PASS |
| Six fixed routes recorded exactly | PASS |
| No /evidence route authorised | PASS |
| Four requirement classes used | PASS |
| All 20 graphics units classified | PASS |
| Twelve insertion slots specified | PASS |
| Principia Paradoxica governing distinction amended | PASS |
| Eleven semantic surface/fallback interfaces recorded | PASS |
| Three directions plus bounded hybrid specified | PASS |
| Exactly ten tickets | PASS |
| PF-GFX-001 and PF-GFX-015–019 mapped once each | PASS |
| Patrick decision sheet remains explicitly unchecked | PASS |

## B. Automated-check reconciliation

**Runner:** /Users/patricktreloar/Documents/GitHub/ParadoxEngine_Brane/brane/edition-0-chamber/test/run-tests.js  
**Runner SHA-256:** 3003f5c41fa5ab96e9115e80cfdddfb76dae78d73537fce938b362c1358fec61  
**Repository HEAD observed:** 17c66582b9394cbb8cf62d0f305269576840c5c1  
**Run result:** 12 PASS lines, then ALL TESTS PASS.

The source contains one check-function definition and 12 check calls. Counting the suite completion line or the function definition as a test caused the earlier discrepancy. The resolved technical count is 12/12 named checks.

## C. Code verification

| Check | Result | Evidence |
|---|---|---|
| Baseline build before patch | PASS | legacy route table generated |
| Final npm run build | PASS | all six routes statically generated |
| Type checking | PASS | Next.js build phase |
| npm run lint | PASS WITH 2 UNRELATED WARNINGS | warnings occur only in pre-existing untracked Paradoxicon_Collective functions |
| git diff --check | PASS | no whitespace errors after cleanup |
| Direction profile separated from route/claim data | PASS | src/contracts/release1.ts |
| Mark reconstruction absent | PASS | VisualSlot and neutral CSS grid contain no mark geometry |
| No new dependencies/infrastructure | PASS | package files unchanged |
| Neutral surface data attributes only | PASS | src/contracts/release1.ts and release1 components |

### Final build routes

- /
- /about
- /engine
- /ludus
- /principia
- /privacy
- framework /404

The build emitted one non-fatal warning because the isolated environment could not fetch Google Fonts for optimisation. Compilation and static generation passed.

## D. HTTP verification

| Path | Expected | Observed |
|---|---:|---:|
| / | 200 | 200 |
| /principia | 200 | 200 |
| /ludus | 200 | 200 |
| /engine | 200 | 200 |
| /about | 200 | 200 |
| /privacy | 200 | 200 |
| /research | 404 | 404 |
| /magazine | 404 | 404 |
| /ecosystem | 404 | 404 |
| /engage | 404 | 404 |
| /evidence | 404 | 404 |

## E. Browser and responsive verification

| Check | Result |
|---|---|
| Desktop Home hierarchy and slot layout | PASS |
| 390 × 844 Home viewport | PASS |
| Body width equals viewport width at 390 px | PASS — 390/390 |
| Primary navigation visible | PASS |
| Edition 0 target size | PASS — 44 px high |
| Theme target size | PASS — 44 px high |
| Theme changes document state and colours | PASS |
| One H1 per fixed route | PASS |
| Correct fixed nav links on every route | PASS |
| No browser console errors | PASS |
| Status labels are textual | PASS |
| Neutral visual slots carry captions/substitution text | PASS |

## F. Accessibility verification

### Passed by inspection

- skip link;
- main, navigation, banner, article, section, figure, aside and footer landmarks/semantics;
- one H1 per contract route;
- logical H2 section hierarchy;
- explicit navigation label;
- aria-current on active primary route;
- visible focus rule;
- 44 px interactive targets tested at 390 px;
- no horizontal overflow at 390 px;
- status is written, not colour-only;
- decorative neutral pattern is aria-hidden;
- reduced-motion, increased-contrast and print styles;
- text substitutes for every informative visual slot.

### Still requires human release-candidate testing

- keyboard order across every route and browser;
- 200% and 400% zoom;
- screen-reader announcements;
- Windows High Contrast Mode;
- actual approved asset alt text/captions;
- final colour contrast after Claude Design;
- 320 px and multiple real devices;
- final Google Fonts or local-font behaviour.

## G. Public/private and claims verification

- No private annex content was copied into the public shell.
- No /evidence route exists.
- Historic risky public page files were removed on the branch.
- Unsupported claims appear only as prohibitions/holds, not as positive public propositions.
- The exact legal identity, founder treatment, contact, Edition 0 availability and test-number publication remain decision-gated.
- No production deployment, Brain edit, analytics, newsletter, form, database or new architecture occurred. A preview deployment remains separately gated by Netlify connection and access-control verification.

## H. Document verification

The controlled DOCX passed:

- standard_business_brief preset audit;
- US Letter page size, one-inch margins, style, numbering and fixed table geometry checks;
- privacy metadata scrub, including blank creator fields and no custom properties;
- accessibility audit: 0 high-, 0 medium- and 0 low-severity findings;
- render to 53 PNG pages;
- visual inspection of every page;
- no clipping, overlap, broken rows, placeholder text or internal citation tokens;
- heading, table and content parity with the Markdown pack.

## I. Preview gating

| Item | Result |
|---|---|
| Netlify CLI/site state | NOT CONFIRMED — no Netlify CLI, `.netlify/state.json` or repository Netlify connection was present in the working copy. |
| GitHub PR for `codex/release-1-contract-v1` | NOT CREATED — the branch is not pushed from this environment and no existing PR was found through the connected GitHub search. |
| Preview URL | NOT GENERATED. |
| Preview protection | NOT APPLICABLE — no preview deploy exists. If connected later, require Netlify team-login or password protection scoped to non-production deploys before sharing the URL. |
| Production domain/branch | UNTOUCHED. |
| Exact configuration | Root `netlify.toml`: `npm run build`, `.next`, `deploy-preview` and `branch-deploy` contexts, telemetry disabled; no plugin or dependency added. |

## J. Final decision

The shared contract and reversible neutral shell are ready for Patrick’s decisions. A public Release 1 is not approved. A non-production preview may be created only after a connected Netlify site is confirmed and its non-production access control is recorded.
