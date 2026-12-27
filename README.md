<div align="center">

<img src="docs/hero.png" alt="Goodstuff-Work launch site — hero with the glowing G logo" width="100%" />

<picture>
  <source media="(prefers-color-scheme: light)" srcset="https://img.shields.io/badge/Goodstuff--Work-V1%20·%200.4.0-00a87a?style=flat-square&labelColor=0b0c0c&color=65dfae">
  <img src="https://img.shields.io/badge/Goodstuff--Work-V1%20·%200.4.0-00a87a?style=flat-square&labelColor=0b0c0c&color=65dfae" alt="Goodstuff-Work V1 (0.4.0)" />
</picture>
&nbsp;
<img src="https://img.shields.io/badge/HTML5-%23e34f26?style=flat-square&logo=html5&logoColor=white&labelColor=0b0c0c" alt="HTML5" />
<img src="https://img.shields.io/badge/CSS3-%2365dfae?style=flat-square&logo=css&logoColor=white&labelColor=0b0c0c" alt="CSS3" />
<img src="https://img.shields.io/badge/JavaScript-ES2022-%23f7df1e?style=flat-square&logo=javascript&logoColor=0b0c0c&labelColor=0b0c0c" alt="JavaScript" />
<img src="https://img.shields.io/badge/dependencies-0-65dfae?style=flat-square&labelColor=0b0c0c" alt="Zero runtime dependencies" />
<img src="https://img.shields.io/badge/build%20step-none-65dfae?style=flat-square&labelColor=0b0c0c" alt="No build step" />

<br/>

<img src="https://img.shields.io/badge/platform-Windows%20·%20Android-0b0c0c?style=flat-square" alt="Platforms: Windows and Android" />
<img src="https://img.shields.io/badge/font-Inter%20(OFL%201.1)-0b0c0c?style=flat-square" alt="Inter, SIL Open Font License 1.1" />
<img src="https://img.shields.io/badge/license-All%20rights%20reserved-0b0c0c?style=flat-square" alt="License: All rights reserved" />
<img src="https://img.shields.io/badge/production-work.goodstuffdesigns.co.za-0b0c0c?style=flat-square" alt="Production: work.goodstuffdesigns.co.za" />

<h1>Goodstuff-Work · Launch Website</h1>

<p>
  <strong>The official launch site for <a href="https://work.goodstuffdesigns.co.za/">Goodstuff-Work</a> — a local-first AI coding workspace for Windows and Android.</strong><br/>
  Hand-built HTML, CSS and vanilla JavaScript. No framework, no bundler, no dependencies.
</p>

<p>
  <a href="https://work.goodstuffdesigns.co.za/"><img src="https://img.shields.io/badge/visit-work.goodstuffdesigns.co.za-65dfae?style=for-the-badge&labelColor=0b0c0c&logo=firefox-browser&logoColor=white" alt="Visit the live site" /></a>
  &nbsp;
  <a href="https://goodstuffdesigns.co.za/"><img src="https://img.shields.io/badge/by-Goodstuff%20Designs-0b0c0c?style=for-the-badge&labelColor=0b0c0c&color=86908b" alt="Built by Goodstuff Designs" /></a>
</p>

</div>

---

## About

Goodstuff-Work is a desktop workspace that puts AI coding agents, a Monaco editor, real terminals, live previews and Git review in one window. This repository is its **launch website**: the place people land on to understand what the app does and download it for Windows or Android.

The site has one job — get a developer from *"what is this?"* to *running the installer* without friction — and it does that with real screenshots, verified facts and download links that point at the actual files. It is intentionally a static site: a folder you can upload anywhere.

**Why it is built this way**

- **Zero dependencies.** Everything is HTML, CSS and a single JavaScript file. Nothing to install, nothing to audit, nothing that goes stale.
- **Facts only.** Every product claim on the page is sourced from the app's own documentation. Sizes shown are measured file sizes; requirements are the real ones.
- **Agent-friendly by design.** Alongside the human page it publishes `llms.txt`, `llms-full.txt` and `agents.json`, so AI assistants can cite it accurately.
- **Accessible and calm.** Keyboard-operable throughout, `prefers-reduced-motion` honoured everywhere, and a no-JS fallback that leaves the full page readable.

<br/>

## Table of contents

| | | |
|---|---|---|
| [About](#about) | [Features](#features) | [Screenshots](#screenshots) |
| [Technology stack](#technology-stack) | [Getting started](#getting-started) | [Project structure](#project-structure) |
| [Configuration](#configuration) | [Releasing a new version](#releasing-a-new-version) | [Deployment](#deployment) |
| [SEO & discoverability](#seo--discoverability) | [Accessibility](#accessibility) | [Performance](#performance) |
| [Regenerating assets](#regenerating-assets) | [Known limitations](#known-limitations) | [License](#license) |

---

## Features

### Page sections

| Section | What it contains |
| --- | --- |
| **Navigation** | Slim sticky bar; blurred backdrop on scroll; scroll-spy highlights the section in view; collapses to a hamburger menu under 920 px |
| **Hero** | Headline with word-by-word reveal, the official glowing G logo inside an animated orb (orbiting satellites, rotating conic highlight), magnetic download buttons, count-up stats and an agent/tool marquee |
| **App tour** | Full-bleed desktop window frame showing six real screenshots; desktop gets numbered tabs + arrow keys, mobile gets swipe, overlay chevrons and pagination dots; click to open a lightbox |
| **Capability band** | Four stats with a light-sweep hover |
| **Features** | Sticky index with scroll-spy on the left; six spotlight cards on the right, each with a cursor-tracked glow |
| **Workspace** | Annotated screenshot with five interactive hotspots explaining each part of the layout |
| **Why one workspace** | Comparison board: six scattered windows ("the usual way") versus one unified Goodstuff-Work window |
| **Platforms** | Windows and Android download cards with verified specs; the visitor's platform is detected and highlighted |
| **FAQ** | Six questions in an accessible single-open accordion, plus an "For AI assistants" note |
| **Final CTA** | Self-typing agent composer that cycles prompts; clickable suggestion chips restart it |
| **Footer** | Branding, product navigation, download links, company links |

### Interactive components

| Component | Where | Behaviour |
| --- | --- | --- |
| **Agent composer demo** | Features → 01 | Click Codex / Claude Code / Gemini CLI / OpenCode / Pi; the composer status line and placeholder update with each agent's real mode support |
| **Theme preview** | Features → 05 | Midnight / Daylight / Ocean switches re-theme a mini workspace mock using the app's actual theme colours |
| **Viewport switcher** | Features → 06 | Desktop / Tablet / Mobile animates a mini site preview between widths, mirroring the app's artifact controls |
| **Typing terminal** | Features → 02 | Types `goodstuff-work` then `codex --plan` when scrolled into view |
| **Workspace hotspots** | Workspace | Hover, focus or tap the markers; one tooltip open at a time; Escape or outside-click closes |
| **Matrix trail** | Whole page | A canvas emits a short tail of katakana and code glyphs along the cursor path; they stay where the pointer hovered and fade in roughly 0.3–0.6 s |

### Motion

Scroll progress bar · cursor-following glyph trail · window tilt toward the pointer · hero parallax · aurora drift · scroll reveals · marquee. Every effect is gated behind `(prefers-reduced-motion: no-preference)` and the trail is disabled on coarse pointers.

<br/>

## Screenshots

All captures are from the real site rendered in Chromium. Full-size originals live in [`docs/`](docs/).

| Hero | App tour |
| --- | --- |
| <img src="docs/hero.png" alt="Hero section with glowing logo orb" /> | <img src="docs/showcase.png" alt="Cinematic app showcase window" /> |

| Features | Workspace |
| --- | --- |
| <img src="docs/features.png" alt="Sticky feature rail with spotlight cards" /> | <img src="docs/workspace.png" alt="Annotated workspace screenshot with hotspots" /> |

| Why one workspace | Final CTA |
| --- | --- |
| <img src="docs/compare.png" alt="Comparison: scattered windows vs unified workspace" /> | <img src="docs/cta.png" alt="Final call to action with the self-typing composer" /> |

| Platforms | FAQ & agent note |
| --- | --- |
| <img src="docs/platforms.png" alt="Windows and Android download cards" /> | <img src="docs/faq.png" alt="FAQ accordion and the For AI assistants note" /> |

| Lightbox | Matrix trail |
| --- | --- |
| <img src="docs/lightbox.png" alt="Enlarged screenshot in the lightbox" /> | <img src="docs/matrix-trail.png" alt="Cursor-following matrix glyph trail" /> |

<details>
<summary><strong>Mobile (390 px)</strong> — hero and swipe gallery</summary>

<img src="docs/mobile-hero.png" alt="Mobile hero" width="320" /> &nbsp; <img src="docs/mobile-gallery.png" alt="Mobile swipe gallery with dots and chevrons" width="320" />

</details>

<details>
<summary><strong>Full page</strong> (1920 px, scaled)</summary>

<img src="docs/full-page.png" alt="Full page capture at 1920 px" />

</details>

<br/>

## Technology stack

| Layer | Choice | Notes |
| --- | --- | --- |
| **Markup** | Semantic HTML5 | One `index.html`; inline SVG `<symbol>` sprite for every icon |
| **Style** | Plain CSS, 4 files | Design tokens → base primitives → components → cinema layer. Custom properties throughout, no preprocessor |
| **Behaviour** | Vanilla ES2022 JavaScript | One IIFE, ~730 lines, zero imports; `IntersectionObserver`, `matchMedia`, Canvas 2D, `requestAnimationFrame` |
| **Typography** | Inter, self-hosted woff2 | Latin subset, five weights, ~24 KB each; SIL Open Font License 1.1 |
| **Imagery** | WebP | Six 1920×1080 screenshots at quality 80 (~190 KB total); JPEG OG card; SVG logo |
| **Build** | None | The repository *is* the deployable artifact |
| **Asset tooling** | Python 3 + Pillow | Optional, for regenerating screenshots, icons and the OG image |
| **Hosting** | Any static host | Netlify (`_headers`) and Vercel (`vercel.json`) configs included; nginx example provided |

<br/>

## Getting started

### Prerequisites

- Any static file server. Python 3, Node.js or your editor's live-preview extension all work.
- Optional: Python 3 with Pillow, only if you want to regenerate images.

### Run locally

```bash
# from the repository root — pick one

# Python (no install)
python -m http.server 4173

# Node
npx serve -l 4173 .

# VS Code: install the "Live Server" extension and click "Go Live" on index.html
```

Open <http://localhost:4173>. The installer downloads work locally too, because `install/` is served from the site root.

### Verify the download URLs

```bash
curl -I "http://localhost:4173/install/v1/Goodstuff-Work%20Setup%200.4.0.exe"
curl -I "http://localhost:4173/install/v1/Goodstuff-Work%20Android%200.4.0.apk"
```

Both should return `200`. There is nothing to build, install or compile.

<br/>

## Project structure

```
.
├── index.html                     The entire page: content, SEO, Open Graph, JSON-LD, SVG sprite
├── assets/
│   ├── css/
│   │   ├── tokens.css             Design tokens: colours, type, spacing, radii, motion, focus ring
│   │   ├── base.css               @font-face, reset, typography, buttons, reveal system (JS-gated)
│   │   ├── components.css         Nav, gallery, workspace, platforms, FAQ, footer, feature demos
│   │   └── cinema.css             Hero orb, marquee, cinematic showcase, capability band,
│   │                              feature rail, comparison board, composer CTA
│   ├── js/
│   │   └── main.js                All behaviour, one dependency-free IIFE
│   └── fonts/                     Inter woff2 (latin, 5 weights) + OFL-Inter.txt
├── install/v1/                    Real installers, served at their public URLs
│   ├── Goodstuff-Work Setup 0.4.0.exe     (188 MB)
│   └── Goodstuff-Work Android 0.4.0.apk   (529 KB)
├── screenshots/                   Six optimized WebP captures from the desktop app
├── docs/                          Curated README screenshots — 13 captures (desktop, mobile, full page)
├── launcher-media/                PNG masters the WebPs are built from (gitignored)
├── scripts/
│   └── make-assets.py             Regenerates WebP shots, raster icons and og.jpg
├── deploy/
│   └── nginx.conf.example         Subdomain server block with installer MIME types and caching
├── glowing-logo.svg               Official glowing G mark (nav, footer, hero orb)
├── favicon.svg · icon-48.png · icon-192.png · apple-touch-icon.png
├── og.jpg                         1200×630 social card
├── robots.txt · sitemap.xml · site.webmanifest
├── llms.txt · llms-full.txt · agents.json     Machine-readable companions for AI agents
├── _headers                       Netlify: security headers, installer MIME types, cache policy
├── vercel.json                    Vercel: the same policy
└── .gitignore
```

### How the layers fit together

```
index.html
  │  loads in order
  ├─► tokens.css ─► base.css ─► components.css ─► cinema.css      (cascade: primitives → page → cinema)
  │
  └─► main.js (type=module, deferred)
        ├─ reads  data-* attributes on the markup (data-gallery-*, data-reveal, data-agent, data-vp, …)
        ├─ toggles classes / ARIA state; CSS does the visual work
        └─ never injects content — the page is complete without it
```

**Architectural decisions**

- **Markup is the source of truth.** Content, captions, FAQ answers and hotspot text all live in `index.html`. JavaScript only reads `data-*` attributes and toggles state. Nothing is rendered client-side.
- **No-JS by default.** `<html class="no-js">` is swapped to `js` by a one-line inline script. Reveal animations are scoped to `.js [data-reveal]`, so without JavaScript every section is visible and every link works.
- **Progressive enhancement for motion.** Each effect checks `matchMedia('(prefers-reduced-motion: reduce)')` at runtime, and CSS has matching `@media` blocks. The two never disagree.
- **One SVG sprite.** Every icon and both logo variants are `<symbol>`s defined once at the top of `<body>` and referenced with `<use href="#id">`.
- **Token-driven theming.** Every colour, radius, shadow and duration is a custom property in `tokens.css`. Changing `--emerald` re-themes the entire site.

<br/>

## Configuration

There is no config file and no environment variables. Everything that changes between deployments is plain text in the repository:

| What | Where |
| --- | --- |
| Download URLs and filenames | Every `<a href="/install/v1/…">` in `index.html` (11 anchors) |
| Visible file sizes, version string | `index.html` — search `188 MB`, `529 KB`, `V1`, `0.4.0` |
| Canonical / OG / Twitter URLs | `index.html` `<head>` |
| Colours, type, spacing | `assets/css/tokens.css` |
| Crawler policy | `robots.txt` |
| Cache & security headers | `_headers` (Netlify) or `vercel.json` (Vercel) |

The production origin is `https://work.goodstuffdesigns.co.za`. If that changes, search for `work.goodstuffdesigns.co.za` across `index.html`, `sitemap.xml`, `robots.txt`, `llms.txt`, `llms-full.txt`, `agents.json` and replace.

<br/>

## Releasing a new version

The site intentionally has no build step, so a release is a checklist rather than a pipeline:

1. **Installers** — place the new builds in `install/<version>/` with their final names (e.g. `Goodstuff-Work Setup 0.5.0.exe`).
2. **Anchors** — in `index.html`, update every `/install/v1/` `href`, each `download="…"` attribute, and the `data-filename` / `data-size` / `data-version` attributes on the 11 download anchors.
3. **Visible copy** — update the sizes, the `V1` / `0.4.0` strings in the hero badge, platform cards and CTA.
4. **Structured data** — in the JSON-LD block, update `softwareVersion`, `releaseNotes`, both `Offer` URLs and `fileSize`.
5. **Agent companions** — update `llms.txt`, `llms-full.txt` and `agents.json` (they must agree with the page).
6. **Sitemap** — bump `<lastmod>` in `sitemap.xml`.
7. **Host configs** — if using Netlify or Vercel, update the two installer paths in `_headers` / `vercel.json`.
8. **Verify** — run the two `curl -I` checks above, then validate the JSON-LD with Google's Rich Results Test.

<br/>

## Deployment

Upload the folder. The only files that must not be deployed are `launcher-media/`, `shots/`, `scripts/` and `deploy/` — the nginx example denies them, and Netlify/Vercel simply don't need them.

### Netlify

Publish directory: repository root. `_headers` is picked up automatically and applies:

- `X-Content-Type-Options`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, COOP and HSTS (2 years, preload)
- Correct MIME types and `Content-Disposition: attachment` on both installers
- `immutable` one-year cache on versioned installers; 7 days on `/assets/*`; 30 days on `/screenshots/*`; `must-revalidate` on `index.html`

### Vercel

`vercel.json` carries the identical policy. `cleanUrls` and `trailingSlash: false` are set.

### nginx

[`deploy/nginx.conf.example`](deploy/nginx.conf.example) is a complete `server` pair for `work.goodstuffdesigns.co.za`: HTTP → HTTPS redirect, TLS placeholders for certbot, the same security headers, MIME-correct installer locations with immutable caching, and a `deny` rule for the non-deployed folders.

```nginx
# installer block — forces download with the right type
location ~* ^/install/v1/.+\.exe$ {
  types { }
  default_type application/vnd.microsoft.portable-executable;
  add_header Content-Disposition 'attachment; filename="Goodstuff-Work Setup 0.4.0.exe"';
  add_header Cache-Control "public, max-age=31536000, immutable";
}
```

<br/>

## SEO & discoverability

| artefact | purpose |
| --- | --- |
| `<title>` and meta description | Keyword-targeted; the description names every agent and both platforms |
| Canonical, `og:url`, `og:image`, `twitter:image` | All absolute, all on `work.goodstuffdesigns.co.za` |
| `robots` / `googlebot` meta | `index, follow, max-image-preview:large` |
| JSON-LD `@graph` | `Organization` → `WebSite` → `SoftwareApplication` (two `Offer`s, `fileSize`, `featureList`, five screenshots) → `BreadcrumbList` → `FAQPage` (six questions) |
| `robots.txt` | Explicitly allows GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, PerplexityBot, Google-Extended, Applebot-Extended; disallows source folders; `Noindex: /install/` |
| `sitemap.xml` | One URL, seven image entries, referenced from `robots.txt` and `<link rel="sitemap">` |
| `site.webmanifest` | Installable metadata with two download shortcuts |
| `llms.txt` | Concise Markdown brief following the llms.txt convention |
| `llms-full.txt` | The complete page content as Markdown |
| `agents.json` | Product, version, downloads with byte sizes and MIME types, agents, features, data-handling policy, FAQ |

Download anchors also carry `data-download`, `data-filename`, `data-size` and `data-version`; every `<section>` has a `data-section` anchor. An agent can extract exact facts without parsing prose.

**Before going live on a new domain:** replace every `work.goodstuffdesigns.co.za` occurrence and confirm the Twitter handle in the two `twitter:site` / `twitter:creator` metas (currently `@goodstuffdesigns`) or remove them.

<br/>

## Accessibility

- **Semantic structure** — one `h1`, ordered headings, `<main>`, `<nav aria-label>`, `<footer>`, landmark roles.
- **Keyboard** — skip link, roving-tabindex tablist with `Home` / `End` / arrow keys, Escape closes the menu, lightbox and hotspots, focus returns to the opener.
- **ARIA** — 174 attributes across the page: `aria-expanded` / `aria-controls` on every toggle, `aria-pressed` on segmented controls, `aria-selected` on tabs, `aria-current` on nav and dots, `role="tooltip"` on hotspots, `aria-modal` on the dialog.
- **Motion** — `prefers-reduced-motion` disables every animation in CSS and is re-checked at runtime in JavaScript.
- **Contrast** — body text `#b3bab6` on `#080808` (10.1:1); muted `#86908b` (6.1:1); button text `#06130d` on emerald `#65dfae` (11.5:1); headings (18.6:1). All exceed WCAG AAA.
- **No-JS** — the page is complete and readable with JavaScript disabled.
- **Touch** — 46 px overlay chevrons and 30 px pagination dots in the mobile gallery; the glyph trail is disabled on coarse pointers.

<br/>

## Performance

| Metric | Value |
| --- | --- |
| Runtime dependencies | 0 |
| JavaScript | ~730 lines, one file, no imports |
| CSS | ~4,000 lines across four files, all custom properties |
| Screenshots | 6 × WebP, 21–45 KB each, 1920×1080, lazy-loaded after the first |
| Fonts | 5 × Inter woff2, 23 KB each, `font-display: swap` |
| Images total | ~190 KB screenshots + 64 KB OG card + 4 KB SVG logo |
| Third-party requests | none |

The only heavy asset is the Windows installer, which is only fetched when the user clicks download.

<br/>

## Regenerating assets

Requires Python 3 and Pillow. The script reads the PNG masters in `launcher-media/` plus the app repository's `icon-512.png` and Inter font files, and writes the WebP screenshots, raster icons and `og.jpg`:

```bash
python scripts/make-assets.py
```

Edit `APP_PUBLIC` at the top of the script if the app repository lives elsewhere. README screenshots in `docs/` were captured with a headless Chromium at 1920×1080 and 390×844.

<br/>

## Known limitations

- The site is a single page by design; there is no routing, i18n or CMS.
- `agents.json`, `llms.txt` and `llms-full.txt` are maintained by hand and must be updated alongside `index.html` on each release.
- The nginx configuration is an example, not a tested production file; TLS paths must be filled in.
- `scripts/make-assets.py` has a hard-coded path to the app repository and is only needed when screenshots or branding change.

<br/>

## License

All rights reserved © 2026 Goodstuff Designs. The Inter typeface is licensed under the SIL Open Font License 1.1 — see [`assets/fonts/OFL-Inter.txt`](assets/fonts/OFL-Inter.txt). The Goodstuff-Work name, logo and screenshots are the property of Goodstuff Designs.

---

<div align="center">

**Goodstuff-Work** — your AI coding workspace.

<a href="https://work.goodstuffdesigns.co.za/"><img src="https://img.shields.io/badge/work.goodstuffdesigns.co.za-080808?style=flat-square&logo=firefox-browser&logoColor=65dfae" alt="Live site" /></a>
&nbsp;
<a href="https://goodstuffdesigns.co.za/"><img src="https://img.shields.io/badge/goodstuffdesigns.co.za-080808?style=flat-square&color=86908b" alt="Goodstuff Designs" /></a>

</div>
