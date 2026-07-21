# Claude Design Set-up Pack

**Project status:** `PROPOSED · NOT CREATED`  
**Project name:** `Paradox Foundry — R1 Component and Page-Section Visual Prototype`  
**Authority:** Patrick approves inputs, directions, hand-off and any consequential implementation.

## Start condition

Do not create or populate the project until Patrick approves AD2-D01–D08 and confirms the cleared input bundle. Missing approved marks use labelled neutral placeholders, never a raster concept treated as a logo.

## Bundle manifest

| Pack item | Source | Include | Status label |
|---|---|---|---|
| Graphics Strategy V1 master and chapters | `/Users/patricktreloar/Documents/ParadoxEngine_Lab/_reports/paradox-foundry-graphics-strategy-v1/` | Markdown + DOCX reference | GOVERNING / decisions open |
| Addendum II | this output folder | all 16 Markdown files + DOCX reference | PROPOSED until Patrick approval |
| Production PRD V1 | `/Users/patricktreloar/Documents/ParadoxEngine_Lab/_reports/paradox-foundry-production-prd-v1/` | master, routes, visual, architecture, decisions | GOVERNING / decisions open |
| current design system | `/Users/patricktreloar/Documents/GitHub/paradox-foundry-site/public/design-system/` | HTML/CSS/JSON/README | CANDIDATE REFERENCE ONLY |
| prior sample plate | `/Volumes/Ratpick/Desktop_2026_06_12/design-system/design/codex-sample-plate.html` | HTML | PRIOR CANDIDATE |
| identity concepts | `/Users/patricktreloar/Desktop/Paradoxica Logos/` | only Patrick-cleared references; exclude private business-card proof by default | AI/DERIVATIVE CANDIDATE · HOLD |
| current screenshots | capture after separate approval | Home/shell and design-system registers; version/date | PROTOTYPE EVIDENCE |
| component inventory | Addendum `03-interface-asset-and-component-matrix.md` | 39 IDs and state contract | PROPOSED |
| asset matrix | V1 chapter 03 + Addendum chapter 07 | 20 units and explicit amendments | PROPOSED AMENDMENT |

## Do not import

- business-card images or private contact data;
- private Brain/Brane/Lab content or local paths beyond what is necessary in the internal manifest;
- unapproved narrative/canon copy;
- retired `HexaGo` or deprecated `Reverse Agrippa` as forward labels;
- a zero-byte favicon;
- generated imagery without asset ID/checksum/status;
- fonts/assets without a licence/provenance note.

## Project pages

| Page | Required contents |
|---|---|
| `00_READ_ME_AND_STATUS` | scope, boundaries, status key, master proposition, open decisions |
| `01_FOUNDATIONS` | semantic colour/type/spacing/line/radius/motion tokens with candidate/approved status |
| `02_IDENTITY_PLACEHOLDERS` | approved masters or neutral boxes labelled with pending ID decisions |
| `03_NAVIGATION` | NAV-01–08 desktop/mobile/light/dark states |
| `04_CONTROLS` | CTL-01–09 complete state matrix |
| `05_CONTENT_EVIDENCE` | CNT-01–14 with real status/source examples |
| `06_PRODUCT_COMPONENTS` | PRD-01–08, including exact Ludus/Engine labels |
| `07_SECTION_DIRECTIONS` | two or three directions for four bounded sections |
| `08_MOBILE_A11Y` | 390 px states, 320 stress checks, focus/high-contrast/reduced-motion views |
| `09_DECISIONS` | compare, approve, reject, return and unresolved record |
| `10_HANDOFF` | token/component/export/accessibility/claim mapping for code |

## Status key

- `APPROVED` — only with linked Patrick record.
- `CANDIDATE` — selected working direction, not public permission.
- `PROTOTYPE` — demonstrates layout/interaction only.
- `HOLD` — do not advance or publish.
- `DOCUMENTARY`, `EXPLANATORY`, `IMAGINATIVE` — evidence class, separate from approval.

## Token rules

1. Import semantic roles, not raw palette names in components.
2. Preserve current candidate values and their `confirmed/inferred` metadata.
3. Record every value change as `current → proposed → reason → affected components`.
4. Keep dark/light as token modes of one UI system.
5. Use Codex/editorial tokens only within labelled editorial components.
6. Gold is not body text on ivory; pattern/relief is removable.

## Component naming

Use the exact ID and family, for example:

- `NAV-01 / Desktop Masthead`
- `CTL-01 / Primary Action / dark / focus`
- `CNT-02 / Evidence Card / documentary`
- `PRD-03 / Ludus Board State / frame-02`

Variants must be properties/states of one family, not duplicated detached components.

## Prototype content

Use approved or clearly labelled candidate copy from the Production PRD and Graphics Strategy. Do not use lorem ipsum where content length/state changes the design. Every visual placeholder states its asset ID, evidence class and approval status.

## Required review exports

- 1440 px desktop and 390 px mobile overview of each direction;
- dark/light state comparison;
- one editorial threshold comparison;
- full control focus/disabled/loading sheet;
- high-contrast/reduced-texture/reduced-motion sheet;
- component-to-V1-asset mapping;
- unresolved decision list;
- annotated code hand-off only after Patrick selects a direction.

## Completion condition

The Claude Design project is complete when the 39 families and four sections have reviewed desktop/mobile/accessibility states, Patrick's direction decision is recorded, and an implementation hand-off can be produced without inventing facts or design rules.
