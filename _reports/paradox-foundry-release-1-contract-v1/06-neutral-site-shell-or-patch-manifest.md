# 06 — Neutral Site Shell / Patch Manifest

**Implementation status:** complete on reversible branch  
**Branch:** codex/release-1-contract-v1  
**Deployment:** preview not performed; Netlify connection not confirmed

## Baseline

- Next.js 14 Pages Router.
- Baseline build passed.
- Baseline public page files: /, /principia, /engine, /research, /magazine, /ecosystem, /engage.
- /ludus, /about and /privacy were absent.
- Baseline navigation exposed six legacy labels.
- Historic content contained claims the funder audit classified as unsafe or unsupported.

## Added

| File | Role |
|---|---|
| src/contracts/release1.ts | fixed routes, nav/action, evidence states, route content contracts and neutral/variant profiles |
| src/components/release1/ReleasePage.tsx | shared semantic route renderer |
| src/components/release1/EvidenceStatus.tsx | text-first evidence and hold treatment |
| src/components/release1/VisualSlot.tsx | neutral visual insertion placeholder |
| src/pages/ludus.tsx | fixed Ludus route |
| src/pages/about.tsx | fixed About route |
| src/pages/privacy.tsx | fixed Privacy route |

## Replaced or amended

| File | Change |
|---|---|
| src/pages/index.tsx | neutral Home contract page |
| src/pages/principia.tsx | neutral publication and Edition 0 contract page |
| src/pages/engine.tsx | neutral boundary/governance contract page |
| src/pages/_app.tsx | removed dormant locale wrapper from the active shell; retained theme provider and Pages Router |
| src/components/NavBar.tsx | fixed four-item nav, Edition 0 action and accessible theme control |
| src/components/Layout.tsx | skip link, main landmark, plain footer and Privacy link |
| src/styles/globals.css | accessible neutral shell, theme tokens, deterministic non-brand grid and responsive rules |

The future tessellation surface hierarchy is represented by neutral `data-surface-class` attributes and typed placeholder interfaces only. It does not add a pattern, identity reconstruction or new runtime infrastructure.

The future tessellation surface hierarchy is represented by neutral `data-surface-class` attributes and typed placeholder interfaces only. It does not add a pattern, identity reconstruction or new runtime infrastructure.

## Removed on branch

- src/pages/research.tsx
- src/pages/magazine.tsx
- src/pages/ecosystem.tsx
- src/pages/engage.tsx

Removal is reversible through branch comparison. No history has been destroyed.

## Deliberately unchanged

- Pages Router architecture.
- Next.js and dependency versions.
- production hosting settings and production-branch selection;
- supplied asset folders;
- public/design-system source files;
- ThemeContext storage key;
- private reports and annexes;
- 404 page;
- unrelated pre-existing untracked files.

## Current rendered behaviour

- primary routes: /, /principia, /ludus, /engine, /about, /privacy;
- legacy and /evidence paths return the site 404;
- Edition 0 links to /principia#edition-0;
- every contract page uses one H1, status text and neutral slots;
- dark/light choice uses the existing localStorage preference;
- mobile inspection at 390 × 844 showed no horizontal overflow;
- desktop and mobile visual checks found no clipped content;
- build passes with static generation for all six routes.
- root `netlify.toml` declares the preview build command and deploy contexts only; it does not connect an account or change production settings.

## Known warning

The production build cannot fetch Google Fonts within the isolated environment, so Next.js reports a font-optimisation warning and uses fallbacks for the build check. Compilation and static generation succeed. Release should either package approved local fonts or verify the production font-loading/privacy decision.

## Reversal

Do not merge or deploy until Patrick approves the contract and decision sheet. The branch can be abandoned without affecting main. No database, Brain, Netlify account, hosting setting or external system was changed.
