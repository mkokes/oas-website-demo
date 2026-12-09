# Owen Allen Solutions Styleguide

> Written for AI coding agents and the developers working with them. Every value below is a
> design token: **reference the token, never the raw value.** If you need something this guide
> doesn't cover, use the closest token and flag the gap instead of inventing a new value.

## Overview

OAS is a single-source third-party logistics (3PL) provider in Shakopee, Minnesota: ecommerce and retail fulfillment, retail compliance, returns and reverse logistics, kitting and value-added services, print, and discounted freight.

**Audience:** Operations, supply-chain and ecommerce leads at retail brands doing roughly 500 to 10,000+ orders a month, who ship to major North American retailers and are frustrated by fragmented vendors and written-off returns.  
**Personality:** Direct, Operationally credible, Plain-spoken, Human, not corporate, Understated confidence

## Voice and tone

Talk like a warehouse lead who has shipped for the biggest retailers in America: short declarative sentences, concrete operational nouns (routing guide, ASN, RMA, pick and pack, DC), no marketing superlatives. Say what we do and what we do not, and admit limits rather than overselling.

**Do**

- Lead with the operational specific, not the benefit: 'Returns processed and reported in two business days' beats 'fast returns'.
- Name the real artifacts: routing guides, EDI 856/940/945/810, RMA numbers, chargebacks, ASNs, pack-out rules.
- Write in second person and address the reader as the operator: 'your inventory', 'the retailer's routing guide'.
- Use an em dash or a full stop instead of a comma splice; keep one idea per sentence.
- Use US spelling: fulfillment, center, color, optimized, labeling.
- Keep headlines to three short fragments where possible (Every order. Every retailer. Every return.).

**Don't**

- Do not use hype adjectives: revolutionary, cutting-edge, world-class, seamless, robust, leverage, unlock.
- Do not claim to be a 'partner' without showing the behavior that proves it.
- Do not write 'Lorem ipsum', placeholder testimonials, or invented statistics.
- Do not use exclamation marks or emoji.
- Do not promise capabilities OAS does not actually offer; say 'we'll point you to a partner we trust' instead.
- Do not use UK spellings (fulfilment, centre, optimised, labelling) — this is a Minnesota company.

## Using these tokens

| File | Purpose |
| --- | --- |
| `tokens.css` | CSS custom properties, with dark-mode overrides. Import once, globally. |
| `tailwind.css` | Tailwind v4 CSS entry (`@theme`). Use instead of tokens.css in Tailwind projects. |
| `tokens.json` | W3C Design Tokens (DTCG) for Style Dictionary, Figma plugins and other tools. |

- Style with CSS custom properties (`var(--color-primary)`, `var(--space-4)`, `var(--radius-md)`) or the matching Tailwind utilities listed in each table.
- Never hardcode a hex code, px size, font name, shadow or easing that a token already represents.
- Use **role** colors (`--color-bg`, `--color-text`, `--color-link`...) for UI. They switch automatically in dark mode. Use raw palette steps only for illustrations, charts and one-off accents.
- Dark mode is driven by `data-theme="dark"` on `<html>`, falling back to the OS preference unless `data-theme="light"` is set.

## Color

### Semantic roles

| Role | Use for | Light | Dark | CSS variable | Tailwind |
| --- | --- | --- | --- | --- | --- |
| `bg` | Page background | `--color-neutral-50` | `--color-neutral-900` | `var(--color-bg)` | `*-bg` |
| `surface` | Cards, panels, menus and other raised areas | `--color-neutral-100` | `--color-neutral-800` | `var(--color-surface)` | `*-surface` |
| `text` | Body text and headings | `--color-neutral-900` | `--color-neutral-50` | `var(--color-text)` | `*-text` |
| `textMuted` | Secondary text, captions, placeholders | `--color-neutral-700` | `--color-neutral-300` | `var(--color-text-muted)` | `*-text-muted` |
| `border` | Dividers and input/card borders | `--color-neutral-200` | `--color-neutral-800` | `var(--color-border)` | `*-border` |
| `primary` | Fill for primary actions and selected states | `--color-primary-600` | `--color-primary-400` | `var(--color-primary)` | `*-primary` |
| `onPrimary` | Text and icons placed on a primary fill | white | `--color-neutral-900` | `var(--color-on-primary)` | `*-on-primary` |
| `link` | Links, focus rings, current nav item, brand-colored text and icons on the background | `--color-primary-600` | `--color-primary-300` | `var(--color-link)` | `*-link` |
| `success` | Success messages and icons | `--color-success-700` | `--color-success-400` | `var(--color-success)` | `*-success` |
| `warning` | Warning messages and icons | `--color-warning-700` | `--color-warning-400` | `var(--color-warning)` | `*-warning` |
| `danger` | Errors, destructive actions | `--color-danger-600` | `--color-danger-400` | `var(--color-danger)` | `*-danger` |
| `info` | Informational messages and icons | `--color-info-700` | `--color-info-400` | `var(--color-info)` | `*-info` |

### Palette

Each color has an 11-step scale. Token: `--color-<name>-<step>`, Tailwind `*-<name>-<step>`.

| Step | primary | secondary | accent | neutral | success | warning | danger | info |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 50 | `#eef9ff` | `#f4f7f9` | `#fff5e8` | `#F6F4EF` | `#ecfcef` | `#fff4ef` | `#fff4f2` | `#eff8ff` |
| 100 | `#d5f0ff` | `#e7ecef` | `#ffe8c6` | `#EDE9DF` | `#d9f3dd` | `#ffe5d8` | `#ffe4e0` | `#d9effe` |
| 200 | `#ace2ff` | `#d4dade` | `#fcd291` | `#d3dadf` | `#bee5c5` | `#fecdb4` | `#ffcbc2` | `#bedef4` |
| 300 | `#79cdf7` | `#bac2c8` | `#e8a93c` | `#b9c3c9` | `#9cd0a6` | `#f0b18f` | `#fca89a` | `#9cc8e4` |
| 400 | `#26abe2` | `#98a3aa` | `#d0952d` | `#97a4ab` | `#71b47f` | `#da8b60` | `#e88070` | `#71a9cd` |
| 500 | `#26ABE2` | `#7c8890` | `#af7b17` | `#7a8991` | `#499a5e` | `#c46b35` | `#d35b4c` | `#4a8eb7` |
| 600 | `#0E6E9C` | `#637179` | `#936400` | `#62717b` | `#15803d` | `#b45309` | `#bf382b` | `#0e6e9c` |
| 700 | `#006387` | `#4f5d66` | `#795200` | `#55656f` | `#036e31` | `#914000` | `#b42318` | `#02628d` |
| 800 | `#004f6c` | `#3b4a53` | `#604100` | `#3c4a52` | `#005725` | `#743200` | `#890803` | `#004d71` |
| 900 | `#003d55` | `#2b3a43` | `#4c3200` | `#0A1117` | `#00451b` | `#5c2600` | `#6f0100` | `#003d59` |
| 950 | `#002839` | `#16262f` | `#322000` | `#1c252b` | `#002d10` | `#3e1700` | `#4b0100` | `#00273c` |

### Contrast

Target: **WCAG AA**. Text needs 4.5:1; UI elements such as primary-on-background need 3:1.

| Foreground | Background | Mode | Ratio | Required | Result |
| --- | --- | --- | --- | --- | --- |
| `text` | `bg` | light | 17.28:1 | 4.5:1 | Pass |
| `text` | `surface` | light | 15.67:1 | 4.5:1 | Pass |
| `textMuted` | `bg` | light | 5.49:1 | 4.5:1 | Pass |
| `textMuted` | `surface` | light | 4.98:1 | 4.5:1 | Pass |
| `onPrimary` | `primary` | light | 5.63:1 | 4.5:1 | Pass |
| `link` | `bg` | light | 5.12:1 | 4.5:1 | Pass |
| `link` | `surface` | light | 4.65:1 | 4.5:1 | Pass |
| `success` | `bg` | light | 5.83:1 | 4.5:1 | Pass |
| `warning` | `bg` | light | 6.50:1 | 4.5:1 | Pass |
| `danger` | `bg` | light | 5.01:1 | 4.5:1 | Pass |
| `info` | `bg` | light | 6.10:1 | 4.5:1 | Pass |
| `text` | `bg` | dark | 17.28:1 | 4.5:1 | Pass |
| `text` | `surface` | dark | 8.33:1 | 4.5:1 | Pass |
| `textMuted` | `bg` | dark | 10.59:1 | 4.5:1 | Pass |
| `textMuted` | `surface` | dark | 5.11:1 | 4.5:1 | Pass |
| `onPrimary` | `primary` | dark | 7.24:1 | 4.5:1 | Pass |
| `link` | `bg` | dark | 10.75:1 | 4.5:1 | Pass |
| `link` | `surface` | dark | 5.18:1 | 4.5:1 | Pass |
| `success` | `bg` | dark | 7.72:1 | 4.5:1 | Pass |
| `warning` | `bg` | dark | 7.09:1 | 4.5:1 | Pass |
| `danger` | `bg` | dark | 7.01:1 | 4.5:1 | Pass |
| `info` | `bg` | dark | 7.47:1 | 4.5:1 | Pass |

**Do**

- Use `var(--color-primary)` as the fill for the single most important action on a screen, and put its text and icons in `var(--color-on-primary)`.
- Use `var(--color-link)` (not `primary`) for links, focus rings, the current nav item and brand-colored text or icons on the background.
- Only pair foreground and background roles that pass in the contrast table.
- Use the three-value brand blue deliberately: #26ABE2 as the accent on dark, #0E6E9C for text on the light paper (5.1:1), and #6CC7EE only for hover states.
- Pair ink (#0A1117) sections with paper (#F6F4EF) sections, alternating to divide the page into chapters.
- Use the hazard amber (#E8A93C) sparingly as a signal color; it comes from the racking in the company's own photography.
- Keep muted body text at #55656F or darker on paper, and at 72% white or lighter on ink.

**Don't**

- Hardcode hex values, even ones that match a palette step.
- Use a raw palette step where a role exists; it won't adapt to dark mode.
- Use `primary` as a large background fill; it is an accent.
- Signal state with color alone; pair it with an icon or text.
- Do not put brand blue #26ABE2 as text on the paper background — it measures 3.7:1 and fails AA.
- Do not introduce a second accent hue; the palette is one blue plus one amber.
- Do not use pure black or pure white as a surface; the neutrals are warm, not neutral-gray.
- Do not use gradients as backgrounds. The only gradient permitted is a photographic scrim or the CTA card glow.

## Typography

| Use | Family | Weights | CSS variable | Tailwind | Load from |
| --- | --- | --- | --- | --- | --- |
| Headings | Archivo | 600, 700, 800 | `var(--font-heading)` | `font-heading` | [Google Fonts](https://fonts.googleapis.com/css2?family=Archivo:wght@600;700;800&display=swap) |
| Body | Archivo | 400, 500, 600 | `var(--font-body)` | `font-body` | [Google Fonts](https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600&display=swap) |
| Code | JetBrains Mono | 400, 500, 700 | `var(--font-mono)` | `font-mono` | [Google Fonts](https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&display=swap) |

### Type scale

Base size 17px, ratio 1.25. Use `--text-<step>` with its companion `--text-<step>--line-height`, `--letter-spacing` and `--font-weight` variables (Tailwind `text-<step>` applies all four).

| Step | Size | Line height | Weight | Letter spacing | CSS variable |
| --- | --- | --- | --- | --- | --- |
| `xs` | 11px / 0.6875rem | 1.45 | 500 | 0.18em | `var(--text-xs)` |
| `sm` | 13.6px / 0.85rem | 1.5 | 400 | 0em | `var(--text-sm)` |
| `base` | 17px / 1.0625rem | 1.6 | 400 | 0em | `var(--text-base)` |
| `lg` | 21.25px / 1.3281rem | 1.5 | 400 | 0em | `var(--text-lg)` |
| `xl` | 26.56px / 1.66rem | 1.35 | 800 | -0.01em | `var(--text-xl)` |
| `2xl` | 33.2px / 2.075rem | 1.25 | 800 | -0.01em | `var(--text-2xl)` |
| `3xl` | 54px / 3.375rem | 1.02 | 800 | -0.035em | `var(--text-3xl)` |
| `4xl` | 84px / 5.25rem | 1.04 | 800 | -0.04em | `var(--text-4xl)` |

### Elements

| Element | Step | Family |
| --- | --- | --- |
| h1 | `4xl` | `var(--font-heading)` |
| h2 | `3xl` | `var(--font-heading)` |
| h3 | `2xl` | `var(--font-heading)` |
| h4 | `xl` | `var(--font-heading)` |
| Lead paragraph | `lg` | `var(--font-body)` |
| Body | `base` | `var(--font-body)` |
| Small / UI labels | `sm` | `var(--font-body)` |
| Caption | `xs` | `var(--font-body)` |

**Do**

- Use `var(--font-heading)` for h1–h4 and `var(--font-body)` for everything else.
- Use `var(--font-mono)` only for code, keyboard keys and tabular IDs.
- Set every eyebrow, spec label, step number and stat caption in JetBrains Mono, uppercase, with 0.08–0.18em tracking.
- Use Archivo 800 with -0.03em to -0.04em tracking for headlines, and tighten line-height to 1.02–1.04.
- Scale headlines with clamp() so they never need a breakpoint; the hero runs clamp(36px, 7.1vw, 84px).
- Keep body copy at a 56–62ch measure.

**Don't**

- Introduce font families or font sizes that are not in this guide.
- Use weights that are not loaded (heading and body use 400, 500, 600, 700, 800).
- Set body text below the base step for paragraphs.
- Do not use the mono face for paragraphs; it is a label face only.
- Do not exceed four weights of Archivo on a page.
- Do not letter-space body text, and never letter-space in lowercase.
- Do not center long headlines; the layout is left-anchored throughout.

## Spacing and layout

### Spacing

Multiples of 4px. Tailwind spacing utilities use the same numbers (`p-4` = `--space-4`).

| Token | Value |
| --- | --- |
| `var(--space-0)` | 0px / 0rem |
| `var(--space-1)` | 4px / 0.25rem |
| `var(--space-2)` | 8px / 0.5rem |
| `var(--space-3)` | 12px / 0.75rem |
| `var(--space-4)` | 16px / 1rem |
| `var(--space-5)` | 20px / 1.25rem |
| `var(--space-6)` | 24px / 1.5rem |
| `var(--space-8)` | 32px / 2rem |
| `var(--space-10)` | 40px / 2.5rem |
| `var(--space-11)` | 44px / 2.75rem |
| `var(--space-13)` | 52px / 3.25rem |
| `var(--space-16)` | 64px / 4rem |

### Radius

| Token | Value | Tailwind |
| --- | --- | --- |
| `var(--radius-none)` | 0px | `rounded-none` |
| `var(--radius-sm)` | 2px | `rounded-sm` |
| `var(--radius-md)` | 3px | `rounded-md` |
| `var(--radius-lg)` | 3px | `rounded-lg` |
| `var(--radius-xl)` | 4px | `rounded-xl` |
| `var(--radius-full)` | 9999px | `rounded-full` |

### Elevation

| Token | Value | Tailwind |
| --- | --- | --- |
| `var(--shadow-sm)` | `0 1px 0px 0px rgb(0 0 0 / 0.09)` | `shadow-sm` |
| `var(--shadow-md)` | `0 8px 22px -10px rgb(0 0 0 / 0.7)` | `shadow-md` |
| `var(--shadow-lg)` | `0 12px 32px -12px rgb(0 0 0 / 0.18)` | `shadow-lg` |

### Motion

| Token | Value |
| --- | --- |
| `var(--duration-fast)` | 180ms |
| `var(--duration-normal)` | 300ms |
| `var(--duration-slow)` | 700ms |
| `var(--ease-standard)` | `cubic-bezier(0.22, 0.61, 0.36, 1)` |
| `var(--ease-enter)` | `cubic-bezier(0.22, 0.61, 0.36, 1)` |
| `var(--ease-exit)` | `cubic-bezier(0.3, 0, 1, 1)` |

### Breakpoints

Mobile-first: write base styles for small screens, then add `min-width` media queries.

| Name | Min width |
| --- | --- |
| `sm` | 560px |
| `md` | 820px |
| `lg` | 900px |
| `xl` | 1040px |

**Do**

- Use spacing tokens for every margin, padding and gap.
- Use `--ease-enter` for things appearing, `--ease-exit` for things leaving, `--ease-standard` otherwise.
- Constrain content to a 1280px max width with a fluid gutter of clamp(20px, 5vw, 64px).
- Anchor copy to the left edge of that container and let imagery run to the bleed.
- Use 1px hairline rules and a 1px grid gap to divide content instead of shadows or cards.
- Give sections vertical rhythm with clamp(64px, 9vw, 124px) padding.

**Don't**

- Use arbitrary px values for spacing, radius or shadows.
- Animate layout properties (width, height, top) when a transform or opacity change would do.
- Do not center-stack a hero; every section is left-anchored with an asymmetric column split.
- Do not use a three-equal-card feature grid as the primary composition.
- Do not nest cards inside cards.
- Do not let any element exceed the container and cause horizontal scroll; measure scrollWidth against clientWidth at every breakpoint.

## Logo

| Variant | File | Use on |
| --- | --- | --- |
| White on dark | `assets/oas-logo-white.png` | dark backgrounds |
| Ink on light | `assets/oas-logo-ink.png` | light backgrounds |

- **Minimum size:** 36px tall in the site header; 31px when the header is in its condensed sticky state; 40px in the footer.
- **Clear space:** Keep at least the height of the lowercase 'o' clear on all sides. Never crop the diagonal swoosh that crosses the monogram.

**Do**

- Use the provided logo files as-is; pick the variant made for the background.
- Use the white logo over the dark ink sections and the ink logo over the light paper sections.
- Scale proportionally, keeping the monogram and wordmark relationship intact.
- Give the logo the scrim when it sits over photography.

**Don't**

- Do not place the white logo on the light paper background, or the ink logo on the dark sections; there is no mid-tone variant.
- Do not recolor the blue accents or the swoosh; only the monogram and wordmark swap between white and ink.
- Do not place the logo over a busy portion of a photograph — always over the scrim.
- Do not add a drop shadow, outline, or rounded container behind the logo.
- Do not stretch or squash; scale proportionally only.
- Do not place the logo directly on an unscrimmed photograph.
- Do not reconstruct the logo from type; always use the supplied PNG files.
- Do not add taglines, borders or effects to the lockup.

## Iconography

- **Library:** no icon library — inline SVG and CSS-drawn glyphs only
- **Style:** outline
- **Sizes:** 18px, 19px, 26px
- **Stroke width:** 1.6px

**Do**

- Use no icon library — inline SVG and CSS-drawn glyphs only icons in the outline style at one of the listed sizes.
- Color icons with currentColor so they inherit the text role.
- Give icon-only buttons an accessible label.
- Draw interaction glyphs (the plus/minus accordion control, the button arrow) with CSS or inline SVG at a 1.6px stroke so they match optically.
- Keep glyphs monochrome and inherit color from the text.

**Don't**

- Mix icon libraries or styles.
- Scale icons with CSS transforms; use the right size from the scale.
- Do not mix icon libraries or stroke weights on one page.
- Do not use emoji as iconography.
- Do not use filled icons next to outline ones.

## Imagery

Documentary facility photography: wide warehouse aisles in one-point perspective, real racking and palletized cartons, staff in hi-vis and hard hats. Cool industrial blues and oranges against corrugated kraft. Always cover-crop with a dark left-to-right scrim behind text; never place type directly on an unscrimmed photo. Prefer real photos of the Shakopee facility over stock imagery.

**Do**

- Use one-point-perspective warehouse photography and real staff at work.
- Apply a dark left-to-right scrim (96% to 34% opacity) before placing text on a photo.
- Crop to 4:3 for editorial panels and 16:11 for accordion figures.
- Serve WebP at 82% quality; the hero is supplied at 1920px and 1280px.

**Don't**

- Do not use staged stock photography of deliveries or smiling models where a facility photo would do.
- Do not place text on an unscrimmed or busy area of an image.
- Do not apply decorative color grades, duotones or blurs to facility photography.

## Components

### Button

- **Primary:** background `var(--color-primary)`, text `var(--color-on-primary)`, radius `var(--radius-md)`, padding `var(--space-2)` `var(--space-4)`, `var(--font-body)` at `--text-sm` weight 600.
- **Hover:** background `--color-primary-700` (light) / `--color-primary-300` (dark). **Active:** one step further. **Disabled:** 50% opacity, no pointer events.
- **Secondary:** transparent background, 1px `var(--color-border)` border, text `var(--color-text)`.
- **Destructive:** background `var(--color-danger)`, text white.
- Transition background-color over `var(--duration-fast)` `var(--ease-standard)`.

**Notes:** Rectangular with a 3px radius and a minimum 46px height (54px for large). Primary is blue fill with near-black text; secondary on dark is a transparent fill with a 32% white border. Never pill-shaped. Hover lifts 1px and shifts the arrow right.

### Text input

- Background `var(--color-bg)`, 1px `var(--color-border)` border, radius `var(--radius-md)`, padding `var(--space-2)` `var(--space-3)`, `--text-base`.
- Label above the field in `--text-sm`, weight 500. Help text below in `var(--color-text-muted)`.
- **Focus:** border `var(--color-link)` plus the focus ring. **Error:** border and message in `var(--color-danger)`.

**Notes:** On dark surfaces only: 8.5% white fill, 30% white border, 15px text, minimum 48px height, 3px radius. Labels are 10.5px uppercase mono at 12% letter-spacing. Focus swaps the border to brand blue and must remain visible without relying on the placeholder.

### Card

- Background `var(--color-surface)`, 1px `var(--color-border)` border, radius `var(--radius-lg)`, padding `var(--space-6)`, shadow `var(--shadow-sm)`.
- Interactive cards raise to `var(--shadow-md)` on hover.

**Notes:** Only two card treatments exist: the bordered stat/outcome cell (1px hairline, no radius on the grid cells, 3px on standalone cards) and the dark CTA panel with a radial blue glow in the top-right corner. No floating shadows on content cards.

### Alert

- Background `var(--color-surface)`, 1px border and leading icon in the status role (`--color-success`, `--color-warning`, `--color-danger`, `--color-info`), text `var(--color-text)`, radius `var(--radius-md)`, padding `var(--space-3)` `var(--space-4)`.
- Always include a text label for the status, not just the color.

**Notes:** Not currently used on the site. If ever added: a 2px left rule in the semantic color plus a low-alpha tint; never a filled block of saturated color.

### Navigation bar

- Background `var(--color-bg)` with a 1px `var(--color-border)` bottom border.
- Links in `var(--color-text-muted)`, `var(--color-text)` on hover, `var(--color-link)` for the current page (also mark it with `aria-current="page"`).

**Notes:** Sticky header, 74px tall, transparent over the hero and switching to a 94%-opacity ink bar with a 14px backdrop blur once scrolled past 24px. Desktop links are 14px/500 in 82% white with a 1.5px blue underline that scales in from the left on hover. Below 900px the links are replaced by a full-screen ink sheet with numbered items.

**Do**

- Keep one accordion panel open at a time; the open state swaps the plus for a minus and reveals the panel.
- Give every interactive element a visible focus ring and a hover state that does not rely on color alone.
- Use real <button> and <a> elements with aria-expanded, aria-controls and aria-hidden kept in sync.

**Don't**

- Do not animate content in on scroll without honouring prefers-reduced-motion.
- Do not use pills, huge rounded rectangles, or glassmorphism on any surface.
- Do not rely on placeholder text as a label.

## Accessibility

- Meet **WCAG 2.2 AA**.
- **Focus:** 2px solid brand blue outline with a 3px offset and a 2px corner radius on every focusable element. The skip link becomes visible at top-left on focus.. Show it on `:focus-visible`; never remove outlines without a replacement.
- Interactive targets are at least 24×24px.
- Respect `prefers-reduced-motion`: wrap non-essential animation in `@media (prefers-reduced-motion: no-preference)`.
- Use semantic HTML first; add ARIA only when no native element fits.

## Code-review checklist

Flag any of these in a change:

- A hardcoded color, size, font, radius, shadow, duration or easing that a token covers.
- A raw palette step used for text or backgrounds where a role token exists.
- A foreground/background pair that fails the contrast table.
- `primary` used as a large fill instead of an accent.
- A font family, weight or size outside this guide.
- Spacing that isn't on the spacing scale.
- Icons from another library or style, or icons resized with CSS transforms.
- A missing or removed focus indicator.
- Animation that ignores prefers-reduced-motion.
- UI copy that breaks the voice and tone rules.
