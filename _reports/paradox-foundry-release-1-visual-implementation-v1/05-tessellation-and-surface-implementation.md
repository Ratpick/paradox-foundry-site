# 05 — Tessellation and Surface Implementation

## Method

`Tessellation.tsx` renders one deterministic inline SVG `<pattern>` using straight-line interlocking route geometry. It is explicitly neutral and not derived from the supplied identity rasters.

- fixed 160×80 unit;
- stable origin and phase;
- `currentColor` presentation through semantic tokens;
- no randomness, canvas, filters or motion;
- decorative `aria-hidden` SVG;
- automatically absent for reduced texture, forced colours and print.

## Surface adapters

Implemented: `surface-base`, `surface-reading`, `surface-panel`, `surface-elevated`, `surface-divider`, `surface-hero`, `surface-editorial`, `surface-instructional`, `surface-systems`, `surface-footer`, `reduced-texture-fallback`, `solid-colour-fallback`.

The same geometry changes only through tone, density context and off states. Mobile never stacks two pattern layers. Privacy uses the solid fallback.

## Governance status

This proves the interface and fallback architecture. It is **not** PF-GFX-015 and must not be promoted as the Paradoxica tessellation source master.
