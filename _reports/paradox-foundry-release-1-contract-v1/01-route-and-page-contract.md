# 01 — Route and Page Contract

**Status:** proposed structure; route set approved by the current objective  
**Invariant routes:** /, /principia, /ludus, /engine, /about, /privacy

## Shared page contract

Every route must:

- use the four-item primary navigation and persistent Edition 0 action;
- use one H1 and a logical heading sequence;
- expose purpose and first-screen proposition without unapproved capability claims;
- place evidence state and limitation beside each factual claim;
- use only source-recorded assets or a neutral accessible substitute;
- retain keyboard access, visible focus, 44 px minimum targets, reduced-motion support and high-contrast resilience;
- avoid exposing private annexes or internal file paths;
- retain usable hierarchy at 320 px, 390 px, tablet and desktop widths;
- avoid horizontal page overflow;
- return a useful 404 for any non-contract route.

## Route R1-01 — /

| Field | Contract |
|---|---|
| Purpose | Orient a first-time visitor without unapproved capability claims. |
| Audience | Funders, partners, readers and collaborators arriving without prior context. |
| First screen | Identity, controlled orientation and Edition 0 action. |
| Sections | Orientation; relationship model; release/evidence status. |
| Graphics | Masthead; relationship map; evidence/status module. |
| Components | Header, navigation, action pair, route facts, status block, visual slot, footer. |
| Allowed claims | Fixed route hierarchy; approval/status labels; confirmed names. |
| Prohibited claims | Advanced AI, consciousness, production readiness, live participation, partnerships, revenue, tokens or approved canon unless separately evidenced. |
| Sources/evidence | Current objective; PRD; funder audit; claims-risk pack; current repository. |
| Actions | Edition 0; Explore Ludus. |
| Responsive | Single-axis first screen; section copy and slot collapse below tablet; nav remains horizontally usable. |
| Accessibility | H1, labelled nav, skip link, visible focus, text substitutes for all slots. |
| Acceptance | Correct nav/action/footer; no unapproved claim; evidence beside claim; no /evidence link; no overflow. |

## Route R1-02 — /principia

| Field | Contract |
|---|---|
| Purpose | Present the publication and Edition 0 without converting candidate material into canon. |
| Audience | Readers, funders, publishers and cultural partners. |
| First screen | Confirmed publication name, status and Edition 0 anchor. |
| Sections | Publication; Edition 0; sample material/provenance. |
| Graphics | Publication anatomy; Edition 0 hero; sample spread. |
| Components | Status-labelled intro, anchored Edition 0 section, evidence note, controlled sample slot. |
| Allowed claims | Confirmed title and high-level publication classification. |
| Prohibited claims | Approved synopsis, release date, availability, sales, audience response, complete canon or publisher involvement without evidence. |
| Sources/evidence | Current terminology; PRD; graphics reports; claims pack; approved source materials only. |
| Actions | Edition 0; About the Foundry. |
| Responsive | Anchor remains below sticky header; samples never require sideways scrolling. |
| Accessibility | Descriptive alternative for sample imagery; status not conveyed by colour alone. |
| Acceptance | /principia#edition-0 resolves; no nested release route required; candidate text visibly held. |

## Route R1-03 — /ludus

| Field | Contract |
|---|---|
| Purpose | Introduce the confirmed game name while containing prototype and play claims. |
| Audience | Players, funders, designers and potential testing partners. |
| First screen | Confirmed name, clear status and no unverified gameplay promise. |
| Sections | Game status; technical status; demonstration substitute. |
| Graphics | Ludus graphic; evidence/status module; optional approved static example. |
| Components | Status ledger, limitation note, demonstration frame, source caption. |
| Allowed claims | Ludus Paradoxica is the confirmed game name; internally verified test facts with explicit hold. |
| Prohibited claims | HexaGo as public product name; release readiness; public play availability; qualitative validation; C1 requirement; performance or outcome claims. |
| Sources/evidence | Current terminology; test runner; funder audit; Addendum II. |
| Actions | Read Principia; View Engine. |
| Responsive | Demonstration may become text-first; no game board is required. |
| Accessibility | Static example must include a full textual account and not rely on colour/state animation. |
| Acceptance | No public test number without approval; C1 absent as a blocker; technical and human validation remain distinct. |

## Route R1-04 — /engine

| Field | Contract |
|---|---|
| Purpose | Describe the system boundary without unsupported AI or readiness claims. |
| Audience | Technical partners, funders and collaborators. |
| First screen | System name, bounded role and explicit evidence status. |
| Sections | System boundary; governance terminology; evidence treatment. |
| Graphics | Engine map; relationship map; evidence/status module. |
| Components | Boundary diagram/text substitute, claim limitation, terminology note. |
| Allowed claims | Names and verified workflow boundaries; approved governance terminology. |
| Prohibited claims | Consciousness, advanced AI, neurosymbolic or FSA outcomes, autonomous capability, complete integration, production readiness or public availability without evidence. |
| Sources/evidence | Funder audit; PRD; repository; reviewed governance sources. |
| Actions | View Ludus; About the Foundry. |
| Responsive | Diagram becomes a semantic ordered flow; no lost labels at narrow widths. |
| Accessibility | Every connector/relationship has equivalent text; no information by position alone. |
| Acceptance | Stewardship Model used; Reverse Agrippa deprecated; DAO IZM not presented as active public vehicle. |

## Route R1-05 — /about

| Field | Contract |
|---|---|
| Purpose | Provide a restrained founder and organisation account without speculative partnerships. |
| Audience | Funders, partners, press and collaborators. |
| First screen | Plain organisation identity and controlled founder context. |
| Sections | Organisation; founder. |
| Graphics | Masthead or wordmark treatment; optional founder image. |
| Components | Legal-status block, founder copy, source/approval note. |
| Allowed claims | Approved legal identity, role and biography only after exact review. |
| Prohibited claims | Prospective partners as current partners; unsupported team, location, capability, equity or contact claims; Mariem’s Heart as active. |
| Sources/evidence | Funder audit; Companies House record cited there; approved founder source; current objective. |
| Actions | Read Principia; Privacy. |
| Responsive | Portrait may move below text or be omitted; biography remains the primary information. |
| Accessibility | Meaning does not depend on portrait; useful alt text or empty alt for decoration. |
| Acceptance | Legal details match frozen source; no unapproved contact data; founder approves exact copy and image. |

## Route R1-06 — /privacy

| Field | Contract |
|---|---|
| Purpose | State what the Release 1 implementation actually stores or transmits. |
| Audience | Every visitor. |
| First screen | Plain data statement with revision date and change boundary. |
| Sections | Current behaviour; change control. |
| Graphics | None required; footer treatment may be used decoratively. |
| Components | Revision label, storage description, change-control note. |
| Allowed claims | Verified implementation facts only. |
| Prohibited claims | “No data collection” if hosting, analytics, forms, embeds or logs make that inaccurate; legal assurances beyond review. |
| Sources/evidence | Current ThemeContext, package/build, hosting review before release. |
| Actions | Return home. |
| Responsive | Text-first at every width. |
| Accessibility | Plain language, short sections, no legal meaning hidden in tooltips. |
| Acceptance | Theme localStorage disclosed; production host and integrations rechecked; wording approved. |

## Cross-route graphic placement

| Slot | Routes | Fallback |
|---|---|---|
| Masthead | /, /about | Text lock-up |
| Edition 0 hero | /principia | Bounded text/status panel |
| Tessellation | shared transitions and semantic surface hierarchy | Neutral orthogonal grid or no pattern |
| Relationship map | /, /engine | Accessible text list |
| Product cards | /, /ludus | Plain linked summaries |
| Anatomy | /principia | Labelled text outline |
| Sample spread | /principia | Source-labelled excerpt or omission |
| Ludus graphic | /ludus | Text status module |
| Engine map | /engine | Ordered semantic flow |
| Evidence/status | relevant route sections | Border, label and text |
| Founder image | /about | Founder biography only |
| Footer | all routes | Plain text and Privacy link |
