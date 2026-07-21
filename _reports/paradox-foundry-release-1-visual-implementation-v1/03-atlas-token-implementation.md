# 03 — Atlas Token Implementation

## Implemented token roles

- Deep Void `#18181c`
- Gold `#c9a84c`
- Crimson `#8c1a22`
- Ivory `#f4f1e8`
- semantic background, surface, raised, border, text, dim text, action and focus tokens for dark/light
- Codex paper/ink/gold/crimson tokens for bounded editorial surfaces

## Typography

- display: Cinzel with Georgia/system serif fallback;
- editorial: Cormorant Garamond with Garamond/Georgia fallback;
- UI: Inter with system sans fallback;
- metadata: system monospace.

No new font files or unverified licences were introduced. Network font optimisation currently warns and falls back safely.

## Register behaviour

- dark Foundry field: institutional threshold;
- light register: ivory/charcoal inspection surface;
- editorial: bounded Codex-paper surface;
- instructional: cool-shift neutral field;
- systems: sparse near-black/grey field;
- privacy: solid-colour fallback.
