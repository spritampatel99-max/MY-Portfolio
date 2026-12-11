# Portfolio Rebuild — 100 Modifications

**Repo:** `spritampatel99-max/MY-Portfolio`
**Canonical:** https://pritam-patel-portfolio.vercel.app/
**Before:** one 2.35 MB `index.html` with inline CSS, inline JS and a 1.65 MB base64 portrait.
**After:** `index.html` (80 KB) + external CSS/JS + optimised images. **Repo: ~539 KB** (was ~5 MB).

Legend: **Done** = shipped in this repo. **Needs GitHub** = an action only the account owner can perform.

---

## A. Architecture & assets (1–12)

| # | Change | Where | Status |
|---|---|---|---|
| 1 | Split the single 2.35 MB file into HTML, CSS and JS | `index.html`, `assets/` | Done |
| 2 | Extracted ~15 KB of custom CSS to an external file | `assets/css/styles.css` | Done |
| 3 | Extracted ~80 KB of behaviour to an external file | `assets/js/app.js` | Done |
| 4 | Removed the embedded 1.65 MB base64 portrait | `index.html` | Done |
| 5 | Decoded the portrait once and kept a clean source | `assets/img/` | Done |
| 6 | Generated 560/900 px WebP + JPEG variants (18–81 KB) | `assets/img/portrait-*` | Done |
| 7 | Replaced the single `<img>` with a responsive `<picture>` | `index.html` | Done |
| 8 | Generated a 1200×630 social share image | `assets/img/og-image.jpg` | Done |
| 9 | Compiled Tailwind locally (32 KB) and dropped the CDN runtime | `assets/css/tailwind.css` | Done |
| 10 | Committed the built CSS so deploys need no build step | `assets/css/` | Done |
| 11 | Kept Tailwind config + input for reproducible rebuilds | `tailwind.config.js`, `tailwind.input.css` | Done |
| 12 | Deleted scratch files and the uncompressed portrait | repo root | Done |

## B. Performance (13–25)

| # | Change | Where | Status |
|---|---|---|---|
| 13 | Preconnect to Google Fonts | `index.html` | Done |
| 14 | Preconnect to `fonts.gstatic.com` (CORS) | `index.html` | Done |
| 15 | Preconnect to `cdnjs.cloudflare.com` | `index.html` | Done |
| 16 | Preconnect to `unpkg.com` | `index.html` | Done |
| 17 | Preloaded the hero portrait with `imagesrcset`/`imagesizes` | `index.html` | Done |
| 18 | Deferred every vendor script and the app bundle | `index.html` | Done |
| 19 | Added explicit `width`/`height` to the portrait (no CLS) | `index.html` | Done |
| 20 | Set `fetchpriority="high"` and `decoding="async"` on the hero | `index.html` | Done |
| 21 | Applied `content-visibility: auto` to far off-screen sections | `assets/css/styles.css` | Done |
| 22 | Matrix rain no longer starts on page load | `assets/js/app.js` | Done |
| 23 | Matrix animation pauses while the tab is hidden | `assets/js/app.js` | Done |
| 24 | three.js, constellations and the animation loop skip under reduced motion | `assets/js/app.js` | Done |
| 25 | GitHub API responses cached in `localStorage` for 6 hours | `assets/js/app.js` | Done |

## C. SEO & metadata (26–38)

| # | Change | Where | Status |
|---|---|---|---|
| 26 | Rewritten descriptive `<title>` | `index.html` | Done |
| 27 | Added a 155-character meta description | `index.html` | Done |
| 28 | Added `rel="canonical"` to the live Vercel URL | `index.html` | Done |
| 29 | Added `robots` with `max-image-preview:large` | `index.html` | Done |
| 30 | Added Open Graph `type`, `site_name`, `url`, `locale` | `index.html` | Done |
| 31 | Added OG image type, width, height and alt text | `index.html` | Done |
| 32 | Added `summary_large_image` Twitter cards | `index.html` | Done |
| 33 | Added Person JSON-LD (`jobTitle`, `alumniOf`, `knowsAbout`, `sameAs`) | `index.html` | Done |
| 34 | Added `robots.txt` with sitemap reference | `robots.txt` | Done |
| 35 | Added `sitemap.xml` with priority/changefreq | `sitemap.xml` | Done |
| 36 | Added a themed 404 page marked `noindex` | `404.html` | Done |
| 37 | Added `theme-color`, `color-scheme`, `application-name` | `index.html` | Done |
| 38 | Set a strict-origin referrer policy | `index.html` | Done |

## D. Accessibility (39–56)

| # | Change | Where | Status |
|---|---|---|---|
| 39 | Added a keyboard skip link | `index.html` | Done |
| 40 | Gave `<main>` an `id` and `tabindex="-1"` target | `index.html` | Done |
| 41 | Added visible `:focus-visible` rings | `assets/css/styles.css` | Done |
| 42 | Added `role="dialog"`, `aria-modal`, labels to all four modals | `index.html` | Done |
| 43 | Escape now closes every dialog, not just the palette | `assets/js/app.js` | Done |
| 44 | Clicking the backdrop closes dialogs | `assets/js/app.js` | Done |
| 45 | Added a Tab focus trap inside open dialogs | `assets/js/app.js` | Done |
| 46 | Focus returns to the element that opened the dialog | `assets/js/app.js` | Done |
| 47 | Added `aria-label` to icon-only close buttons | `index.html` | Done |
| 48 | Mobile menu exposes `aria-expanded` / `aria-controls` | `index.html`, `assets/js/app.js` | Done |
| 49 | Toast is now a polite live region | `index.html` | Done |
| 50 | Terminal output is a labelled `role="log"` live region | `index.html` | Done |
| 51 | SHA-256 output announced via `role="status"` | `index.html` | Done |
| 52 | Contact inputs got real labels, names, autocomplete and minlength | `index.html` | Done |
| 53 | Spam-check input got a visible label and numeric input mode | `index.html` | Done |
| 54 | Lab cards are keyboard operable (Enter/Space) with ARIA labels | `assets/js/app.js` | Done |
| 55 | Project/lab filters expose `aria-pressed` | `index.html`, `assets/js/app.js` | Done |
| 56 | Portrait has accurate alt text; decorative canvases are hidden | `index.html` | Done |

## E. Security & privacy (57–66)

| # | Change | Where | Status |
|---|---|---|---|
| 57 | Escaped user input echoed in the terminal (XSS fix) | `assets/js/app.js` | Done |
| 58 | Escaped text in the SHA-256 echo | `assets/js/app.js` | Done |
| 59 | Added a hidden honeypot field to the contact form | `index.html` | Done |
| 60 | Added name/email/message validation before composing mail | `assets/js/app.js` | Done |
| 61 | Kept `rel="noopener noreferrer"` on all external links | `index.html`, `assets/js/app.js` | Done |
| 62 | Added `rel="me"` to GitHub and LinkedIn identity links | `index.html` | Done |
| 63 | Contact uses `mailto:` — no third-party form processor | `assets/js/app.js` | Done |
| 64 | Removed the raw base64 image payload from the document | `index.html` | Done |
| 65 | Case-preview iframe `src` is cleared when its modal closes | `assets/js/app.js` | Done |
| 66 | Added a human spam check and blocked honeypot submissions | `index.html`, `assets/js/app.js` | Done |

## F. Content accuracy (67–80)

| # | Change | Where | Status |
|---|---|---|---|
| 67 | Corrected repository counts from 9 to 13 across the site | `index.html` | Done |
| 68 | Added the ARGUS security-toolkit project | `assets/js/app.js` | Done |
| 69 | Added the CityPulse smart-city project | `assets/js/app.js` | Done |
| 70 | Added the Dev Suite developer-tools project | `assets/js/app.js` | Done |
| 71 | Added the portfolio itself so the card list matches all 13 repos | `assets/js/app.js` | Done |
| 72 | Filter counts are computed from data instead of hardcoded | `assets/js/app.js` | Done |
| 73 | Lab count, hours and domains are computed from lab data | `assets/js/app.js` | Done |
| 74 | Added domain filters (Network/Linux/Web/Database/Exploitation) | `index.html`, `assets/js/app.js` | Done |
| 75 | Added an empty state for lab filters with no matches | `index.html`, `assets/js/app.js` | Done |
| 76 | Built a full lab detail modal (category, level, tools, scope note) | `index.html`, `assets/js/app.js` | Done |
| 77 | Gave all nine roadmap labs real descriptions and status | `assets/js/app.js` | Done |
| 78 | Made the visible email address a `mailto:` link | `index.html` | Done |
| 79 | Copyright year updates automatically | `assets/js/app.js` | Done |
| 80 | Cybersecurity section copy names ICSS and the authorized-only scope | `index.html` | Done |

## G. UX & interaction (81–91)

| # | Change | Where | Status |
|---|---|---|---|
| 81 | Theme choice persists in `localStorage` | `assets/js/app.js` | Done |
| 82 | Saved theme is restored on load | `assets/js/app.js` | Done |
| 83 | Mobile menu button state stays in sync when Escape closes it | `assets/js/app.js` | Done |
| 84 | Copy-email falls back to `execCommand` outside secure contexts | `assets/js/app.js` | Done |
| 85 | Contact form shows inline success/error status, not just a toast | `assets/js/app.js` | Done |
| 86 | Background scrolling locks while a dialog is open | `assets/css/styles.css` | Done |
| 87 | Anchor targets clear the fixed navbar (`scroll-margin-top`) | `assets/css/styles.css` | Done |
| 88 | Opaque card fallback where `backdrop-filter` is unsupported | `assets/css/styles.css` | Done |
| 89 | Thin theme-aware scrollbar | `assets/css/styles.css` | Done |
| 90 | `prefers-contrast: more` raises muted-text contrast | `assets/css/styles.css` | Done |
| 91 | Small-screen mono labels and terminal font stay legible | `assets/css/styles.css` | Done |

## H. Delivery, repo hygiene & PWA (92–100)

| # | Change | Where | Status |
|---|---|---|---|
| 92 | Rewrote README with stack, structure, build and deploy steps | `README.md` | Done |
| 93 | Added `.gitignore` for OS files, build output, secrets and scratch copies | `.gitignore` | Done |
| 94 | Added `.gitattributes` with LF normalisation and binary rules | `.gitattributes` | Done |
| 95 | Added a GitHub Pages deploy workflow (Tailwind build + artifact upload) | `.github/workflows/deploy.yml` | Done |
| 96 | Added a web app manifest (standalone, theme colours, categories) | `manifest.webmanifest` | Done |
| 97 | Added an SVG favicon | `assets/favicon.svg` | Done |
| 98 | Added 192/512 px PNG icons and an Apple touch icon | `assets/img/` | Done |
| 99 | Workflow excludes the uncompressed portrait from the published artifact | `.github/workflows/deploy.yml` | Done |
| 100 | Documented every change in this audit | `AUDIT.md` | Done |

---

## Repo-level actions that still need account access

These cannot be fixed from inside this repository:

1. **Dead `github.io` links** — `spritampatel99-max.github.io/*` returns 404 because Pages is off. Enabling Pages (below) fixes them, or point those links at the Vercel deployment.
2. **Enable GitHub Pages** — Settings → Pages → Source → **GitHub Actions**, then push to `main`.
3. **Profile metadata** — add a bio, location, website (Vercel URL), and pin the six strongest repos.
4. **Bloat in sibling repos** — `uno-arena` (29.6 MB), `Bhale_Bhale` (4.4 MB), `J.A.R.V.I.S-AI` (2.3 MB): remove committed build output, `node_modules`, and media from history with `git filter-repo`.
5. **Language skew** — the profile shows the portfolio's HTML/CSS/JS; add `.gitattributes` `linguist-vendored`/`linguist-documentation` markers in vendored repos and pin real projects.
6. **CI coverage** — only CityPulse currently has a workflow; add lint/test workflows to `argus`, `dev-suite`, `J.A.R.V.I.S-AI`.
7. **Issue backlog** — 13 open issues; close or label them so the profile reads as maintained.

## Verification performed

- `node --check assets/js/app.js` — passed
- Headless DOM smoke test (jsdom): 13 project cards, 12 lab cards, lab modal opens with the right title, **0 runtime errors**
- 125 unique element IDs, no duplicates; 0 broken in-page anchors; 0 missing local assets
- All `<img>` have alt text; all `<button>` have a type; all `target="_blank"` links have `noopener`
- Total shipped repo size: **~539 KB** (was ~5 MB)
