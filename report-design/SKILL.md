---
name: report-design
description: A house design language for any web interface, with its fonts bundled. Cream background, mostly neutral surfaces, one accent plus success, danger and warning colors, Die Grotesk C and Lisa Terminal type, a 12-column grid with shared edges, soft large radii, compact density, loading skeletons, 3D hover on small cards, and motion that only shows change. Use it when building or restyling sites, app screens, documents, internal tools, dashboards or reports in this style, or when the user mentions their design language, design system, house style, or the Die Grotesk or Lisa Terminal fonts.
license: Proprietary. The bundled Die Grotesk C fonts are licensed from Klim Type Foundry, see the fonts section of SKILL.md.
metadata:
  version: "1.0"
---

# Report design

A complete design language: tokens, type, color, layout, components, charts, motion and writing rules, with the three font files it needs. Use it for any project that should look and feel like the rest of the user's work.

## What's in the skill

- `Design.md`: the full system. Read it before writing any markup. It contains copy-ready CSS for the font faces, tokens, base styles and core components.
- `fonts/Die Grotesk C Regular.ttf`: running text (weight 400).
- `fonts/Die Grotesk C Medium.ttf`: headings, bold text and headline numbers (weight 500).
- `fonts/Lisa Terminal.ttf`: everything monospaced.

## Workflow

1. Read `Design.md` in full. Its values are exact, so copy them instead of approximating.
2. Copy `fonts/` into the project unchanged, next to the page or into the folder the build serves static files from. Keep the file names, because the CSS points at them.
3. Paste the font faces, the `:root` tokens and the base styles from `Design.md` into the project's global stylesheet. Adjust only the URL prefix of the fonts if they live somewhere else, such as `/fonts/`.
4. Lay out each page on the 12-column grid with one split that repeats down the page, and build it from the components in `Design.md`: navigation, page header, section heads, cards, stat and callout cards, buttons and chips, fields, tables, disclosures, charts.
5. Add color only where it means something: the accent for what matters most, graphite for the baseline, status tones for success, danger and warning, decided by thresholds in code.
6. Add motion last: the loading skeleton, reveal on scroll with count-ups, 3D tilt on small cards only, and animations that show a change, such as tweens, reorders and flashes. Respect reduced motion, and make sure the page reads with JavaScript off.
7. Write the copy with the writing rules: sentence case, plain words, numbers instead of adjectives, no em dashes, identifiers in mono.
8. Run the checklist at the end of `Design.md`. Serve the page over HTTP, check that all three fonts report as loaded, and look at screenshots at 1440, 1024 and 390px wide.

For a framework or Tailwind project, follow "Using it in other stacks" in `Design.md`: tokens stay CSS variables, and the framework theme points at them.

## Rules

- Use only the bundled fonts. Headings and bold text use Die Grotesk C Medium, other text uses Die Grotesk C Regular, and anything monospaced uses Lisa Terminal.
- Keep the `unicode-range` on the Lisa Terminal face. Its underscore glyph is blank.
- Die Grotesk C has no `≥ ≤ ± ✓ ✕`. Use words, inline SVG, or the system fallback.
- No decorative color. Separate content with surfaces and the shadow ring, not borders.
- Spacing comes from the 4 to 64px scale. Radii are 18, 12 and 8px, plus pills.
- Use tabular figures for every number that sits in a column or changes.
- No dark theme. The system is light only.
- Never ship keys, tokens or private hostnames in a page.

## Fonts and licensing

Die Grotesk C Regular and Medium are copyright Klim Type Foundry and are used under the Klim Font Licence Agreement (klim.co.nz/licences). Lisa Terminal was made with Bits'n'Picas and carries no licence record. Share or publish this skill only where those licences allow it, and check that each project's domains are covered before deploying the fonts.
