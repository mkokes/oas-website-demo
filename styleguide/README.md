# Owen Allen Solutions — design system

Generated with [mkokes/styleguide-generator](https://github.com/mkokes/styleguide-generator) from the
values actually used in `index.html` — not from a preset. Every colour, font, breakpoint and
easing below was read back out of the built page and verified to match.

## Files

- `STYLEGUIDE.md` — the guide: voice, semantic colour roles, palette, contrast results, type
  scale, spacing, radius, motion, logo and imagery rules, component recipes, per-section
  do/don't lists, and a code-review checklist.
- `tokens.css` — CSS custom properties with light/dark role overrides.
- `tailwind.css` — Tailwind v4 `@theme` entry.
- `tokens.json` — W3C Design Tokens (DTCG).
- `oas.styleguide.json` — the guide project file; import it at the styleguide generator to
  edit and re-export in the browser.
- `oas-styleguide.zip` — all of the above bundled.
- `generate.ts` — the recipe that produced these files, so they can be regenerated in code.

## Regenerating

`generate.ts` imports the generator's own modules, so it has to run inside that repo:

```bash
# from the styleguide-generator repo
cp <this-dir>/generate.ts ./gen-oas.test.ts
./node_modules/.bin/vitest run gen-oas.test.ts
rm ./gen-oas.test.ts
```

The `OUT` constant near the top points at this directory.

## Notes

- The palette anchor is the brand blue `#26ABE2` sampled from the OAS wordmark; `#0E6E9C` is
  the AA-safe darkened variant used for text on paper, and `#6CC7EE` is hover only.
- The hazard amber `#E8A93C` is lifted from the racking in the company's own facility photos.
- All 22 contrast pairs pass WCAG AA; the "do not use `#26ABE2` as text on paper" rule exists
  because that specific pairing measures 3.7:1 and fails.
