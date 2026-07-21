# 04 — Tessellation Implementation Contract

**Release 1 state:** neutral placeholder only  
**Source-master gate:** PF-GFX-001

## Decision

Release 1 must not trace, redraw, infer or procedurally approximate the Paradoxica mark from the supplied raster images. Until Patrick approves a deterministic vector source master, the shell may use:

- no pattern; or
- the implemented neutral orthogonal grid.

The neutral grid is not a brand pattern. It is a spatial placeholder proving that a later pattern can be inserted without changing page structure.

## Semantic surface hierarchy amendment

The future tessellation adapter must support semantic surface classes, not only shared transitions. The required placeholder interfaces are:

- `surface-base`
- `surface-reading`
- `surface-panel`
- `surface-elevated`
- `surface-hero`
- `surface-editorial`
- `surface-instructional`
- `surface-systems`
- `surface-footer`
- `reduced-texture fallback`
- `solid-colour fallback`

These names describe where a surface sits in the information hierarchy. They are not approved colours, textures, geometry or public identity. Until the approved vector source master exists, every class resolves to the neutral grid or no-pattern state, with reduced-texture and solid-colour fallbacks available for accessibility and print.

## Current neutral placeholder

| Property | Contract |
|---|---|
| Geometry | horizontal and vertical straight grid lines |
| Brand content | none |
| Phase | fixed at 0 0 |
| Density | 2 rem cells in current shell |
| Motion | none |
| Information role | decorative only |
| Accessibility | aria-hidden; removed in increased-contrast and print treatment |
| Colour | current theme border/accent token at low opacity |
| Reconstruction risk | no lemniscate, mark silhouette, tracing or raster sampling |

## Future deterministic system

Only after PF-GFX-001 approval may PF-GFX-015 create the tessellation source. The future system must use:

1. one approved vector symbol master;
2. a documented tile viewBox and symbol transform;
3. fixed origin and phase rules;
4. bounded density tokens;
5. no random layout;
6. no viewport-dependent symbol mutation;
7. SVG symbol/use or an equally deterministic method;
8. accessible decorative hiding;
9. a high-contrast off state;
10. a print off or simplified state.

## Proposed token interface

| Token | Purpose | Constraint |
|---|---|---|
| pattern-source | approved source-master reference | immutable within a release |
| pattern-cell | symbol cell size | bounded named steps only |
| pattern-gap | inter-cell gap | bounded named steps only |
| pattern-phase-x/y | alignment origin | fixed per surface family |
| pattern-opacity | visible strength | low enough not to reduce text contrast |
| pattern-rotation | tile orientation | named values; no free randomness |
| pattern-state | off, quiet, field | semantic named states |

These are proposed configuration points, not approved visual values.

## Responsive density adapter

The Addendum permits responsive tessellation density as one of two algorithmic candidates. For Release 1 this remains a deterministic CSS adapter:

- narrow: quiet or off;
- reading-width: quiet;
- wide transition field: quiet or field;
- increased contrast: off;
- reduced motion: unchanged because no motion exists;
- print: off or simplified.

No JavaScript, random seed, canvas, new infrastructure or user tracking is required.

## Prohibitions

- raster-to-vector auto-trace used as the master;
- drawing a “close enough” infinity/lemniscate;
- cropping the supplied patterned backgrounds into an apparently seamless source;
- using pattern behind small text at contrast-reducing strength;
- animation by default;
- pattern state as evidence, status or navigation;
- exposing source files from private annexes.

## Acceptance

PF-GFX-015 is accepted only when:

- PF-GFX-001 is approved first;
- repeated edges are seamless at named sizes;
- phase is stable across refresh and viewport change;
- 320 px, 390 px, tablet, desktop, dark, light, high contrast and print are checked;
- no content order or layout depends on the pattern;
- Patrick approves both the master and the production rendering.
