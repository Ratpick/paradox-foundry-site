# Desktop parity verification

- Canonical coordinate space: **3508 × 6000**.
- Screenshot render: **1200 × 2052**, the same 3508:6000 aspect ratio to rounding.
- Full background: one image, no repeat, no `cover`, complete stage register.
- Registered outer cog: **x 1110, y 3530, 1331 × 1307**, established by opaque-pixel matching against the flattened reference.
- Registered inner mechanism: **x 1368, y 3799, 812 × 812**.
- Registered cropped book frame: **x 1083, y 3668, 1378 × 1154**.
- Development comparison: `?compare=1`; absent from production rendering and reference image excluded from the Pages upload.
- Lint: **0 errors**; two pre-existing warnings under untracked `Paradoxicon_Collective`.
- Production build: **passed**, nine static pages generated.
- Mobile 390 px: no horizontal overflow; functional stacked layout retained.
- Tab keyboard check: `ArrowRight` moved selection from **Fiction** to **Function** with correct `aria-selected` and roving `tabindex` state.
