# OAS Website — Astro

Redesign concept for **Owen Allen Solutions (OAS)**, a third-party logistics provider in
Shakopee, Minnesota. Static Astro build, deployed to GitHub Pages.

Live (demo, not indexed): <https://mkokes.github.io/oas-website-demo/>

> **This is an unsolicited design concept, not OAS's live site.** `robots.txt` disallows all
> crawlers and every page carries `noindex, nofollow`. It must never be made indexable
> without the client's written sign-off, so it cannot compete with the real
> `owenallensolutions.com` in search results.

## Stack

- **Astro 7** — static output, zero client framework
- **No CSS framework** — scoped component styles plus a small token layer
- **No runtime dependencies** — the only shipped JS is two small vanilla scripts
  (nav/accordion/form) and one `IntersectionObserver`

Deliberately minimal: no React, no Tailwind, no icon package. Every diagram is hand-written
inline SVG.

## Commands

```bash
npm install
npm run dev      # http://localhost:4321/oas-website-demo/
npm run build    # → dist/
npm run preview  # serve dist locally
```

## Structure

```
src/
  assets/            # photography + retailer logos (Astro-optimised at build)
  components/
    Navbar.astro     # sticky header, transparent → slate, mobile sheet
    Footer.astro
    badges/          # IsoBadge, BbbBadge — monochrome inline SVG
    diagrams/        # the custom schematics (see below)
  layouts/
    BaseLayout.astro # head, SEO, JSON-LD, reveal observer
  pages/
    index.astro      # the whole page
  styles/
    tokens.css       # colour / type / geometry tokens
    global.css       # base + shared primitives + diagram animation
.github/workflows/
  deploy.yml         # withastro/action → GitHub Pages
```

## The diagrams

Every schematic is inline SVG in an `.astro` component — no images, no icon font. They
inherit `currentColor` and the token palette, so they theme with the page, and they stay
crisp at any zoom.

| Component | Where | What it shows |
| --- | --- | --- |
| `FulfillmentDiagram.astro` | Capability 01 | Order intake → pick & pack → dim weight → parcel or LTL/FTL |
| `EdiComplianceDiagram.astro` | Capability 02 | Retailer PO (EDI 850/940) → routing guide + GS1-128 verification → compliant pallet + ASN 856, with the chargeback failure mode struck through |
| `ReturnsRouter.astro` | Returns section | Interactive 5-step flowchart with four disposition branches and a live scan log |
| `KittingAssemblyDiagram.astro` | Capability 04 | Exploded components → assembly rail → POS display kit |
| `IntegrationHub.astro` | Technology | Shopify / Amazon FBM / Retail EDI / SFTP-CSV → Shipedge WMS + OAS Returns → parcel and retail DCs |

### Motion

Path flows use `stroke-dashoffset`, data packets ride `offset-path`, and nodes pulse — all
CSS keyframes, all triggered by one `IntersectionObserver` that adds `.is-live` when a
diagram enters the viewport. Everything is disabled under
`@media (prefers-reduced-motion: reduce)`; nothing animates on load.

### Returns router interactivity

Clicking, hovering, or focusing a step highlights that node and its path, then rewrites the
monospace scan log:

```
RMA-8841 · SKU-402 · PLAN: REBOX · RESTOCK
```

Keyboard: `↑`/`↓` move between steps, `Home`/`End` jump to the ends. State is exposed with
`aria-pressed` on the buttons and mirrored to the SVG via `data-active`.

## Design system

"Industrial blueprint meets modern SaaS": light-first surfaces, deep slate contrast blocks,
1px hairlines, 4–8px radii, and monospace for anything operational (metrics, step numbers,
EDI codes).

- **Surfaces** `#F8FAFC` / `#FFFFFF`, contrast blocks `#0F172A` / `#1E293B`
- **Borders** `#E2E8F0` at 1px
- **Accent** `#26ABE2` for primary CTAs, active diagram nodes and status only
- **Type** Archivo (display) / Inter (body) / JetBrains Mono (operational)
- **No dark mode toggle**, by design

Every colour pairing is measured. All text pairs pass **WCAG AA**. One known trap is
documented in `tokens.css`: `--slate-500` on `--slate-900` measures **3.75:1** and must
never be used for text — use `--slate-400` on dark instead.

## Content notes

- The hero claims **29 major retailers**; the grid shows 18 logos plus a
  **“+ 11 more national retailers”** tile so the numbers reconcile.
- Distribution centres are described as *“Headquartered in Shakopee, MN with two additional
  partner and regional distribution hubs”*. The exact cities are unconfirmed — see the
  `TODO` in `index.astro`.
- Photography is the client's existing stock imagery. All of it should be replaced with real
  photos of the Shakopee facility before launch.

## Quote form

Posts to `formsubmit.co` and forwards to the OAS inbox, so it works on a static host with no
backend.

**One-time activation is required:** FormSubmit emails the recipient address on the first
submission, and nothing is delivered until that link is clicked. Activate it before showing
the site to anyone.

The honeypot field (`_honey`) is `display: none`, `aria-hidden="true"` and `tabindex="-1"` so
it is invisible to users, screen readers and keyboard navigation.

## Accessibility

- `scroll-margin-top` on every anchored section so the sticky header never covers a heading
- Visible focus rings on all interactive elements; accordion and router are real `<button>`s
- Skip link to `#main`
- Diagram SVGs carry `<title>` + `<desc>` and `role="img"`
- Reduced-motion respected throughout

## Deployment

`.github/workflows/deploy.yml` builds with `withastro/action` and publishes to Pages on
every push to `main`. `astro.config.mjs` sets `site` and `base` for the project-site path;
all asset references are base-aware, so nothing breaks under `/oas-website-demo/`.

Requires **Settings → Pages → Source: GitHub Actions**.

## Before this goes live for real

1. Replace stock photography with real facility and staff photos.
2. Confirm the two additional DC locations (see the `TODO`).
3. Verify every retail logo may be displayed, and get current brand assets.
4. Activate and test the form endpoint.
5. Remove the `noindex` meta and `Disallow` in `robots.txt`.
6. Point a real domain at it and set `site`/`base` accordingly.
