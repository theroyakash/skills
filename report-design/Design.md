# Design system

A quiet, cream-based design language for web interfaces. It covers product screens, documents, sites, internal tools, dashboards and reports. The page is cream, surfaces are mostly neutral, color appears only where it means something, type is compact and sharp, and motion shows what changed.

It started as a model evaluation report and is written here for any project. The last section maps that report's token names to the ones below.

## Principles

- **Intentional density.** Body text runs 13 to 14px, grid gaps are 12px, and blocks in a row end on the same line. Space comes from one small scale, never from one-off margins.
- **Neutrals carry the interface.** Most of the screen is cream, off-white and warm gray. Color marks meaning: one accent for the thing that matters most, and green, red and amber for success, danger and warning.
- **Surfaces before borders.** Three surface levels and a faint shadow ring separate content. Use a hairline only where a change of surface can't do the job, such as between table rows.
- **Strong shared edges.** Everything sits on a 12-column grid. Rows split 4 and 8, 6 and 6, or into equal units of 2, 3 or 4 columns, so edges line up down the page.
- **Soft, large radii.** 18px for cards, 12px for panels inside them, 8px for controls, full pills for chips, tabs and buttons.
- **Sharp type.** Two families, three faces. Headings track tight, body text tracks slightly open, and numbers use tabular figures.
- **Motion shows change.** Numbers count to new values, bars grow into view, lists slide to their new order. Nothing moves on its own except a loading shimmer.
- **Works without the extras.** Pages read with JavaScript off, with reduced motion on, and before the fonts arrive.

## Fonts

| Face | File | Weight | Role |
| - | - | - | - |
| Die Grotesk C Regular | `fonts/Die Grotesk C Regular.ttf` | 400 | Running text, labels, controls, table text |
| Die Grotesk C Medium | `fonts/Die Grotesk C Medium.ttf` | 500 | Headings, bold text, headline numbers |
| Lisa Terminal | `fonts/Lisa Terminal.ttf` | 400 | Anything monospaced: code, identifiers, tags and metadata, numbers in columns and charts |

Die Grotesk C is a Klim Type Foundry typeface, copyright 2025 and 2026, used under the Klim Font Licence Agreement (klim.co.nz/licences). Lisa Terminal's internal name is "LisaTerminal Paper 2X3Y". The file was made with Bits'n'Picas by Kreative Software and carries no copyright or licence record. Confirm your licence covers every project and domain that serves these files.

### Loading the fonts

Keep the three files in a `fonts/` folder and point at it with relative, percent-encoded URLs. If your build serves static files from somewhere else, such as `/fonts/` in a framework's public folder, change the prefix and nothing else.

```css
@font-face { font-family: "Die Grotesk C"; src: url("fonts/Die%20Grotesk%20C%20Regular.ttf") format("truetype"); font-weight: 400; font-style: normal; font-display: swap; }
@font-face { font-family: "Die Grotesk C"; src: url("fonts/Die%20Grotesk%20C%20Medium.ttf") format("truetype"); font-weight: 500; font-style: normal; font-display: swap; }
/* Lisa Terminal draws an empty underscore, so U+005F falls through to the next monospace font. */
@font-face { font-family: "Lisa Terminal"; src: url("fonts/Lisa%20Terminal.ttf") format("truetype"); font-weight: 400; font-style: normal; font-display: swap; unicode-range: U+0000-005E, U+0060-FFFF; }
```

```html
<link rel="preload" href="fonts/Die%20Grotesk%20C%20Regular.ttf" as="font" type="font/ttf" crossorigin>
<link rel="preload" href="fonts/Die%20Grotesk%20C%20Medium.ttf" as="font" type="font/ttf" crossorigin>
<link rel="preload" href="fonts/Lisa%20Terminal.ttf" as="font" type="font/ttf" crossorigin>
```

- Both grotesk files share one family name, so `font-weight: 500` and `<b>` pick Medium. Set `font-synthesis: none` so the browser never fakes a bold or an italic.
- There is no italic face. Emphasize with Medium, not italics.
- Lisa Terminal's underscore glyph is blank. The gap in `unicode-range` sends `_` to the next font in the stack, so `snake_case` names keep their underscores.
- `font-display: swap` keeps text visible while fonts load. The loading state in the motion section hides the swap.

```css
:root {
  --sans: "Die Grotesk C", "Helvetica Neue", Arial, sans-serif;
  --mono: "Lisa Terminal", "Cascadia Mono", Consolas, "SF Mono", Menlo, monospace;
}
```

### Glyph gaps

| Face | Missing or blank | What to do |
| - | - | - |
| Die Grotesk C | `≥ ≤ ± κ ✓ ✕ ● ▲` | Write it in words, draw an inline SVG, or let the fallback face draw it. `&ge;` in sans text falls back to Arial or Helvetica at the right size. Don't wrap it in Lisa Terminal, where it renders too small. |
| Lisa Terminal | `_` is blank. `– — ’ “ ” ✓ ✕ ↗` are missing. | `unicode-range` handles the underscore. Use straight quotes and SVG icons for check and cross. |

Both faces have `·`, `×`, `…` and `← → ↑ ↓`.

### Metrics

- Die Grotesk C has a cap height of .73em, an x-height of .52em, and tight built-in spacing. Regular and Medium ship different vertical metrics (ascent and descent of 1208/460 against 930/202 units), so every text style sets an explicit `line-height`.
- Lisa Terminal has a cap height of .667em, an x-height of .5em, and ascent plus descent of exactly 1em. Mono set inline with sans text uses `1.06em` so the capitals sit level.
- Die Grotesk C supports `tnum`. Any number that sits in a column or changes value uses `font-variant-numeric: tabular-nums`.

## Type scale

| Role | Face | Size / line-height | Tracking | Color | Typical use |
| - | - | - | - | - | - |
| Display | Medium | `clamp(36px, 5.2vw, 60px)` / .98, max 22ch | -.028em | ink | Page title |
| Heading 1 | Medium | 27 / 1.06 | -.028em | ink | Opening statement, major section |
| Heading 2 | Medium | 22 / 1.1 | -.02em | ink | Section title |
| Heading 3 | Medium | 14 / 1.25 | -.01em | ink | Callout and list item titles |
| Heading 4 | Medium | 13.5 / 1.25 | body | ink | Card titles |
| Numeral large | Medium | 30 to 32 / 1, tabular | -.035em | ink | Stat values |
| Numeral small | Medium | 17, tabular | -.02em | ink | Secondary stats |
| Lead | Regular | 16 / 1.45, max 64ch | body | ink-2 | Intro under the page title |
| Lead small | Regular | 15.5 / 1.5, max 70ch | body | ink-2 | Summary paragraphs |
| Body | Regular | 14 / 1.45 | +.012em | ink | Default text |
| Body small | Regular | 13 to 13.5 / 1.35 to 1.45 | body | ink or ink-2 | Tables, lists, card text, section descriptions |
| Caption | Regular | 12 / 1.35 to 1.4 | body | ink-2 | Card footers, helper text |
| Tag | Lisa Terminal | 11 / 1.2, uppercase | +.06em | ink-3 | Overlines, labels, column headers (+.05em) |
| Raw tag | Lisa Terminal | 11 / 1.2, as written | +.01em | ink-3 | File names, ids, paths, versions |
| Mono data | Lisa Terminal | 12 to 12.5 / 1.4 | 0 | ink | Numbers in tables and lists |
| Mono micro | Lisa Terminal | 10.5 to 11 / 1 | 0 | ink-3 | Axis ticks, counts inside chips |
| Code | Lisa Terminal | 12 / 1.5 | 0 | `#e9e5dc` on ink | Code panels |

Rules:

- Large text tracks negative, body text tracks slightly positive, mono tracks at 0.
- Headings use sentence case. Number section kickers when a page has three or more sections, for example `01 · Overview`.
- Never uppercase a case-sensitive name. File names, ids and paths use the raw tag.
- Keep running text between 60 and 70 characters per line.

## Color

### Tokens

Copy this block as it is. Every other rule in this file refers to these names.

```css
:root {
  color-scheme: light;
  interpolate-size: allow-keywords;
  /* Neutrals */
  --bg: #f6f3ec; --surface-1: #fffdf9; --surface-2: #efebe2; --surface-3: #e5e0d5;
  --ink: #1b1a17; --ink-2: #57534b; --ink-3: #8a857a; --ink-4: #bdb7ab;
  --hair: rgba(27, 26, 23, .08);
  /* Categorical pair */
  --graphite: #3a3833; --graphite-soft: #dcd7cc;
  --accent: #4b5dbf; --accent-soft: #dfe3f4;
  /* Status */
  --success: #2e7a4e; --success-soft: #dcebdf;
  --danger: #b4432e; --danger-soft: #f5ded6;
  --warning: #9a6912; --warning-soft: #f3e6ca;
  /* Space, radius, type, motion, depth, layout */
  --s1: 4px; --s2: 8px; --s3: 12px; --s4: 16px; --s5: 24px; --s6: 32px; --s7: 48px; --s8: 64px;
  --r-lg: 18px; --r-md: 12px; --r-sm: 8px; --r-pill: 999px;
  --sans: "Die Grotesk C", "Helvetica Neue", Arial, sans-serif;
  --mono: "Lisa Terminal", "Cascadia Mono", Consolas, "SF Mono", Menlo, monospace;
  --ease: cubic-bezier(.2, .8, .2, 1);
  --spring: cubic-bezier(.34, 1.3, .64, 1);
  --shadow-1: 0 0 0 1px rgba(27, 26, 23, .05), 0 1px 2px rgba(27, 26, 23, .04);
  --shadow-2: 0 0 0 1px rgba(27, 26, 23, .06), var(--sx, 0px) calc(var(--sy, 0px) + 14px) 30px -14px rgba(27, 26, 23, .3);
  --max: 1360px; --pad: 32px; --nav-h: 52px;
}
```

### Base styles

```css
*, *::before, *::after { box-sizing: border-box; }
html { background: var(--bg); color: var(--ink); -webkit-text-size-adjust: 100%; scroll-padding-top: calc(var(--nav-h) + var(--s4)); }
@media (prefers-reduced-motion: no-preference) { html { scroll-behavior: smooth; } }
body { margin: 0; font: 400 14px/1.45 var(--sans); letter-spacing: .012em; font-synthesis: none; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; text-rendering: optimizeLegibility; }
::selection { background: var(--accent-soft); }
h1, h2, h3, h4, p, dl, dd, figure { margin: 0; }
b, strong, em { font-weight: 500; font-style: normal; }
button, input, select, textarea { font: inherit; color: inherit; }
a { color: inherit; text-decoration-line: underline; text-decoration-thickness: 1px; text-decoration-color: var(--ink-4); text-underline-offset: 3px; transition: text-decoration-color .2s var(--ease); }
a:hover { text-decoration-color: currentColor; }
code, kbd, samp, pre, .mono { font-family: var(--mono); font-weight: 400; letter-spacing: 0; }
code { font-size: 1.06em; }
.num { font-variant-numeric: tabular-nums; }
.tag { font: 400 11px/1.2 var(--mono); letter-spacing: .06em; text-transform: uppercase; color: var(--ink-3); }
.tag.raw { letter-spacing: .01em; text-transform: none; }
.sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.graphite { --c: var(--graphite); --c-soft: var(--graphite-soft); } .accent { --c: var(--accent); --c-soft: var(--accent-soft); }
.t-success { --c: var(--success); --c-soft: var(--success-soft); } .t-danger { --c: var(--danger); --c-soft: var(--danger-soft); }
.t-warning { --c: var(--warning); --c-soft: var(--warning-soft); } .t-neutral { --c: var(--ink-4); --c-soft: var(--surface-2); }
input[type="checkbox"], input[type="radio"] { accent-color: var(--ink); }
```

### Roles

| Token | Value | Role |
| - | - | - |
| `--bg` | `#f6f3ec` | Page background, the cream base |
| `--surface-1` | `#fffdf9` | Cards, popovers, anything raised |
| `--surface-2` | `#efebe2` | Sunken areas: inputs, table headers, bar tracks, panels inside cards, idle chips and secondary buttons |
| `--surface-3` | `#e5e0d5` | Hover on sunken areas, skeleton sheen |
| `--ink` | `#1b1a17` | Primary text, primary buttons, pressed chips, tooltips, code panels |
| `--ink-2` | `#57534b` | Secondary text |
| `--ink-3` | `#8a857a` | Tags, captions, placeholders, axis labels |
| `--ink-4` | `#bdb7ab` | Link underlines, de-emphasized numbers, empty bars, ticks |
| `--hair` | `rgba(27, 26, 23, .08)` | The few hairlines |
| `--graphite`, `--graphite-soft` | `#3a3833`, `#dcd7cc` | The baseline series or category |
| `--accent`, `--accent-soft` | `#4b5dbf`, `#dfe3f4` | The series or item that matters most, focus halos, text selection, a row you just jumped to |
| `--success`, `--success-soft` | `#2e7a4e`, `#dcebdf` | Done, correct, passing, healthy |
| `--danger`, `--danger-soft` | `#b4432e`, `#f5ded6` | Failed, wrong, destructive, broken |
| `--warning`, `--warning-soft` | `#9a6912`, `#f3e6ca` | Needs a look: low confidence, unverified input, a non-default setting |

Code panels add three colors on `--ink`: text `#e9e5dc`, keys `#a9b4ec`, strings `#d9c9a3`.

### Rules

- Color means something or it isn't there. Don't color a heading, a card or an icon for decoration.
- A category keeps its color everywhere it appears: dots, labels, bars, identifiers in prose. The classes `.graphite` and `.accent` set `--c` and `--c-soft`, and components read them.
- Status tones work the same way. `.t-success`, `.t-danger`, `.t-warning` and `.t-neutral` set `--c` and `--c-soft`, so one component serves every tone.
- Tints come from `color-mix(in srgb, var(--c) N%, var(--surface-1))`. Icon tiles use 14% and small marks 15%. A heat cell mixes 8% plus 26% times its share into `--surface-2`, and an empty cell stays plain.
- Decide status tones in code from thresholds, never by hand.
- Two dark surfaces exist, code panels and tooltips. Everything else is light.
- Charts with one series use ink or graphite. Two series use graphite and accent. Status uses the three status tones. For more series, use ink, ink-3 and ink-4 for the rest and keep accent for the one that matters, or split the chart into small multiples.
- The palette is light only. No dark theme is defined.

### Contrast

WCAG contrast ratios for each text color:

| Text color | On `--bg` | On `--surface-1` | On `--surface-2` |
| - | - | - | - |
| ink | 15.70 | 17.13 | 14.63 |
| ink-2 | 6.91 | 7.53 | 6.43 |
| ink-3 | 3.31 | 3.62 | 3.09 |
| ink-4 | 1.80 | 1.96 | 1.68 |
| graphite | 10.57 | 11.53 | 9.84 |
| accent | 5.24 | 5.71 | 4.88 |
| success | 4.73 | 5.15 | 4.40 |
| danger | 5.01 | 5.46 | 4.67 |
| warning | 4.30 | 4.69 | 4.01 |

`--ink-3` and `--warning` fall below WCAG AA for small text, and `--ink-4` is decoration only. They suit labels whose meaning shows up elsewhere too. For text a user must read to act, such as form help, errors or product UI, switch to the AA pair: `--ink-3: #6e6a62` (4.86 on `--bg`) and `--warning: #8e6111` (4.90 on `--bg`).

## Space, radius and depth

| Token | Value | Typical use |
| - | - | - |
| `--s1` | 4px | Title to text in a small block |
| `--s2` | 8px | Label gaps, small panel padding |
| `--s3` | 12px | Grid gap, panel padding, toolbar padding |
| `--s4` | 16px | Card padding, section head to content |
| `--s5` | 24px | Opening statement to the first row |
| `--s6` | 32px | Page side padding, header to meta row |
| `--s7` | 48px | Section top padding, page top padding |
| `--s8` | 64px | Space between major page regions |

The scale is too coarse inside small controls, so pills and chips use 3 to 10px steps, for example tab padding of 5px 12px and a chip gap of 7px. Keep those steps inside components.

Radii: `--r-lg` 18px for cards, `--r-md` 12px for panels inside cards and for code, `--r-sm` 8px for inputs, list rows and small tiles, `--r-pill` for tabs, chips, buttons and badges, and 3px for bars.

Depth: `--shadow-1` is the resting edge of every card. `--shadow-2` is the hover state, and its offset follows the 3D tilt through `--sx` and `--sy`. Surfaces stack from page to card (`--surface-1`) to inner panel (`--surface-2`) to hover (`--surface-3`).

## Layout

- Container `.wrap`: max width 1360px, side padding 32px, or 16px under 720px.
- Grid `.grid`: 12 equal columns with 12px gaps, and stacked grids sit 12px apart. Span classes run from `.span-2` to `.span-12`.
- Shared edges. Use six `.span-2` blocks for a row of stats, three `.span-4` blocks for a row of callouts or features, `.span-4` with `.span-8` for a side panel and a main panel, and two `.span-6` blocks for a pair. Keep one split per page where you can, so edges line up from top to bottom. Section heads use the same 4 and 8 split.
- Rhythm. Page top 48px, section top 48px, section head to content 16px, card padding 16px, footer top 48px.
- Blocks in a row stretch to the same height, and a tall neighbor should never leave a hole. Make the shorter block a `.stack` (flex column), then let its main content grow, or pin a summary strip to the bottom with `margin-top: auto`. If neither works, add a second view of the same data.
- Navigation is sticky and 52px tall (`--nav-h`). Anything else that sticks, such as a table header, sits at `top: var(--nav-h)`, and `scroll-padding-top` clears the nav for anchor jumps.
- Page anatomy: navigation, page header (eyebrow, title, lead, meta row), sections, footer. Each section opens with a section head.

```css
.wrap { max-width: var(--max); margin: 0 auto; padding: 0 var(--pad); }
.grid { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: var(--s3); }
.grid + .grid { margin-top: var(--s3); }
.span-2 { grid-column: span 2; } .span-3 { grid-column: span 3; } .span-4 { grid-column: span 4; }
.span-6 { grid-column: span 6; } .span-8 { grid-column: span 8; } .span-12 { grid-column: 1 / -1; }
.stack { display: flex; flex-direction: column; }
.section { padding-top: var(--s7); }
.section-head { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: var(--s3); align-items: end; margin-bottom: var(--s4); }
.section-head > div { grid-column: span 4; }
.section-head > p { grid-column: span 8; max-width: 70ch; font-size: 13.5px; color: var(--ink-2); }
h2 { font-size: 22px; font-weight: 500; line-height: 1.1; letter-spacing: -.02em; }
```

## Components

### Navigation

A sticky 52px bar on `rgba(246, 243, 236, .84)` with `backdrop-filter: saturate(1.6) blur(16px)`. It gains a hairline shadow once the page scrolls.

- Brand on the left: a 16px mark, the product or page name at 13px Medium, and an optional raw tag such as a version or model id. The mark can be any small solid shape. The reference uses a circle split down the middle in graphite and accent with a 3px `--surface-2` ring.
- Tabs on the right: a pill track of 12.5px links in ink-2. A `--surface-1` pill with `--shadow-1` slides under the active link. On a long page it follows the section in view: the active section is the last one whose top sits within the nav height plus 96px, and the last tab wins at the bottom of the page.
- The same tab track works as a segmented control anywhere on the page.

```css
.nav { position: sticky; top: 0; z-index: 40; height: var(--nav-h); background: rgba(246, 243, 236, .84); backdrop-filter: saturate(1.6) blur(16px); -webkit-backdrop-filter: saturate(1.6) blur(16px); transition: box-shadow .3s var(--ease); }
.nav.is-scrolled { box-shadow: 0 1px 0 var(--hair); }
.nav .wrap { height: 100%; display: flex; align-items: center; justify-content: space-between; gap: var(--s4); }
.brand { display: flex; align-items: center; gap: 10px; font-size: 13px; font-weight: 500; text-decoration: none; white-space: nowrap; }
.tabs { position: relative; display: flex; gap: 2px; padding: 3px; border-radius: var(--r-pill); background: var(--surface-2); overflow-x: auto; scrollbar-width: none; }
.tabs a { position: relative; z-index: 1; padding: 5px 12px; border-radius: var(--r-pill); font-size: 12.5px; line-height: 1.25; color: var(--ink-2); text-decoration: none; white-space: nowrap; transition: color .25s var(--ease); }
.tabs a:hover, .tabs a[aria-current="true"] { color: var(--ink); }
.tabs-pill { position: absolute; z-index: 0; top: 3px; bottom: 3px; left: 0; width: 0; border-radius: var(--r-pill); background: var(--surface-1); box-shadow: var(--shadow-1); opacity: 0; transition: transform .45s var(--spring), width .45s var(--spring), opacity .2s; }
.tabs-pill.on { opacity: 1; }
```

### Page header

- Eyebrow: tags joined by 3px ink-4 dots, for example `Release notes · 6 Oct 2026 · v2.4`.
- Title in the display style. It names the subject. Put conclusions in the body, so the title stays true when the content changes.
- Lead paragraph at 16px in ink-2, at most 64 characters wide.
- Meta row: a `dl` of up to six facts (owner, source, date, version, counts, timings), each a tag over a 13px value, laid on the same columns as the grid below, with a hairline on top. Facts that are ids or paths use mono.

```css
.eyebrow { display: flex; flex-wrap: wrap; align-items: center; gap: var(--s2) 10px; margin-bottom: var(--s4); }
.eyebrow i { width: 3px; height: 3px; border-radius: 50%; background: var(--ink-4); }
h1 { max-width: 22ch; font-size: clamp(36px, 5.2vw, 60px); font-weight: 500; line-height: .98; letter-spacing: -.028em; }
.lead { max-width: 64ch; margin-top: var(--s4); font-size: 16px; line-height: 1.45; color: var(--ink-2); }
.meta { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: var(--s3); margin-top: var(--s6); padding-top: var(--s4); border-top: 1px solid var(--hair); }
.meta dd { margin-top: 6px; font-size: 13px; line-height: 1.3; }
@media (max-width: 1080px) { .meta { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
@media (max-width: 720px) { .meta { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
```

### Section head

A kicker tag and an H2 fill the left four columns, and a one or two sentence description fills the right eight, bottom-aligned. The first section of a page can open with a Heading 1 statement instead, top-aligned, with a 15.5px paragraph on the right.

### Card

`--surface-1`, `--r-lg`, `--shadow-1`, 16px padding. A card head puts a 13.5px Medium title and a tag on one baseline, 12px above the content. Add `.lift` for a hover shadow, or `.tilt` with `data-tilt` for the 3D lean described in the motion section. Never give a card a visible border.

```css
.card { position: relative; min-width: 0; padding: var(--s4); border-radius: var(--r-lg); background: var(--surface-1); box-shadow: var(--shadow-1); transition: box-shadow .4s var(--ease); }
.card-head { display: flex; align-items: baseline; justify-content: space-between; gap: var(--s3); margin-bottom: var(--s3); }
.card-head h3 { font-size: 13.5px; font-weight: 500; line-height: 1.25; }
.lift:hover { box-shadow: var(--shadow-2); }
```

### Stat card

For a single number that matters. Usually six in a row (`.span-2`), at least 158px tall, as a flex column:

1. Label row: a 7px status dot and a tag.
2. Value: Numeral large with tabular figures. Units go in a 14px ink-3 `<small>`. A percent sign is 18px and pulled 3px left.
3. A micro chart pinned to the bottom with `margin-top: auto`. See the charts section for the parts.
4. Foot: one 12px sentence in ink-2 that gives the value context, such as the baseline or the previous value.

The status dot comes from a threshold in code: success when the value is where it should be, warning when it needs a look, danger when it fails, neutral when there is no target.

### Callout card

For a finding, a tip or a notice. A 28px icon tile (9px radius, tone tint at 14%) holds an SVG check, cross, alert or info glyph. Next to it, a Heading 3 states the point and 13px ink-2 text gives the evidence. Three in a row (`.span-4`) is the usual set. The tone matches what the callout says.

### Buttons and chips

All buttons are pills. Pressing scales them to .96 with the spring curve.

| Kind | Height | Look | Use |
| - | - | - | - |
| Primary | 34px | ink background, `--surface-1` text, 13px Medium | The one main action in a view |
| Secondary | 34px | `--surface-2` background, ink text, `--surface-3` on hover | Other actions |
| Ghost | 34px | no background, ink-2 text, `--surface-2` on hover | Low-weight actions in toolbars and cards |
| Chip | 30px | `--surface-2`, 12.5px ink-2, optional tone dot and mono count, ink when pressed | Filters and toggles, with `aria-pressed` |
| Preset | about 22px | `--surface-1` with `--shadow-1`, mono 11px, ink when pressed | Quick values next to a slider or input |

```css
.btn { display: inline-flex; align-items: center; justify-content: center; gap: 7px; height: 34px; padding: 0 14px; border: 0; border-radius: var(--r-pill); background: var(--surface-2); color: var(--ink); font-size: 13px; font-weight: 500; line-height: 1; text-decoration: none; cursor: pointer; transition: background .2s var(--ease), color .2s var(--ease), transform .3s var(--spring); }
.btn:hover { background: var(--surface-3); }
.btn.primary { background: var(--ink); color: var(--surface-1); }
.btn.primary:hover { background: color-mix(in srgb, var(--ink) 86%, var(--surface-1)); }
.btn.ghost { background: transparent; color: var(--ink-2); }
.btn.ghost:hover { background: var(--surface-2); color: var(--ink); }
.btn:active, .chip:active { transform: scale(.96); }
.btn:disabled { opacity: .45; cursor: not-allowed; transform: none; }
.btn:focus-visible, .chip:focus-visible { outline: none; box-shadow: 0 0 0 2px var(--surface-1), 0 0 0 3.5px var(--ink); }
.chip { display: inline-flex; align-items: center; gap: 7px; height: 30px; padding: 0 12px; border: 0; border-radius: var(--r-pill); background: var(--surface-2); color: var(--ink-2); font-size: 12.5px; cursor: pointer; transition: background .2s var(--ease), color .2s var(--ease), transform .3s var(--spring); }
.chip:hover { background: var(--surface-3); color: var(--ink); }
.chip[aria-pressed="true"] { background: var(--ink); color: var(--surface-1); }
.chip .mono { font-size: 11px; opacity: .65; }
```

### Text fields

- 34px tall, `--surface-2`, `--r-sm`, 13px text, ink-3 placeholder. On focus the field turns `--surface-1` with a 1.5px ink ring. An invalid field shows a 1.5px danger ring.
- Labels sit 6px above the field at 12px in ink-2. Help text sits 6px below at 12px in ink-3, and an error message takes its place in danger.
- A search field puts a 15px icon 11px from the left, pads the text 34px in, and can show a `/` key hint on the right that hides on focus or once there is text.
- Selects and text areas use the same surface and ring. Text areas start at 88px tall with 8px 12px padding.
- Checkboxes and radios stay native, tinted with `accent-color: var(--ink)`.

```css
.field { width: 100%; height: 34px; padding: 0 12px; border: 0; border-radius: var(--r-sm); background: var(--surface-2); color: var(--ink); font-size: 13px; transition: background .2s var(--ease), box-shadow .2s var(--ease); }
.field::placeholder { color: var(--ink-3); }
.field:focus { outline: none; background: var(--surface-1); box-shadow: 0 0 0 1.5px var(--ink); }
.field[aria-invalid="true"] { box-shadow: 0 0 0 1.5px var(--danger); }
textarea.field { height: auto; min-height: 88px; padding: 8px 12px; line-height: 1.45; resize: vertical; }
```

### Range slider

A 4px track and an 18px `--surface-1` thumb with a 1.5px ink ring that grows to 1.18 while pressed. The track splits at the thumb, `--graphite-soft` on the low side and `--accent` on the high side, driven by a `--p` percentage set from script. Keyboard focus adds a 6px `--accent-soft` halo. Show the value in a mono `<output>` chip, offer presets for meaningful values, and show a warning badge reading "What-if" or "Custom" whenever the value leaves its default.

```css
.range { -webkit-appearance: none; appearance: none; display: block; width: 100%; height: 22px; background: transparent; cursor: pointer; --p: 50%; }
.range::-webkit-slider-runnable-track { height: 4px; border-radius: 2px; background: linear-gradient(90deg, var(--graphite-soft) var(--p), var(--accent) var(--p)); }
.range::-moz-range-track { height: 4px; border-radius: 2px; background: linear-gradient(90deg, var(--graphite-soft) var(--p), var(--accent) var(--p)); }
.range::-webkit-slider-thumb { -webkit-appearance: none; width: 18px; height: 18px; margin-top: -7px; border-radius: 50%; background: var(--surface-1); box-shadow: 0 0 0 1.5px var(--ink), 0 2px 6px rgba(27, 26, 23, .2); transition: transform .3s var(--spring), box-shadow .2s; }
.range::-moz-range-thumb { width: 18px; height: 18px; border: 0; border-radius: 50%; background: var(--surface-1); box-shadow: 0 0 0 1.5px var(--ink), 0 2px 6px rgba(27, 26, 23, .2); }
.range:active::-webkit-slider-thumb { transform: scale(1.18); }
.range:focus-visible { outline: none; }
.range:focus-visible::-webkit-slider-thumb { box-shadow: 0 0 0 1.5px var(--ink), 0 0 0 6px var(--accent-soft); }
```

### Badges and indicators

| Element | Spec |
| - | - |
| Badge | Pill, 3px 7px padding, mono 10px uppercase at +.06em, `--c-soft` background with `--c` text. Fades in when it appears. |
| Status dot | 7px circle in `--c`. Leads a label, a stat or a chip. |
| Category label | A 7px dot in `--c` followed by the name, kept on one line. Mono when the name is an identifier, in which case the text can take `--c` as well. |
| Mark | 20px circle with a 15% tint and an 11px SVG check or cross, for yes or no in a list or table. |
| Question marker | 15px `--warning-soft` circle with a Medium "?" in `--warning`, placed after a value that is uncertain. Its title or a nearby note says why. |
| Key hint | `kbd` in mono 11px, 3px 7px padding, 5px radius, `--surface-1` with `--shadow-1`. |

```css
.badge { display: inline-flex; align-items: center; padding: 3px 7px; border-radius: var(--r-pill); background: var(--c-soft, var(--surface-2)); color: var(--c, var(--ink-2)); font: 400 10px/1 var(--mono); letter-spacing: .06em; text-transform: uppercase; }
.dot { flex: none; width: 7px; height: 7px; border-radius: 50%; background: var(--c, var(--ink-4)); }
.cat-label { display: inline-flex; align-items: center; gap: 7px; white-space: nowrap; }
.cat-label::before { content: ""; flex: none; width: 7px; height: 7px; border-radius: 50%; background: var(--c); }
.mark { display: inline-grid; place-items: center; width: 20px; height: 20px; border-radius: 50%; color: var(--c); background: color-mix(in srgb, var(--c) 15%, var(--surface-1)); }
.mark svg { width: 11px; height: 11px; }
kbd { padding: 3px 7px; border-radius: 5px; background: var(--surface-1); color: var(--ink-3); font-size: 11px; line-height: 1; box-shadow: var(--shadow-1); }
```

Icons are inline SVG with `stroke="currentColor"`, 1.6 to 1.8px strokes and round caps, so they take the color of their text.

### Tooltip

An ink panel with `--surface-1` text at 12.5/1.35, 9px 11px padding, 10px radius, at most 300px wide. It sits 12px above its target, stays inside its container, and appears with a quick fade and a small spring from 96% scale. Tags inside it use `rgba(255, 253, 249, .6)`. Tooltips add detail. They never hold the only copy of important information.

```css
.tip { position: absolute; z-index: 5; width: max-content; max-width: 300px; padding: 9px 11px; border-radius: 10px; background: var(--ink); color: var(--surface-1); font-size: 12.5px; line-height: 1.35; pointer-events: none; opacity: 0; transform: translate(-50%, calc(-100% - 8px)) scale(.96); transform-origin: bottom center; transition: opacity .15s var(--ease), transform .2s var(--spring); }
.tip.on { opacity: 1; transform: translate(-50%, calc(-100% - 12px)); }
```

### Disclosure

Use `<details>` for anything a reader opens in place, such as a row's full record or an FAQ answer. The summary starts with a 12px chevron in ink-4 that turns 90 degrees and darkens to ink when open. The panel underneath is `--surface-2` with an 8px radius and 10px 12px padding, and it can hold notes and a mono key-value grid. Height animates where the browser supports it.

```css
summary { display: flex; align-items: flex-start; gap: var(--s2); list-style: none; cursor: pointer; }
summary::-webkit-details-marker { display: none; }
summary:focus-visible { outline: none; box-shadow: 0 0 0 1.5px var(--ink); border-radius: 4px; }
.chev { flex: none; width: 12px; height: 12px; margin-top: 3px; color: var(--ink-4); transition: transform .3s var(--spring), color .2s; }
details[open] > summary .chev { transform: rotate(90deg); color: var(--ink); }
details::details-content { block-size: 0; overflow-y: clip; transition: block-size .35s var(--ease), content-visibility .35s allow-discrete; }
details[open]::details-content { block-size: auto; }
```

### List rows

A clickable row is a full-width button on a small grid, such as a 38px index, the main text with an optional 12px ink-3 note under it, and a right-aligned mono value. It has 8px 10px padding and an 8px radius. Hover fills `--surface-2`, a press scales it to .995, and keyboard focus draws a 1.5px ink ring. Rows sit 2px apart, with no dividers.

### Key-value list

A two-column `dl`: keys in ink-3, values right-aligned with tabular figures, 12.5px, 5px by 16px gaps. Inside a disclosure panel, switch to mono 11.5px and four columns (key, value, key, value), or two on narrow screens.

### Table

- Wrap the table in a card with no padding and `overflow: clip`, which rounds the corners without breaking a sticky header.
- Put a toolbar on top using the 12-column grid: search across 4 columns, then filter chips and a "Showing X of N" tag across 8.
- Use `table-layout: fixed` and give every column but the main text column a width, so columns stay put while filtering.
- Header: sticky at `top: var(--nav-h)`, `--surface-2`, mono 11px uppercase at +.05em in ink-3. Sortable headers are buttons with a small CSS triangle that turns over for ascending order and `aria-sort` on the `th`. On right-aligned numeric columns, the triangle goes before the text, so the text lines up with the numbers.
- Rows: 9px 10px padding, 16px on the outer edges, a hairline on top, cells aligned to the top, and a `rgba(239, 235, 226, .55)` hover.
- Cells: text in Body small, numbers and ids in mono and right-aligned, categories as category labels, yes or no as marks, values that need a look in warning with a dot before them.
- The empty state is a single centered ink-3 row with 48px padding that says what to change, such as clearing the search.

```css
thead th { position: sticky; top: var(--nav-h); z-index: 2; padding: 9px 10px; background: var(--surface-2); text-align: left; font: 400 11px/1.2 var(--mono); letter-spacing: .05em; text-transform: uppercase; color: var(--ink-3); white-space: nowrap; }
th button { all: unset; display: inline-flex; align-items: center; gap: 5px; cursor: pointer; transition: color .2s; }
th button:hover, th[aria-sort] button { color: var(--ink); }
th button::after { content: ""; border-left: 3.5px solid transparent; border-right: 3.5px solid transparent; border-top: 4px solid currentColor; opacity: 0; transition: transform .3s var(--spring), opacity .2s; }
th[aria-sort] button::after { opacity: 1; }
th[aria-sort="ascending"] button::after { transform: rotate(180deg); }
tbody td { padding: 9px 10px; vertical-align: top; border-top: 1px solid var(--hair); }
tbody tr { transition: background-color .25s var(--ease); }
tbody tr:hover { background: rgba(239, 235, 226, .55); }
```

### Code

- Inline code is mono at 1.06em with no background.
- Code panels are the only dark blocks: `--ink` background, `--r-md`, 12px padding, mono 12/1.5, `pre-wrap`, text `#e9e5dc`, keys `#a9b4ec`, strings `#d9c9a3`. Keep JSON on one line while it fits about 56 characters, otherwise break it one key per line. Show real requests and real responses side by side when both matter.

### Empty states and placeholders

Say what is missing and what to do next, in one line of ink-3 text, centered, with 48px of padding, and add a secondary button if there is an obvious next step. While content loads, show the skeleton from the motion section instead of a spinner.

### Footer

A hairline, then raw tags on one line: the source or generator on the left, the date or version on the right. 48px above, 32px below.

## Charts

Charts are built from plain HTML and CSS bars, with SVG where marks need free placement. They follow the color rules above and the same type: mono for every number and tick, Medium for headline values.

### Rules

- Print the exact value next to every mark that a reader might compare.
- Color by meaning: graphite and accent for categories, the status tones for good and bad, ink shades for everything else.
- Draw reference lines dashed: 1.5px ink for a line the reader can move, 1.5px ink-3 for a fixed reference such as an average.
- Compare with a baseline whenever one exists, such as last period, a target, or the result of always picking the most common answer.
- Line related charts up on one grid, for example a 58px label column, the bar, and a 72px value column shared by every row.
- Mark fitted or simulated values as such on the chart itself.
- Pin a small summary strip to the bottom of a tall chart rather than leaving empty space.

### Parts

| Part | Spec |
| - | - |
| Track | 6px tall, 3px radius, `--surface-2` track, fill in `--c` or ink. A 2px ink-3 marker 8px taller than the track shows a baseline. |
| Split bar | Two or more flex segments with 2px gaps, each segment 3px-rounded, widths from counts. |
| Rate bar | 10px tall split bar, success then danger, with a dashed ink-3 line at the overall rate. |
| Diverging bar | 6px track with a 1px ink-4 tick at the center. The fill starts at the center and grows toward one side by the magnitude, so one mark shows direction and size. Print the value on each side, and fade the losing side's number to ink-4. |
| Histogram | Bars with 2 to 3px gaps, 3px top corners and a 2px minimum height. Highlight one bin, such as the median, in ink, and hovered bars in accent. |
| Diverging histogram | Two histograms on one axis, one growing up and one growing down from a 1px ink-4 line, sharing one height scale. |
| Sparkline | A 26px histogram or line inside a stat card. |
| Pips | One 11px dot per item, filled for yes and a 1.5px hollow ring for no. Up to about 30 items. |
| Marks on a line | 10px dots with a 2px `--surface-1` ring on a 2px track, to compare a few values on one scale. |
| Heat cell | `--r-md` tile with the count in Numeral large, tinted with `color-mix(in srgb, var(--c) M, var(--surface-2))`, where code sets M to 8% plus 26% times the cell's share. Empty cells stay `--surface-2`. |
| Dot plot | Lay dots out in a 1000-unit wide SVG viewBox with a radius of 7 and a 1.6 gap, each in the free spot nearest the axis, so equal values stack instead of overlapping. Give dots a 1.5px `--surface-1` stroke, and scale a hovered dot to 1.45. |
| Threshold | A 1.5px dashed ink line with a mono value chip in an ink pill at its top. The chip moves to the line's left near the right edge. The side past the line takes an accent tint fading from 10% to 4%. |
| Axis | A hairline with mono 10.5px ink-3 ticks. The first and last labels anchor inside the plot. |
| Legend | One row of 12px ink-2 items, each with its key: a dot, a 12px dashed line, or a 14 by 10px tint swatch. Add a tag with the main interaction, such as "Click a dot to open it". |

### Interactive charts

- Hover shows a tooltip. Click jumps to the matching row or detail, which scrolls into view, opens and flashes.
- A control that changes a chart, such as a threshold slider, recolors marks, moves lines and tweens every affected number at the same time.
- A chart that simulates a different setting says so with a warning badge, and offers a preset to go back to the real value.

## Motion

### Easing and timing

| Token | Curve | Use |
| - | - | - |
| `--ease` | `cubic-bezier(.2, .8, .2, 1)` | Fades, colors, bars, heights |
| `--spring` | `cubic-bezier(.34, 1.3, .64, 1)` | Anything that travels or snaps: sliding pills, moving lines, chevrons, presses, tilt release |

| Change | Duration |
| - | - |
| Hover color | .2 to .25s |
| Press | .3s spring |
| Sliding tab pill | .45s spring |
| Moving line or region | .5s spring |
| Tilt follow, then release | .1s linear, then .6s spring |
| Disclosure open | .35s |
| Number tween after an interaction | .45s, ease-out cubic |
| Count-up on reveal | 1.1s, ease-out cubic |
| Bars growing on reveal | .7 to .9s |
| Page rise on load | .7s with a 50ms stagger |
| List reorder (FLIP) | .56s |
| Items entering after a filter | .45s with an 18ms stagger, at most 16 steps |
| Flash after a jump | 1.8s |
| Skeleton shimmer | 1.3s loop |

### Loading state

1. An inline script at the top of `<head>` adds `is-loading` to `<html>` and sets a 4s fail-safe that swaps it for `is-ready`. Without JavaScript nothing ever hides.
2. While loading, text blocks marked `data-sk` turn into rounded bars with a sweeping gradient, and each card shows an overlay with three placeholder bars and a moving sheen. Card children drop to opacity 0, because 3D-transformed children would otherwise show through the overlay.
3. The page is ready when `document.fonts.load()` resolves for all three faces, or after 2.5s, whichever comes first. Then `is-loading` becomes `is-ready`, the overlays fade over .4s, and elements marked `data-rise` rise 10px with a 50ms stagger set by `--i`.

The same skeleton works for data that loads later. Add `is-loading` to the region instead of `<html>`, and remove it when the data arrives.

```html
<script>var d=document.documentElement;d.classList.add("is-loading");setTimeout(function(){d.classList.remove("is-loading");d.classList.add("is-ready")},4000);</script>
```

```css
.is-loading [data-sk] { width: fit-content; max-width: 100%; border-radius: 8px; color: transparent !important; background: linear-gradient(90deg, var(--surface-2) 30%, var(--surface-3) 50%, var(--surface-2) 70%) 0 0 / 300% 100%; animation: sk 1.3s linear infinite; }
.is-loading [data-sk] * { visibility: hidden; }
.card::before { content: ""; position: absolute; inset: 0; z-index: 3; border-radius: inherit; pointer-events: none; opacity: 0; visibility: hidden; transition: opacity .4s var(--ease), visibility 0s .4s;
  background:
    linear-gradient(90deg, transparent, rgba(255, 253, 249, .75), transparent) 0 0 / 40% 100% no-repeat,
    linear-gradient(var(--surface-2) 0 0) 16px 18px / 34% 10px no-repeat,
    linear-gradient(var(--surface-2) 0 0) 16px 40px / 58% 10px no-repeat,
    linear-gradient(var(--surface-2) 0 0) 16px 62px / 46% 10px no-repeat,
    var(--surface-1); }
.is-loading .card::before { opacity: 1; visibility: visible; transition: none; animation: shimmer 1.3s linear infinite; }
.is-loading .card > * { opacity: 0; }
@keyframes sk { to { background-position: -150% 0; } }
@keyframes shimmer { from { background-position: -60% 0, 16px 18px, 16px 40px, 16px 62px, 0 0; } to { background-position: 160% 0, 16px 18px, 16px 40px, 16px 62px, 0 0; } }
.is-ready [data-rise] { animation: rise .7s var(--ease) backwards; animation-delay: calc(var(--i, 0) * 50ms); }
@keyframes rise { from { opacity: 0; translate: 0 10px; } }
```

```js
const fonts = document.fonts
  ? Promise.all(['400 14px "Die Grotesk C"', '500 14px "Die Grotesk C"', '400 14px "Lisa Terminal"']
      .map((f) => document.fonts.load(f))).catch(() => {})
  : Promise.resolve();
Promise.race([fonts, new Promise((r) => setTimeout(r, 2500))]).then(() => requestAnimationFrame(ready));
```

The rise uses the `translate` property rather than `transform`, so it never fights a tilt.

### Reveal

Blocks marked `data-reveal` get a `pre` class as soon as the script starts. Under `pre`, bars sit at `scaleX(0)` or `scaleY(0)`, dots at `scale(0)` and counters at 0. An `IntersectionObserver` with a -6% bottom margin removes `pre` once per block, which lets the CSS transitions play, and counts each `data-count` number up to its value. Long lists and tables reveal row by row as they scroll in.

```js
function tween(el, to, dec = 0, dur = 450) {
  const from = parseFloat(el.dataset.v ?? to);
  el.dataset.v = to;
  cancelAnimationFrame(el._raf);
  if (reduce || from === to) { el.textContent = fmt(to, dec); return; }
  const t0 = performance.now();
  const step = (now) => {
    const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
    el.textContent = fmt(from + (to - from) * e, dec);
    if (k < 1) el._raf = requestAnimationFrame(step);
  };
  el._raf = requestAnimationFrame(step);
}
```

The HTML holds the final values, so the page reads correctly before any script runs.

### 3D tilt

- Small cards lean toward the pointer. Opt in with `data-tilt="N"`, where N is the largest lean in degrees: about 8 for small stat cards, 4 for wider cards, 10 for tiles under 200px. Cards that hold sliders, charts, forms or tables use `.lift` instead, which adds the hover shadow without rotating.
- Tilt runs only for a fine pointer that can hover, and never under reduced motion.
- On pointer move the card takes `perspective(900px) rotateX(-y·N) rotateY(x·N) translateY(-2px)`, where x and y are the pointer position from -0.5 to 0.5. The hover shadow shifts by `--sx = -x·14px` and `--sy = -y·10px`. Children marked `.depth` sit at `translateZ(16px)`, so a headline number floats above its card.
- The script measures the card on pointer enter and forgets the measurement on scroll. On leave it clears the custom properties, and the card springs back over .6s.

```css
.tilt { transform: perspective(900px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)) translateY(var(--lift, 0px)); transform-style: preserve-3d; transition: transform .6s var(--spring), box-shadow .4s var(--ease); }
.tilt.is-tilting { transition: transform .1s linear, box-shadow .4s var(--ease); }
.tilt:hover { --lift: -2px; box-shadow: var(--shadow-2); }
.tilt .depth { transform: translateZ(16px); }
```

```js
if (!reduce && matchMedia("(hover: hover) and (pointer: fine)").matches) {
  const tilted = [...document.querySelectorAll("[data-tilt]")];
  tilted.forEach((card) => {
    const max = parseFloat(card.dataset.tilt) || 6;
    let raf = 0;
    card.addEventListener("pointerenter", () => { card._rect = card.getBoundingClientRect(); card.classList.add("is-tilting"); });
    card.addEventListener("pointermove", (e) => {
      const r = card._rect || (card._rect = card.getBoundingClientRect());
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        card.style.setProperty("--rx", (-y * max).toFixed(2) + "deg");
        card.style.setProperty("--ry", (x * max).toFixed(2) + "deg");
        card.style.setProperty("--sx", (-x * 14).toFixed(1) + "px");
        card.style.setProperty("--sy", (-y * 10).toFixed(1) + "px");
      });
    });
    card.addEventListener("pointerleave", () => {
      cancelAnimationFrame(raf);
      card._rect = null;
      card.classList.remove("is-tilting");
      ["--rx", "--ry", "--sx", "--sy"].forEach((p) => card.style.removeProperty(p));
    });
  });
  addEventListener("scroll", () => tilted.forEach((c) => { c._rect = null; }), { passive: true });
}
```

Keep `overflow` visible on tilted cards, because clipping flattens `preserve-3d`.

### Motion that reports a change

- Numbers tween from their old value to the new one whenever an interaction changes them.
- Reordering uses FLIP. Record each visible item's top, reorder, then animate `translateY(old - new)` back to 0 over .56s. Clamp the offset to one viewport and skip items that start and end offscreen.
- Items that appear after a filter or search fade up 6px with a short stagger. Items that leave simply go.
- A jump from one part of the page to another scrolls the target to the center and flashes it in `--accent-soft` for 1.8s.
- A control that changes a view moves every dependent line, color and number together.

### Reduced motion

`prefers-reduced-motion: reduce` turns off tilt, skips `pre`, prints counters at their final values, cuts every animation and transition to .01ms, and turns off smooth scrolling.

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; }
}
```

## Interaction patterns

- `/` focuses the page's search and Esc clears it. Number-like input such as `#40` can jump to an item by its index.
- Filters are chips with `aria-pressed`. One group allows one active chip, and chips combine with search. Chip counts are fixed totals, while a "Showing X of N" tag tweens as results change.
- Sortable columns sort high to low first for metrics and low to high for names and indexes, and `aria-sort` tracks the state.
- Detail opens in place with a disclosure, not in a modal, unless the task needs focus.
- Links between views jump and flash instead of switching pages.
- Every hover effect has a keyboard equivalent, and every focusable element shows a ring.

## Responsive

- At 1080px and below, stat rows go three across (`.span-2` becomes 4 columns), `.span-4` and `.span-8` take the full width, meta rows drop to three columns, section heads and toolbars stack, and tables drop their least important columns first.
- At 720px and below, side padding drops to 16px, stat rows go two across, meta rows two columns, and paired panels one column. Table rows turn into small cards with CSS grid areas: the main text and a mark on the first line, labels and the key number on the second, and a chart or detail line on the third. The table header hides.
- Tabs scroll sideways rather than wrapping. Tilt is off on touch screens.

```css
@media (max-width: 1080px) {
  .span-2 { grid-column: span 4; }
  .span-3 { grid-column: span 6; }
  .span-4, .span-8 { grid-column: 1 / -1; }
  .section-head > div, .section-head > p { grid-column: 1 / -1; }
}
@media (max-width: 720px) {
  :root { --pad: 16px; }
  .span-2 { grid-column: span 6; }
  .span-3, .span-6 { grid-column: 1 / -1; }
}
```

## Accessibility

- Use real elements: `<table>` with header buttons and `aria-sort`, `<button aria-pressed>` for toggles, `<label>` and `<output>` for sliders, `<details>` for disclosures, `aria-current` on the active tab, an `aria-label` on the navigation.
- Focus is visible everywhere. Controls on light surfaces get a 1.5px ink ring drawn with `box-shadow`. Dark buttons get a 2px `--surface-1` gap and then the ink ring. Sliders get a 6px accent halo.
- Charts are `aria-hidden` when a table or text on the page carries the same data, and need a text summary when nothing does.
- `.sr` hides text visually while keeping it for screen readers, for example the header of an icon-only column.
- Check the contrast table before you put small text in ink-3 or warning.

## Writing

- Lead with the point, then the numbers behind it. Write "67 of 132", not "about half".
- Use sentence case everywhere, plain words, active voice, and one idea per sentence.
- No em dashes and no curly quotes.
- Identifiers such as file names, ids, keys and paths go in mono, in the category color when they name a category.
- When a value is fitted, simulated or estimated, say so next to it, and say what the baseline would be.
- Generate any sentence that depends on data from that data, and drop an interpretation when a check in code says it no longer holds.

## Using it in other stacks

- Plain HTML: put the font faces, tokens and base styles in one `<style>` block or one stylesheet, and keep `fonts/` next to the page.
- Frameworks such as React, Vue, Svelte or Astro: load the font faces, tokens and base styles once in the global stylesheet, and serve `fonts/` from the public or static folder with matching URLs. Components then use the classes and tokens.
- Tailwind: point the theme at the CSS variables rather than copying hex values, so the tokens stay the single source. In Tailwind v4, declare the same names in an `@theme` block.

```js
// tailwind.config.js (v3)
export default {
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        surface: { 1: "var(--surface-1)", 2: "var(--surface-2)", 3: "var(--surface-3)" },
        ink: { DEFAULT: "var(--ink)", 2: "var(--ink-2)", 3: "var(--ink-3)", 4: "var(--ink-4)" },
        graphite: { DEFAULT: "var(--graphite)", soft: "var(--graphite-soft)" },
        accent: { DEFAULT: "var(--accent)", soft: "var(--accent-soft)" },
        success: { DEFAULT: "var(--success)", soft: "var(--success-soft)" },
        danger: { DEFAULT: "var(--danger)", soft: "var(--danger-soft)" },
        warning: { DEFAULT: "var(--warning)", soft: "var(--warning-soft)" },
      },
      fontFamily: { sans: "var(--sans)", mono: "var(--mono)" },
      borderRadius: { sm: "var(--r-sm)", md: "var(--r-md)", lg: "var(--r-lg)" },
      boxShadow: { 1: "var(--shadow-1)", 2: "var(--shadow-2)" },
      transitionTimingFunction: { ease: "var(--ease)", spring: "var(--spring)" },
    },
  },
};
```

- Native apps and slides: reuse the tokens, the type scale and the rules. Install the fonts locally only where the licence allows it.

## Publishing static pages

- Ship a folder with the page and its `fonts/` folder side by side, and upload the folder as it is.
- Keep CSS, JavaScript and data inline or in files inside the folder. Load nothing from font services or script CDNs.
- Preload the three fonts with `crossorigin`, which matches the CORS mode of `@font-face` requests.
- Preview over HTTP, for example `python -m http.server`. Opened from `file://`, Chrome and Edge block the preloads and log CORS errors, though the fonts still load.
- Keep keys, tokens and private hostnames out of anything you publish.

## Checklist

- `document.fonts` lists all three faces as loaded, with no 404s in the network log.
- Screenshots at 1440, 1024 and 390px wide look right.
- The console stays clean.
- Every control works by mouse and by keyboard, including `/`, Esc, sorting, filters and disclosures.
- The skeleton shows while fonts or data load, and the page still reads with JavaScript off and with reduced motion on.
- Edges line up on the grid, rows have no holes, and color only appears where it means something.
- Nothing secret ships in the page.

## Origin and token map

This system grew out of an HTML evaluation report that compared a routing model with human labels. That report names some tokens after its two classes. Everything not listed here is the same in both.

| Report name | System name |
| - | - |
| `--direct`, `--direct-soft` | `--graphite`, `--graphite-soft` |
| `--retrieve`, `--retrieve-soft` | `--accent`, `--accent-soft` |
| `--ok`, `--ok-soft` | `--success`, `--success-soft` |
| `--bad`, `--bad-soft` | `--danger`, `--danger-soft` |
| `--warn`, `--warn-soft` | `--warning`, `--warning-soft` |
| `.direct`, `.retrieve` | `.graphite`, `.accent` |
| `.t-ok`, `.t-bad`, `.t-warn`, `.t-none` | `.t-success`, `.t-danger`, `.t-warning`, `.t-neutral` |
| `.c2`, `.c4`, `.c6`, `.c8`, `.c12` | `.span-2`, `.span-4`, `.span-6`, `.span-8`, `.span-12` |
| `.lab` | `.cat-label` |
| 999px radius written inline | `--r-pill` |
