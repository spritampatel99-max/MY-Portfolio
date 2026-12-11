# Pritam Patel — Portfolio

Personal portfolio for **Pritam Patel** — BCA student at Manipal University Jaipur focused on **cybersecurity, digital forensics and frontend engineering**.

Live: **https://pritam-patel-portfolio.vercel.app/**

## Stack

- Static HTML + hand-written CSS (`assets/css/styles.css`) and vanilla JS (`assets/js/app.js`)
- Tailwind utilities compiled at build time into `assets/css/tailwind.css` (no CDN runtime)
- GSAP, three.js, Lucide and jsPDF loaded from CDN with `defer`
- Google Fonts: Syne, Plus Jakarta Sans, JetBrains Mono

## Structure

```
index.html                  Main single-page site
404.html                    Themed not-found page
assets/css/styles.css       Custom design system and effects
assets/css/tailwind.css     Compiled Tailwind utilities (committed)
assets/css/tailwind.input.css  Tailwind source directives
assets/js/app.js            All site behaviour
assets/img/                 Optimised portrait, OG image, icons
assets/favicon.svg          Favicon
manifest.webmanifest        PWA metadata
robots.txt / sitemap.xml    Crawler metadata
```

## Local development

```bash
# any static server works
npx serve .
# or
python -m http.server 8080
```

Rebuild Tailwind after changing markup or utility classes:

```bash
npx --yes tailwindcss@3.4.17 -c tailwind.config.js -i assets/css/tailwind.input.css -o assets/css/tailwind.css --minify
```

## Deploy

- **Vercel** — primary deployment, auto-detected as a static site (no build step).
- **GitHub Pages** — `.github/workflows/deploy.yml` publishes the repository on every push to `main`. Set **Settings → Pages → Source** to **GitHub Actions** once.

## Accessibility & performance notes

- Skip link, landmarks, dialog roles, focus-visible rings, focus trap and Escape handling
- `prefers-reduced-motion` disables decorative canvases and animations
- Responsive `picture` portrait (WebP + JPEG, ~18–40 KB) with explicit dimensions
- Content-visibility on off-screen sections; matrix rain only starts on request
- No inline base64 assets; total first-load payload is roughly 250 KB excluding fonts

## Content notes

- Project list mirrors the 13 public repositories on the GitHub profile.
- ICSS Cyber Range labs are authorised, isolated learning exercises.
- Contact form composes a `mailto:` message after validation; no third-party form service is used.

## License

Code is released under the [MIT License](LICENSE). Written content and personal images remain © Pritam Patel — please do not reuse the portrait or personal copy.
