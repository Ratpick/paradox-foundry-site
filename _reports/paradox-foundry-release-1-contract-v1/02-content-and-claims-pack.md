# 02 — Content and Claims Pack

**Status:** controlled candidate pack  
**Rule:** no row is public-approved unless Patrick approval says APPROVED.

## Evidence classes

| Class | Meaning |
|---|---|
| E0 — fixed decision | Current objective or current approved terminology. |
| E1 — reproduced technical fact | Re-run or directly inspected with date and version context. |
| E2 — dated official record | Legal or operational record checked on a stated date. |
| E3 — governed source statement | Reviewed authority with provenance; not automatically public copy. |
| E4 — candidate wording | Proposed language awaiting evidence and approval. |
| E5 — imaginative/in-world | Narrative material; never an out-of-world factual claim by tone alone. |

## Controlled claim ledger

| ID | Route | Proposed exact wording | Source | Evidence class | Date/version | Limitation | Patrick approval |
|---|---|---|---|---|---|---|---|
| C-001 | / | “Paradox Foundry” | Current objective and repository | E0 | 18 Jul 2026 / Contract V1 | Name only; no capability implied. | REQUIRED |
| C-002 | / | “Principia, Ludus, Engine, About” | Current objective | E0 | 18 Jul 2026 / Contract V1 | Navigation labels, not organisation claims. | STRUCTURE FIXED |
| C-003 | / | “Edition 0” | Current objective | E0 | 18 Jul 2026 / Contract V1 | Action destination only; no release availability implied. | WORDING/DESTINATION REQUIRED |
| C-004 | / | “Evidence appears where the claim appears.” | Current objective | E0 | 18 Jul 2026 / Contract V1 | Implementation principle, not a completeness claim. | REQUIRED |
| C-005 | /principia | “Principia Paradoxica is a print-led episodic publication combining narrative, puzzle, artefact and strategic play. Its story-world includes forbidden or lost codices also titled Principia Paradoxica.” | Release 1 contract amendment, 18 Jul 2026 | E0 | 18 Jul 2026 / Contract V1 amendment | Governing distinction only; exact public wording remains decision-gated. | REQUIRED |
| C-006 | /principia | “Edition 0” | Current objective and governed project sources | E3 | Sources current to 18 Jul 2026 | Synopsis, status, format, date and availability are not supplied by this label. | REQUIRED |
| C-007 | /principia | “A sample is presented with its source, status and permissions.” | Visual insertion contract | E4 | Contract V1 | Publish only when an actual sample manifest exists. | REQUIRED |
| C-008 | /ludus | “Ludus Paradoxica” | Current approved terminology | E0 | 18 Jul 2026 | Confirmed game name only; not a readiness claim. | STRUCTURE FIXED |
| C-009 | /ludus | “The current runner completed 12 named automated checks on 18 July 2026.” | run-tests.js and reproduced run | E1 | 18 Jul 2026 / current working source | Internal technical fact; exact revision/hash and public relevance still required. | HOLD FOR PUBLIC USE |
| C-010 | /ludus | “Automated checks do not close human accessibility, cold-device, narrative or publication review.” | Funder audit and test boundary analysis | E3 | 17–18 Jul 2026 | Review categories may be refined; the limitation must remain. | REQUIRED IF C-009 USED |
| C-011 | /engine | “The Paradox Engine” | Current repository/project terminology | E0 | 18 Jul 2026 | Name only; no AI or readiness capability implied. | REQUIRED |
| C-012 | /engine | “The current governance term is the Stewardship Model.” | Current approved terminology | E0 | 18 Jul 2026 | Public explanation needs a governed source and approved wording. | REQUIRED |
| C-013 | /engine | “Reverse Agrippa is deprecated.” | Current approved terminology | E0 | 18 Jul 2026 | Historical use may be described as historical. | REQUIRED |
| C-014 | /engine | “DAO IZM is paused as a public crypto or DAO vehicle.” | Current approved terminology | E0 | 18 Jul 2026 | Useful logic may survive only through the Stewardship Model. | REQUIRED |
| C-015 | /about | “Paradox Foundry Limited” | Funder audit citing Companies House | E2 | checked 17 Jul 2026 | Recheck official record and approve exact capitalisation, company number, address and footer treatment. | REQUIRED |
| C-016 | /about | “Patrick Treloar” | supplied historical identity asset and project sources | E3 | source set to 18 Jul 2026 | Does not authorise biography, contact details, portrait or public role wording. | REQUIRED |
| C-017 | /about | “Mariem’s Heart is closed.” | Current approved terminology | E0 | 18 Jul 2026 | Omit from public About unless historical context is necessary and approved. | REQUIRED IF MENTIONED |
| C-018 | /privacy | “This preview stores the selected light or dark theme in browser local storage.” | src/contexts/ThemeContext.tsx | E1 | verified 18 Jul 2026 / branch shell | Recheck the final production bundle and hosting behaviour. | REQUIRED |
| C-019 | /privacy | “This preview contains no analytics, forms or newsletter integration.” | repository/package inspection | E1 | verified 18 Jul 2026 / branch shell | Does not describe host logs or any later integration; recheck at freeze. | REQUIRED |
| C-020 | shared | “Creating Reality from the Unbelievable” | supplied business-card and logo assets | E3 | asset set supplied in task context | Historical brand line is evidenced as used, not approved as Release 1 positioning. | DECISION REQUIRED |

## Route copy controls

### /

**Permitted now**

- brand and route names;
- controlled orientation that describes the site, not an unsupported capability;
- status labels: Approved term, Verified internally, Proposed wording, Publication hold.

**Held**

- what the Foundry “does” beyond an approved, evidenced sentence;
- partner, outcome, technology, scale or availability language;
- the historical tagline as the Release 1 proposition.

### /principia

**Permitted now**

- C-005 as controlled terminology;
- Edition 0 as a named anchored section;
- explicit candidate, hold and provenance labels.

**Held**

- synopsis, release date, sales, availability, audience response, “complete”, “canonical” or publisher language;
- any source excerpt without permission and status.

### /ludus

**Permitted now**

- Ludus Paradoxica as the confirmed game name;
- internal technical evidence only with C-010 and public hold.

**Held**

- HexaGo as the public name;
- “play now”, “private testing now”, “validated”, “accessible”, “ready”, performance outcomes or C1 requirements;
- any 12/12 wording lacking revision identity and Patrick approval.

### /engine

**Permitted now**

- names, verified workflow boundaries and current governance terminology;
- explicit distinction between implementation evidence and proposition.

**Held**

- advanced AI, consciousness, neurosymbolic, FSA outcome, autonomous agency, live integration or production-readiness claims;
- active DAO/token proposition.

### /about

**Permitted now**

- exact legal identity and founder wording only after source freeze and approval.

**Held**

- old phone, email, location or website as current contact merely because they appear on an asset;
- prospective organisations or people as partners, staff, advisors or participants;
- Mariem’s Heart as active.

### /privacy

**Permitted now**

- implementation facts rechecked at release freeze.

**Held**

- absolute “no data collection” language;
- legal guarantees;
- claims about host logging without host evidence.

## Claim publication rule

A claim may move from HOLD to public only when all seven fields are complete:

1. exact wording;
2. named source;
3. evidence class;
4. date/version;
5. limitation;
6. location on a contract route;
7. Patrick approval recorded.

An approved topic does not approve every sentence about that topic.

## Automated-check wording decision

**Internal record:** 12/12 named automated checks passed on 18 July 2026.  
**Public default:** omit the number.  
**Permitted public substitute:** “A bounded automated test suite is passing; human review remains open.”  
**Approval needed:** Patrick decides whether either formulation is useful and proportionate.
