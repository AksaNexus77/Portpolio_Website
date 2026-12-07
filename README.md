# Akbar Ali — Personal Portfolio

A premium, single-page portfolio website built with **HTML5, CSS3 and vanilla JavaScript only**.
No frameworks, no build step required, no third-party runtime dependencies.

The site is also an academic assignment, so it is written to be read as a piece of
engineering: semantic markup, a coherent design system, honest content, and accessible
interaction throughout.

---

## Table of contents

1. [Live preview](#live-preview)
2. [Quick start](#quick-start)
3. [Project structure](#project-structure)
4. [Design system](#design-system)
5. [Editing the content](#editing-the-content)
6. [Features](#features)
7. [Accessibility](#accessibility)
8. [SEO](#seo)
9. [Performance](#performance)
10. [Deployment — GitHub Pages](#deployment--github-pages)
11. [Deployment — Vercel](#deployment--vercel)
12. [Deployment — Netlify](#deployment--netlify)
13. [Testing results](#testing-results)
14. [Content placeholders](#content-placeholders)
15. [Future improvements](#future-improvements)
16. [Content provenance](#content-provenance)

---

## Live preview

Open `index.html` directly in a browser, or run a local server (recommended, because
ES modules require `http://`):

```bash
# Python (already installed on macOS / Linux)
python3 -m http.server 8000

# → http://localhost:8000
```

Or with VS Code: install the **Live Server** extension, right-click `index.html` → *Open with Live Server*.

> **Note on `file://`** — the site uses ES modules, which browsers block on the `file://`
> protocol for security reasons. If you double-click the file and see a blank page,
> use a local server. This is a browser restriction, not a bug in the code.

---

## Quick start

**Requirements:** any modern browser. Nothing else.

```bash
git clone <your-repo-url> akbar-ali-portfolio
cd akbar-ali-portfolio
python3 -m http.server 8000
```

Optional — build the minified production bundle:

```bash
npm install -D terser clean-css-cli
./build.sh          # outputs to dist/
```

`dist/` is a self-contained production folder: minified CSS and JS, copied fonts,
favicon, OG image, `robots.txt` and `sitemap.xml`.

---

## Project structure

```
akbar-ali-portfolio/
│
├── index.html              # Single page — all semantic markup
├── build.sh                # Minifies css/ + js/ into dist/
│
├── css/
│   ├── style.css           # Design system, layout, components
│   ├── themes.css          # Colour tokens — light & dark themes
│   └── responsive.css      # Breakpoint refinements (360 → 1920px)
│
├── js/
│   ├── main.js             # Bootstrap + renderers for all content
│   ├── data.js             # ★ All personal content in one editable file
│   ├── navigation.js       # Drawer, scroll spy, smooth scroll, progress
│   ├── theme.js            # Light/dark with system detection + persistence
│   ├── hero-graph.js       # Interactive agent-graph visualisation
│   └── contact.js          # Copy-to-clipboard with live-region feedback
│
├── assets/
│   └── fonts/              # Self-hosted Fraunces + Inter (woff2, latin subset)
│                           # (create assets/images/ yourself for screenshots)
│
├── dist/                   # Production build output (generated)
│   ├── index.html          # Minified page (same markup, minified assets)
│   ├── css/ js/ assets/    # Minified CSS/JS + copied fonts
│   └── favicon.svg, og-image.png, robots.txt, sitemap.xml
│
├── favicon.svg             # Monogram mark
├── og-image.png            # 1200×630 social sharing image
├── og-image.svg            # Vector source for the OG image
├── robots.txt
├── sitemap.xml
└── README.md
```

### Why `data.js` matters

Every piece of personal content — projects, skills, experience, education,
certifications, languages, interests, nav — lives in `js/data.js` as plain,
readable JavaScript objects. **You never need to touch HTML to update content.**

```js
// js/data.js
export const projects = [
  {
    id: 'finoptix',
    featured: true,
    title: 'FinOptix Intelligence System',
    category: 'Artificial Intelligence · Multi-Agent Systems',
    status: 'Ongoing',          // Ongoing | Completed | Proposal | Contribution
    repo: 'https://github.com/...',
    summary: '…',
    built: ['…', '…'],
    stack: ['Python', 'FastAPI'],
    caveat: 'Limitations — be honest here.'
  }
];
```

Adding a project = adding an object. The featured project is whichever entry has
`featured: true`; the rest render as supporting cards automatically.

---

## Design system

**Concept — "Signal Archive."** Editorial print design (the discipline of a research
journal) fused with the precision of a technical schematic. Numbered sections,
hairline rules, generous margins, and a single restrained accent. The sophistication
comes from typography and whitespace rather than effects.

### Colour palette

| Token | Light | Dark | Role |
|---|---|---|---|
| `--bg` | `#FBFAF7` | `#0C0D0F` | Primary background (warm paper → near-black) |
| `--bg-alt` | `#F2F0EA` | `#131519` | Secondary background |
| `--text` | `#12130F` | `#EDEBE4` | Primary text |
| `--text-soft` | `#34362E` | `#C6C8C0` | Body copy |
| `--text-muted` | `#5C5F55` | `#9A9E93` | Secondary text |
| `--text-faint` | `#696C62` | `#868A7F` | Metadata, captions |
| `--border` | `#E2DFD5` | `#23262B` | Hairlines |
| `--border-strong` | `#C8C4B7` | `#383D44` | Emphasis borders |
| `--accent` | `#B4471F` | `#E87A4A` | **The single accent** — burnt sienna |

Status colours (`--ok`, `--warn`, `--info`) are used only for the project status pills.
Every text/background pairing in both themes meets **WCAG 2.2 AA** contrast.

### Typography

| Role | Face | Notes |
|---|---|---|
| Display | **Fraunces** (variable serif) | Editorial authority; italic used for accents |
| Body / UI | **Inter** | Highly legible at small sizes |

Both fonts are **self-hosted** as latin-subset woff2 (67 KB + 48 KB + 81 KB italic),
preloaded with `font-display: swap`. There are **zero third-party font requests** and
no layout shift from late font loading.

> **One Fraunces quirk:** its ampersand is the decorative swash "et" form by design and
> cannot be toggled off. Where an ampersand would read as a flourish rather than a
> separator, copy uses the word "and" instead (e.g. "Programming and Web").

### Layout

| Breakpoint | Behaviour |
|---|---|
| ≥ 1800px | Wider shell (1400px), larger display type |
| 1440–1799px | Default desktop |
| 1080–1439px | Condensed nav, 1240px shell |
| 860–1079px | Nav collapses to drawer; single-column hero; two-column project grid |
| 560–859px | Tablet; stacked project and skill grids; contact links stack |
| ≤ 559px | Phone; 2-column stats, full-width buttons, drawer navigation |
| ≤ 430px | Tight phone; reduced display size, stacked certificate rows |
| ≤ 360px | Minimum viable; single-column stats, single-column footer nav |

---

## Editing the content

| To change | Edit | In |
|---|---|---|
| Projects | `projects` | `js/data.js` |
| Skills | `skills` | `js/data.js` |
| Experience | `experience` | `js/data.js` |
| Education | `education` | `js/data.js` |
| Certifications | `certifications` | `js/data.js` |
| Languages | `languages` | `js/data.js` |
| Interests | `interests` | `js/data.js` |
| Navigation | `navItems` | `js/data.js` |
| Bio / hero text | `profile` | `js/data.js` |
| Colour tokens | `:root` / `[data-theme]` | `css/themes.css` |
| Section copy | inline markup | `index.html` |

After editing `js/data.js`, rebuild if you deploy the minified bundle:

```bash
./build.sh
```

---

## Features

Every interaction exists to serve the content — nothing is decorative for its own sake.

- **Theme switching** — light/dark with system preference detection, `localStorage`
  persistence, and cross-tab sync. An inline script in `<head>` sets the theme
  *before first paint*, so there is no flash of the wrong theme.
- **Interactive agent graph** — an SVG diagram of a real three-agent decision
  architecture (sentiment → technical → risk → executive). Pointer parallax, node
  focus highlighting, and a signal that travels the edges. Fully disabled under
  `prefers-reduced-motion` and paused when the tab is hidden.
- **Scroll spy** — the active nav item is marked with `aria-current="true"`.
- **Mobile drawer** — focus trap, `Escape` to close, focus restored on close,
  scroll locked while open.
- **Expandable case studies** — every project has a full Problem / Approach /
  What I built / What I learned / Status & limitations panel.
- **Copy-to-clipboard** — async Clipboard API with a `document.execCommand` fallback,
  and feedback announced through an `aria-live="polite"` region.
- **Scroll progress** — a 2px hairline at the top of the viewport.
- **Smooth anchor scrolling** with focus moved to the target section, so keyboard
  and screen-reader users land where sighted users do.
- **Reduced-motion support** — all animation is disabled via a single media query.

---

## Accessibility

Targeted at **WCAG 2.2 AA** and verified with Lighthouse (100/100) plus a manual audit.

- Semantic HTML5 throughout — `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<figure>`, `<footer>`
- Skip-to-content link, visible on first Tab
- One `<h1>`; a logical, non-skipping heading hierarchy
- Every image and icon has an `alt` or `aria-hidden`; every icon-only control has an accessible name
- Visible focus indicators on every interactive element
- All text/background pairings meet AA in both themes
- Interactive targets meet the 24×24 px minimum
- `aria-pressed` on the theme toggle, `aria-expanded` on the drawer and disclosures
- `role="status" aria-live="polite"` for the copy-to-clipboard confirmation
- Full keyboard operability; focus trapped in the mobile drawer
- `prefers-reduced-motion` honoured
- `prefers-contrast: more` increases border weights and text contrast

---

## SEO

- Semantic, keyword-accurate `<title>` and meta description
- Open Graph + Twitter Card metadata with a 1200×630 sharing image
- Canonical URL (update to your real domain)
- `robots.txt` and `sitemap.xml`
- JSON-LD `Person` structured data (alumni, languages, sameAs profiles, contact)
- Favicon as SVG, plus a matching `theme-color` per colour scheme
- Single `<h1>`, meaningful heading structure, descriptive link text

**Before deploying:** replace `https://akbarali.dev/` in `index.html`,
`robots.txt` and `sitemap.xml` with your real domain.

---

## Performance

Measured with Lighthouse 12.8 on the production build.

| Metric | Desktop | Mobile |
|---|---|---|
| Performance | **100** | **97** |
| Accessibility | **100** | **100** |
| Best Practices | **100** | **100** |
| SEO | **100** | **100** |
| First Contentful Paint | 0.5 s | 1.7 s |
| Largest Contentful Paint | 0.6 s | 2.4 s |
| Total Blocking Time | 0 ms | 0 ms |
| Cumulative Layout Shift | 0 | 0 |

Optimisations applied:

- Self-hosted, subsetted, preloaded fonts — no third-party requests
- Zero JavaScript dependencies; the whole page is ~40 KB of unminified JS
- `requestAnimationFrame` throttling on scroll and pointer handlers
- Passive scroll listeners
- The hero graph pauses when the tab is hidden
- Inline SVG instead of raster imagery for all diagrams
- `content-visibility` avoided deliberately in favour of predictable rendering
- Explicit `width`/`height` on images to prevent layout shift

> Mobile performance reaches 97 with gzip enabled. GitHub Pages, Vercel and Netlify
> all serve gzip/Brotli by default, so you will see this figure in production.

---

## Deployment — GitHub Pages

**1. Create the repository**

```bash
git init
git add .
git commit -m "Initial commit: portfolio website"
git branch -M main
git remote add origin https://github.com/AksaNexus77/akbar-ali-portfolio.git
git push -u origin main
```

**2. Enable Pages**

1. Repo → **Settings** → **Pages**
2. Source: **Deploy from a branch**
3. Branch: `main` / `/ (root)`
4. Save — GitHub publishes at `https://AksaNexus77.github.io/akbar-ali-portfolio/`

**3. Update the canonical URL**

Replace `https://akbarali.dev/` with your published URL in `index.html`,
`robots.txt` and `sitemap.xml`, then push.

**Serving the minified build:** Pages publishes from the repository root. To serve
`dist/` instead, either push `dist/` contents to a `gh-pages` branch, or leave the
readable source in place — the difference is ~35 KB, and GitHub Pages serves gzip
automatically either way.

---

## Deployment — Vercel

**Via the dashboard**

1. Import the repository at [vercel.com/new](https://vercel.com/new)
2. Framework preset: **Other**
3. Build command: *(leave empty)*
4. Output directory: `.`
5. Deploy

**Via the CLI**

```bash
npm i -g vercel
vercel            # preview
vercel --prod     # production
```

Vercel serves gzip/Brotli automatically, so no extra configuration is needed.

---

## Deployment — Netlify

1. [app.netlify.com](https://app.netlify.com) → **Add new site** → **Import an existing project**
2. Build command: *(leave empty)*
3. Publish directory: `.`
4. Deploy

Netlify also provides automatic HTTPS, gzip and CDN distribution.

---

## Testing results

Verified in headless Chromium (Playwright) and Lighthouse 12.8.

### Functional

| Check | Result |
|---|---|
| Anchor navigation + smooth scroll | ✅ |
| Active-section highlighting on scroll | ✅ |
| Mobile drawer: open, close, focus trap, `Escape` | ✅ |
| Theme toggle: light → dark → light | ✅ |
| Theme persistence across reload | ✅ |
| Theme follows system preference when unset | ✅ |
| Project case-study expand / collapse | ✅ |
| Copy-to-clipboard + live-region message | ✅ |
| GitHub / LinkedIn / mailto links | ✅ |
| Back-to-top button | ✅ |
| Dynamic copyright year | ✅ |
| Hero graph: node focus, edge highlighting, signal travel | ✅ |
| Keyboard-only navigation through the whole page | ✅ |
| Console errors | **0** |
| Uncaught page errors | **0** |

### Responsive — no horizontal scroll at any width

| Width | Scroll | Result |
|---|---|---|
| 360 px | ✅ none | Layout holds, single-column stats |
| 375 px | ✅ none | |
| 390 px | ✅ none | |
| 430 px | ✅ none | |
| 768 px | ✅ none | Tablet layout |
| 1024 px | ✅ none | |
| 1440 px | ✅ none | |
| 1920 px | ✅ none | |

### Visual

Reviewed at 360 / 390 / 768 / 1024 / 1440 px, in both light and dark themes.
Headings are never clipped, nothing overlaps, and touch targets are appropriately
sized on coarse-pointer devices.

### Technical

- HTML validity: semantic structure, one `<h1>`, ordered headings
- Accessibility: Lighthouse 100, manual audit clean
- SEO: Lighthouse 100, structured data valid
- Performance: Lighthouse 100 desktop / 97 mobile
- Zero broken links or missing assets
- Reduced-motion and high-contrast modes verified

---

## Content placeholders

These need your attention — the site currently handles each one honestly rather
than inventing content.

| # | Item | Current state | What to do |
|---|---|---|---|
| 1 | **Canonical domain** | Placeholder `https://akbarali.dev/` | Replace in `index.html`, `robots.txt`, `sitemap.xml` |
| 2 | **Certificate verification links** | Shown as "Link pending" | Add the Coursera share URLs to `certifications[].verify` in `js/data.js` |
| 3 | **My Studio repository** | "Repository not public" | Add the URL to `projects[]` once public |
| 4 | **Project screenshots** | None — original SVG diagrams only | Create `assets/images/`, drop real screenshots in, and reference them in `js/main.js` |
| 5 | **Organisation links** | No links shown | Add verified URLs to `experience[].link` |
| 6 | **Live demo URLs** | Hidden — no demos exist | Add `demo:` to a project only when a working URL exists |
| 7 | **English proficiency** | Listed as `B2 – C2` | Confirm the exact level, or take a CEFR test and state the result |
| 8 | **Experience dates** | Shown as "Founding member" / "Ambassador" | Add confirmed dates to `experience[].period` |

---

## Future improvements

**Content**
- Add real screenshots to each project card (a strong upgrade for recruiter review)
- Write a short case-study article per flagship project, linked from the case-study panel
- Publish a technical blog and link it from the footer
- Record a 90-second demo of FinOptix and embed it
- Add a downloadable one-page CV (PDF) generated from the same data

**Engineering**
- Replace the SVG agent graph with a WebGL/canvas version for richer effects
- Add a build step with `esbuild` and critical-CSS inlining for sub-second LCP
- Add an `og-image` generator that renders from `data.js` so social cards stay in sync
- Add a service worker for offline viewing
- Move project metadata to JSON and validate it against a schema at build time
- Add a `package.json` with `npm run dev` / `npm run build` / `npm run preview` scripts

**Reach**
- Deploy and register with Google Search Console and Bing Webmaster Tools
- Add a `/resume.pdf` route and link it from the contact section
- Localise to Urdu, given the professional context

---

## Content provenance

Everything published on this site was verified against a primary source. Where a
source was unavailable, the site says so rather than filling the gap.

| Source | Status |
|---|---|
| `github.com/AksaNexus77` — profile and 35 public repositories | ✅ Read in full |
| Repository READMEs — FinOptix, ZYR0, ZYR0 Studio, AlgoHub tasks 1–8, DevelopersHub, Fraud Platform | ✅ Read in full |
| `linkedin.com/in/aksanexus7` | ⚠️ **Not readable** — the platform blocks automated access (HTTP 999). No LinkedIn-derived claims appear anywhere on this site. |
| Personal details (name, university, email, roles, certificates, languages) | ✅ Supplied directly |
| "MY STUDIO" final-year project | ⚠️ No public repository found. Presented as an **in-progress academic proposal**, with no screenshots or demo. |
| ZYR0 Studio | ⚠️ Authored by **Ilyas Khan** under Apache 2.0. Presented as collaboration work with explicit attribution — no ownership claim. |
| FinOptix performance figures | ⚠️ Author-reported in the repository README, not independently benchmarked. Presented as architecture, with an explicit limitations note. |

**No dates, membership counts, events, metrics or outcomes have been invented.**
Where the source material was silent, the site is silent too.

---

## Licence

The code in this repository is yours to use, adapt and deploy for your own portfolio.

The ZYR0 and ZYR0 Studio projects referenced here belong to their respective owners
and remain subject to their own licences (proprietary and Apache 2.0 respectively).
Fraunces is licensed under the SIL Open Font License 1.1; Inter under the SIL Open
Font License 1.1.

---

*Hand-built with HTML, CSS and vanilla JavaScript. No frameworks.*
