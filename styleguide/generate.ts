import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { defaultGuide } from "./src/model/defaults";
import { buildZip } from "./src/generators/bundle";
import { generateMarkdown } from "./src/generators/markdown";
import { generateCss } from "./src/generators/css";
import { generateTailwindV4 } from "./src/generators/tailwind";
import { generateDtcg } from "./src/generators/dtcg";
import type { Guide } from "./src/model/types";
import { test } from "vitest";

const OUT = "C:/Users/Marty/Documents/My Projects/oas-website/styleguide";

function oasGuide(): Guide {
  const g = defaultGuide();
  const now = Date.now();
  g.id = "oas-website";
  g.createdAt = now;
  g.updatedAt = now;

  g.basics = {
    name: "Owen Allen Solutions",
    description:
      "OAS is a single-source third-party logistics (3PL) provider in Shakopee, Minnesota: ecommerce and retail fulfillment, retail compliance, returns and reverse logistics, kitting and value-added services, print, and discounted freight.",
    audience:
      "Operations, supply-chain and ecommerce leads at retail brands doing roughly 500 to 10,000+ orders a month, who ship to major North American retailers and are frustrated by fragmented vendors and written-off returns.",
    personality: [
      "Direct",
      "Operationally credible",
      "Plain-spoken",
      "Human, not corporate",
      "Understated confidence",
    ],
    voice:
      "Talk like a warehouse lead who has shipped for the biggest retailers in America: short declarative sentences, concrete operational nouns (routing guide, ASN, RMA, pick and pack, DC), no marketing superlatives. Say what we do and what we do not, and admit limits rather than overselling.",
    writingDo: [
      "Lead with the operational specific, not the benefit: 'Returns processed and reported in two business days' beats 'fast returns'.",
      "Name the real artifacts: routing guides, EDI 856/940/945/810, RMA numbers, chargebacks, ASNs, pack-out rules.",
      "Write in second person and address the reader as the operator: 'your inventory', 'the retailer's routing guide'.",
      "Use an em dash or a full stop instead of a comma splice; keep one idea per sentence.",
      "Use US spelling: fulfillment, center, color, optimized, labeling.",
      "Keep headlines to three short fragments where possible (Every order. Every retailer. Every return.).",
    ],
    writingDont: [
      "Do not use hype adjectives: revolutionary, cutting-edge, world-class, seamless, robust, leverage, unlock.",
      "Do not claim to be a 'partner' without showing the behavior that proves it.",
      "Do not write 'Lorem ipsum', placeholder testimonials, or invented statistics.",
      "Do not use exclamation marks or emoji.",
      "Do not promise capabilities OAS does not actually offer; say 'we'll point you to a partner we trust' instead.",
      "Do not use UK spellings (fulfilment, centre, optimised, labelling) — this is a Minnesota company.",
    ],
  };

  g.colors = {
    base: {
      // brand blue sampled from the OAS wordmark
      primary: "#26ABE2",
      // dark teal-slate from the photographic shadow tones
      secondary: "#16262F",
      // hazard amber / racking orange from their own facility photos
      accent: "#E8A93C",
      // the ink/paper pair reads as a warm neutral, not a cool gray
      neutral: "#55656F",
      success: "#15803D",
      warning: "#B45309",
      danger: "#B42318",
      info: "#0E6E9C",
    },
    overrides: {
      primary: {
        // anchor the exact brand blue and the AA-safe darkened variant
        500: "#26ABE2",
        600: "#0E6E9C",
      },
      neutral: {
        50: "#F6F4EF",
        100: "#EDE9DF",
        900: "#0A1117",
      },
    },
    roles: {
      light: {
        bg: "neutral-50",
        surface: "neutral-100",
        text: "neutral-900",
        textMuted: "neutral-700",
        border: "neutral-200",
        primary: "primary-600",
        onPrimary: "white",
        link: "primary-600",
        success: "success-700",
        warning: "warning-700",
        danger: "danger-600",
        info: "info-700",
      },
      dark: {
        // the site's dark sections are near-black, not gray
        bg: "neutral-900",
        surface: "neutral-800",
        text: "neutral-50",
        textMuted: "neutral-300",
        border: "neutral-800",
        primary: "primary-400",
        onPrimary: "neutral-900",
        link: "primary-300",
        success: "success-400",
        warning: "warning-400",
        danger: "danger-400",
        info: "info-400",
      },
    },
  };

  g.typography = {
    heading: {
      name: "Archivo",
      source: "google",
      weights: [600, 700, 800],
      fallback: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
    },
    body: {
      name: "Archivo",
      source: "google",
      weights: [400, 500, 600],
      fallback: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
    },
    mono: {
      // mono carries every spec label, step number and eyebrow on the site
      name: "JetBrains Mono",
      source: "google",
      weights: [400, 500, 700],
      fallback: "ui-monospace, 'SF Mono', Menlo, Consolas, monospace",
    },
    baseSize: 17,
    ratio: 1.25,
    overrides: {
      "3xl": { size: 54, lineHeight: 1.02, weight: 800, letterSpacing: -0.035 },
      "4xl": { size: 84, lineHeight: 1.04, weight: 800, letterSpacing: -0.04 },
      xs: { size: 11, lineHeight: 1.45, weight: 500, letterSpacing: 0.18 },
    },
  };

  g.layout = {
    spacingBase: 4,
    spacingScale: [0, 1, 2, 3, 4, 5, 6, 8, 10, 11, 13, 16],
    radius: { none: 0, sm: 2, md: 3, lg: 3, xl: 4, full: 9999 },
    shadow: {
      sm: { y: 1, blur: 0, spread: 0, opacity: 0.09 },
      md: { y: 8, blur: 22, spread: -10, opacity: 0.7 },
      lg: { y: 12, blur: 32, spread: -12, opacity: 0.18 },
    },
    duration: { fast: 180, normal: 300, slow: 700 },
    easing: {
      // the site's single custom easing, used for everything
      standard: [0.22, 0.61, 0.36, 1],
      enter: [0.22, 0.61, 0.36, 1],
      exit: [0.3, 0, 1, 1],
    },
    breakpoints: { sm: 560, md: 820, lg: 900, xl: 1040 },
  };

  g.logo = {
    variants: [
      { name: "White on dark", path: "assets/oas-logo-white.png", background: "dark" },
      { name: "Ink on light", path: "assets/oas-logo-ink.png", background: "light" },
    ],
    minSize: "36px tall in the site header; 31px when the header is in its condensed sticky state; 40px in the footer.",
    clearSpace:
      "Keep at least the height of the lowercase 'o' clear on all sides. Never crop the diagonal swoosh that crosses the monogram.",
    misuse: [
      "Do not place the white logo on the light paper background, or the ink logo on the dark sections; there is no mid-tone variant.",
      "Do not recolor the blue accents or the swoosh; only the monogram and wordmark swap between white and ink.",
      "Do not place the logo over a busy portion of a photograph — always over the scrim.",
      "Do not add a drop shadow, outline, or rounded container behind the logo.",
      "Do not stretch or squash; scale proportionally only.",
    ],
  };

  g.icons = {
    library: "no icon library — inline SVG and CSS-drawn glyphs only",
    style: "outline",
    sizes: [18, 19, 26],
    stroke: 1.6,
  };

  g.imagery = {
    style:
      "Documentary facility photography: wide warehouse aisles in one-point perspective, real racking and palletized cartons, staff in hi-vis and hard hats. Cool industrial blues and oranges against corrugated kraft. Always cover-crop with a dark left-to-right scrim behind text; never place type directly on an unscrimmed photo. Prefer real photos of the Shakopee facility over stock imagery.",
  };

  g.components = {
    notes: {
      button:
        "Rectangular with a 3px radius and a minimum 46px height (54px for large). Primary is blue fill with near-black text; secondary on dark is a transparent fill with a 32% white border. Never pill-shaped. Hover lifts 1px and shifts the arrow right.",
      input:
        "On dark surfaces only: 8.5% white fill, 30% white border, 15px text, minimum 48px height, 3px radius. Labels are 10.5px uppercase mono at 12% letter-spacing. Focus swaps the border to brand blue and must remain visible without relying on the placeholder.",
      card:
        "Only two card treatments exist: the bordered stat/outcome cell (1px hairline, no radius on the grid cells, 3px on standalone cards) and the dark CTA panel with a radial blue glow in the top-right corner. No floating shadows on content cards.",
      alert:
        "Not currently used on the site. If ever added: a 2px left rule in the semantic color plus a low-alpha tint; never a filled block of saturated color.",
      nav:
        "Sticky header, 74px tall, transparent over the hero and switching to a 94%-opacity ink bar with a 14px backdrop blur once scrolled past 24px. Desktop links are 14px/500 in 82% white with a 1.5px blue underline that scales in from the left on hover. Below 900px the links are replaced by a full-screen ink sheet with numbered items.",
    },
  };

  g.accessibility = {
    target: "AA",
    focusStyle:
      "2px solid brand blue outline with a 3px offset and a 2px corner radius on every focusable element. The skip link becomes visible at top-left on focus.",
    reducedMotion: true,
  };

  g.rules = {
    color: {
      do: [
        "Use the three-value brand blue deliberately: #26ABE2 as the accent on dark, #0E6E9C for text on the light paper (5.1:1), and #6CC7EE only for hover states.",
        "Pair ink (#0A1117) sections with paper (#F6F4EF) sections, alternating to divide the page into chapters.",
        "Use the hazard amber (#E8A93C) sparingly as a signal color; it comes from the racking in the company's own photography.",
        "Keep muted body text at #55656F or darker on paper, and at 72% white or lighter on ink.",
      ],
      dont: [
        "Do not put brand blue #26ABE2 as text on the paper background — it measures 3.7:1 and fails AA.",
        "Do not introduce a second accent hue; the palette is one blue plus one amber.",
        "Do not use pure black or pure white as a surface; the neutrals are warm, not neutral-gray.",
        "Do not use gradients as backgrounds. The only gradient permitted is a photographic scrim or the CTA card glow.",
      ],
    },
    typography: {
      do: [
        "Set every eyebrow, spec label, step number and stat caption in JetBrains Mono, uppercase, with 0.08–0.18em tracking.",
        "Use Archivo 800 with -0.03em to -0.04em tracking for headlines, and tighten line-height to 1.02–1.04.",
        "Scale headlines with clamp() so they never need a breakpoint; the hero runs clamp(36px, 7.1vw, 84px).",
        "Keep body copy at a 56–62ch measure.",
      ],
      dont: [
        "Do not use the mono face for paragraphs; it is a label face only.",
        "Do not exceed four weights of Archivo on a page.",
        "Do not letter-space body text, and never letter-space in lowercase.",
        "Do not center long headlines; the layout is left-anchored throughout.",
      ],
    },
    layout: {
      do: [
        "Constrain content to a 1280px max width with a fluid gutter of clamp(20px, 5vw, 64px).",
        "Anchor copy to the left edge of that container and let imagery run to the bleed.",
        "Use 1px hairline rules and a 1px grid gap to divide content instead of shadows or cards.",
        "Give sections vertical rhythm with clamp(64px, 9vw, 124px) padding.",
      ],
      dont: [
        "Do not center-stack a hero; every section is left-anchored with an asymmetric column split.",
        "Do not use a three-equal-card feature grid as the primary composition.",
        "Do not nest cards inside cards.",
        "Do not let any element exceed the container and cause horizontal scroll; measure scrollWidth against clientWidth at every breakpoint.",
      ],
    },
    logo: {
      do: [
        "Use the white logo over the dark ink sections and the ink logo over the light paper sections.",
        "Scale proportionally, keeping the monogram and wordmark relationship intact.",
        "Give the logo the scrim when it sits over photography.",
      ],
      dont: [
        "Do not place the logo directly on an unscrimmed photograph.",
        "Do not reconstruct the logo from type; always use the supplied PNG files.",
        "Do not add taglines, borders or effects to the lockup.",
      ],
    },
    icons: {
      do: [
        "Draw interaction glyphs (the plus/minus accordion control, the button arrow) with CSS or inline SVG at a 1.6px stroke so they match optically.",
        "Keep glyphs monochrome and inherit color from the text.",
      ],
      dont: [
        "Do not mix icon libraries or stroke weights on one page.",
        "Do not use emoji as iconography.",
        "Do not use filled icons next to outline ones.",
      ],
    },
    imagery: {
      do: [
        "Use one-point-perspective warehouse photography and real staff at work.",
        "Apply a dark left-to-right scrim (96% to 34% opacity) before placing text on a photo.",
        "Crop to 4:3 for editorial panels and 16:11 for accordion figures.",
        "Serve WebP at 82% quality; the hero is supplied at 1920px and 1280px.",
      ],
      dont: [
        "Do not use staged stock photography of deliveries or smiling models where a facility photo would do.",
        "Do not place text on an unscrimmed or busy area of an image.",
        "Do not apply decorative color grades, duotones or blurs to facility photography.",
      ],
    },
    components: {
      do: [
        "Keep one accordion panel open at a time; the open state swaps the plus for a minus and reveals the panel.",
        "Give every interactive element a visible focus ring and a hover state that does not rely on color alone.",
        "Use real <button> and <a> elements with aria-expanded, aria-controls and aria-hidden kept in sync.",
      ],
      dont: [
        "Do not animate content in on scroll without honouring prefers-reduced-motion.",
        "Do not use pills, huge rounded rectangles, or glassmorphism on any surface.",
        "Do not rely on placeholder text as a label.",
      ],
    },
  };

  g.outputs = { markdown: true, css: true, tailwind: "v4", dtcg: true };
  return g;
}

test("write OAS styleguide outputs", () => {
  const g = oasGuide();
  mkdirSync(OUT, { recursive: true });
  writeFileSync(join(OUT, "STYLEGUIDE.md"), generateMarkdown(g), "utf8");
  writeFileSync(join(OUT, "tokens.css"), generateCss(g), "utf8");
  writeFileSync(join(OUT, "tailwind.css"), generateTailwindV4(g), "utf8");
  writeFileSync(join(OUT, "tokens.json"), generateDtcg(g), "utf8");
  writeFileSync(join(OUT, "oas.styleguide.json"), JSON.stringify(g, null, 2), "utf8");
  writeFileSync(join(OUT, "oas-styleguide.zip"), buildZip(g));
  expect(true).toBe(true);
});
