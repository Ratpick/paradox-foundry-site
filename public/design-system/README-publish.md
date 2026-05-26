# Publishing the Principia Paradoxica Design System

## Required files

All files live inside the `design/` folder. Every file below must be present — the showcase page uses relative paths, so they must all sit in the same directory.

```
design/
├── index.html                  ← showcase entry point (open this)
├── design-system.html          ← Dark Mode register
├── design-system-light.html    ← Light Mode register
├── design-system-codex.html    ← Codex Mode register
├── design-system-toggle.html   ← standalone dark/light toggle page
├── codex-sample-plate.html     ← illustrative Codex plate (Plate I)
├── tokens.json                 ← Dark Mode design tokens
├── tokens-light.json           ← Light Mode design tokens
└── tokens-codex.json           ← Codex Mode design tokens
```

No build step is required. All assets are self-contained HTML with inline CSS and SVG. Google Fonts are loaded via CDN; an internet connection is needed for font rendering on first load.

---

## Running locally

Serve the `design/` folder with any static file server that respects directory indexes.

**Option A — Python (no install required):**
```bash
cd design
python3 -m http.server 4200
# Open http://localhost:4200
```

**Option B — Node (via npx):**
```bash
npx serve -l 4200 design
# Open http://localhost:4200
```

> **Note:** `npx serve` uses clean URLs (strips `.html`). Use Python or another server if iframes fail to load locally.

---

## Publishing on GitHub Pages

### Option A — serve the whole repo (recommended for project repos)

1. Push the repo to GitHub.
2. Go to **Settings → Pages**.
3. Set **Source** to `Deploy from a branch`.
4. Choose branch `main`, folder `/ (root)`.
5. Click **Save**.
6. Your showcase will be at:
   ```
   https://<username>.github.io/<repo-name>/design/
   ```
   All relative paths resolve correctly from that base.

### Option B — serve only the `design/` folder

If you want the showcase at your site root (e.g. a dedicated `gh-pages` branch or a user/organisation page):

1. Copy the contents of `design/` to the root of a `gh-pages` branch (or the `docs/` folder).
2. In **Settings → Pages**, set the source to that branch/folder.
3. Your showcase will be at `https://<username>.github.io/<repo-name>/`.

---

## Publishing on Netlify

1. Connect your GitHub repo to Netlify.
2. In **Build settings**:
   - **Build command:** *(leave blank — no build needed)*
   - **Publish directory:** `design`
3. Deploy.
4. Your showcase will be at `https://<your-site>.netlify.app/`.

All iframe paths are relative (`design-system.html`, etc.) and resolve correctly from any host root.

---

## Path notes for other hosts

The showcase uses **only relative paths** — no absolute `/` prefixes. This means it deploys correctly regardless of whether the site is served from:
- A domain root: `yourdomain.com/`
- A sub-path: `yourdomain.com/design-system/design/`
- A CDN origin: `cdn.example.com/static/design/`

The only external dependency is Google Fonts (`fonts.googleapis.com`). If deploying to a restricted network, self-host Cinzel and Cormorant Garamond and update the `<link>` tags in each HTML file.
