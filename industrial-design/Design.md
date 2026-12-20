# Industrial design reference

The paper is the page. A raised piece should answer a specific question: what can I pick up, inspect or change? A recess shows where something belongs. Blind emboss leaves a record of what was there. Reading text, section headings, lists and history sit flat on the paper.

Use [industrial.css](industrial.css) for exact values. It contains the grain, shadow stacks, typography, layout and component states. [The specimen](specimen.html) puts all four material states next to each other. Replace its content with the destination product's own concepts.

## Compose the screen

Start with a thin ruled header. Put the wordmark at the left, plain text actions at the right. Keep a shared left edge through the main readout, title, objects and one sentence of guidance. Align the primary action to the right. Use a ruled side column for secondary information, never a second competing headline.

| Project | Flat on the paper | Raised or recessed | Secondary information |
| --- | --- | --- | --- |
| Audio editor | Track name, elapsed time, timeline | Selected clip, empty track, pressed mode switch | Takes, sample rate, edit history |
| Invoice review | Invoice rows and right-aligned amounts | Current invoice slip, attachment well | Totals and audit log |
| Device settings | Setting names, descriptions, units | One calibrated readout, fields and toggles | Recent changes and defaults |
| Catalog or article | Title, captions, text and rules | A product sample or print only if one exists | Edition, date, related items |

Choose the form that fits. A list of 500 invoices needs one flat table and one selected slip, not 500 floating cards. A reading page can use just the typography, paper and rules. Never add a meter, four slots or an introduction to fill space.

## Type

The [local faces](fonts/full.css) are complete TTFs. [The web subsets](fonts/google.css) are local WOFF2s for Martian Mono, loaded last so supported characters use the small files. Keep relative paths intact. The filename `google.css` identifies the source, not a network request.

| Family | Files in `fonts/` | How to use it |
| --- | --- | --- |
| TRJN DaVinci | `TRJNDaVinci-Italic.ttf` | Declare the drawing as **normal 400**. The slant is already in the outlines. Use for the wordmark, titles, section names and short identifiers. |
| Die Grotesk C | `Die Grotesk C - Regular.ttf`, `Die Grotesk C - Medium.ttf` | 400 for text, 500 for controls, labels and emphasis. Keep ascent 95%, descent 25% and line gap 0% on both faces so their baselines agree. |
| Martian Mono | `MartianMono-Variable.ttf`, `google/0.woff2` through `google/3.woff2` | Weight 100 to 800, width 75% to 112.5%. Use 100% width for metadata, 87.5% for large readouts. Apply width after the `font` shorthand. |

Keep the supplied font files unchanged. TRJN DaVinci is by Virgile Flores. Die Grotesk C is by Klim Type Foundry. Their respective licenses apply. Keep [the Martian Mono license](fonts/MartianMono-OFL.txt) with its files.

| Role | Family and weight | Size / line height | Tracking |
| --- | --- | --- | --- |
| Wordmark | Display 400 | 30px / 1, phone 26px | -.01em |
| Main title | Display 400 | `clamp(48px, min(5.6vw, 9vh), 84px)` / .8, phone 46px | -.015em |
| Section title | Display 400 | 34px / 1, desktop 28 to 36px, phone 30px | normal |
| Sheet title | Display 400 | `clamp(40px, 6.4vw, 60px)` / .92 | -.012em |
| Body / guide | Body 400 | 15px / 1.5 and 16px / 1.45, one pixel smaller on phones | normal |
| Help | Body 400 | 13px / 1.45, about 30 characters wide | normal |
| Label | Body 500 | 10.5 to 11px / 1, uppercase | .14em |
| Metadata / result | Mono 400 | 11px / 1.4 uppercase, or 12 to 13px as written | .04em / normal |
| Statistic | Mono 250 | 28 to 38px / .86, width 87.5% | -.045em |
| Large reading | Mono 250 | 44% of meter height / .8, width 87.5% | -.05em |

Keep display titles short. For a title that wraps, raise line height to 1 or a little more and check ascenders. Use old-style figures in a display title with `.id-no`. Use tabular figures for changing values. Never uppercase case-sensitive IDs. Draw small icons as `currentColor` SVG, with round caps and 1.3 to 1.4px strokes on a 16px viewBox. Do not use emoji as icons.

## Ink and material

| CSS tokens | Values | Role |
| --- | --- | --- |
| `--paper`, `--card-hi`, `--card-lo`, `--blind` | `#f0ede6`, `#fdfcf9`, `#efebe3`, `#ece7de` | Page, lit edge, shaded edge, uninked mark |
| `--ink`, `--ink-2` | `#1c1b18`, `#4d4943` | Text, main action, supporting copy |
| `--ink-3`, `--ink-4` | `#857f75`, `#b5afa4` | Redundant metadata, inactive marks and disabled text |
| `--rule`, `--rule-2` | Ink at 14% and 7% | Section boundaries and internal rows |
| `--sh` | RGB `64, 48, 30` | Warm shadow pigment, used as `rgba(var(--sh), .16)` |
| `--vermilion` | `#c0392b` | Current mark, loss, error or urgent value. Use in small amounts. |
| `--moss`, `--indigo`, `--ochre` | `#4b6f4f`, `#33506f`, `#a2762a` | Gain or success, assignment or selection, caution |

Use only the status colors the data needs. Pair each with a word, sign or shape. Small required text needs at least 4.5:1 contrast. On paper, `--ink-3`, `--ink-4` and `--ochre` fall short. Use `--ink-2` for instructions, important labels and values. Check text on the shaded end of a gradient too.

| Treatment | Apply it |
| --- | --- |
| Paper | `background: var(--paper) var(--grain)`. The 220px seamless SVG uses two octaves of fractal noise at 1.1 frequency. Leave it at natural size, without a second overlay. |
| Raised | `.id-card` uses `--stock` and `--rest`. The grain sits above a 158deg gradient from the high color through `#f8f5ef` at 48% to the low color. Keep the white inner lip, .5px rim, contact line and wider shadows together. |
| Raised ink | `.id-emboss` on one numeral, symbol or SVG. `--emb` scales with the glyph. `--emb-svg` follows its silhouette. Never emboss a paragraph. |
| Pressed | `.id-well`, `.id-field` and `.id-seg` share a 3.5% wash of shadow pigment, a dark inset edge and a white lower lip. Keep a vacant position the same size as a filled one. |
| Blind | `.id-card[data-state="blind"]` keeps its shape and softens its shadow. `.id-blind` marks an individual emboss. Give the state a legible caption outside it. A disabled control still needs native `disabled` or equivalent behavior. |
| Lifted | `--lift` adds a brighter lip and a longer contact shadow. Only objects attached to an interaction get this state. |

Use 1px rules instead of bordered boxes around regions. Round an object to match its size. Portrait plates use `7% / 5%` for a 5:7 ratio, a landscape meter uses 7.5% of its height, fields 12px, keyboard keys 5px, sheets 28px and pills 999px. Don't add a large shadow to the header, side column or rows.

## Layout and scale

The standard structure is `.id-shell` with `.id-top`, `.id-main` and an optional `.id-rail`. Inside main, use `.id-summary` for the readout, `.id-stage` for the primary task and `.id-foot` for guidance and actions. Use only the parts you need.

- Default to scrolling. Center the page at a maximum of 1240px with `clamp(20px, 5.5vw, 72px)` gutters. The main task comes before secondary panels in the DOM.
- At 1000px wide **and** 560px tall, use a 1600px maximum, `clamp(28px, 3.6vw, 56px)` gutters, `clamp(28px, 3.4vw, 56px)` column gap and a `clamp(290px, 26vw, 380px)` rail. Separate it with a left rule and 22 to 40px of inset. The header spans both columns.
- Only for a bounded workbench, add `.id-fit` to `.id-shell`. The desktop stage takes the remaining height and the history scrolls within its panel. The four objects fit the available width **and** height, reserve 30px for captions and never exceed 260px wide. Remove `.id-fit` for variable-length pages or if content would clip.
- Below desktop, the rail follows the main task as two panels across. At 760px and below, stack them. At a panel width of 300px or less, the four readings become two per row.
- At 600px and below, stack the heading over status, use a 54px header, reduce the meter height to 98px, use 8px object gaps and stretch the action row. Below 341px use two portrait objects per row. For longer labels, reflow sooner rather than shrinking type.
- Keep the title and its status values on one baseline when space permits. Use 8 to 10px inside labels, 14 to 16px between related parts and 20 to 48px between regions. Let the primary object have the largest clear space around it.

## Build the parts

**Readout.** A `.id-card.id-meter` is 1.6 times as wide as it is tall. Place the value at 7.5% from the left and 11% from the top. Set a quiet unit on the same baseline. A blind initial or product icon can occupy the right side. Put a label and 2px ticks at the bottom left. Every fifth tick is longer. Set `data-on` for filled ticks and `data-level="mid"` or `"low"` on the meter. Derive the reading, label, ticks and threshold from the same data. Never invent alert thresholds.

**Object.** Keep the hit target still. Its first child is the moving face, with a readable caption as a sibling. The portrait variant uses a container so one inner em is a seventh of its width. The raised ridge is inset 6% vertically and 18.5% horizontally. Hide only redundant microtype at 118px or less. For another shape, keep the paper recipe and change the geometry.

```html
<button class="id-slot" data-id-tilt aria-label="Inspect sample B">
  <span class="id-card id-plate" aria-hidden="true">
    <span class="id-face">
      <span class="id-index">2</span>
      <span class="id-motif">B</span>
      <span class="id-micro">Sample</span>
    </span>
  </span>
  <span class="id-caption">Sample B</span>
</button>
```

**Controls.** Use `.id-btn.id-primary` for the next action and `.id-btn` for the alternative. Default height 52px, horizontal padding 28px and gap 10px. Use an ink fill, not a red CTA. Header actions are 14px text with a hairline that grows from the left. Two mutually exclusive modes use `.id-seg` with two buttons, a 3px inset track and a raised thumb. Keep exactly one `aria-pressed="true"` and update it with the content. Label `.id-field` visibly and describe errors in text.

**History and rows.** Put totals above their small labels. In a log, align an 11px mono index in a 38px column next to a short sentence. Set `--dot` on a row to a status token. In a table use semantic headers, right-aligned mono numbers, light row rules and no shadows per row. For a long list, animate only changed items in view.

**Sheets.** Use `<dialog class="id-sheet">` with a labelled heading, `showModal()`, Escape and a 44px close control. Keep focus inside and return it to the trigger. The bottom sheet has a 38 by 4px handle, 940px maximum width, 94dvh maximum height and safe-area padding. The backdrop is warm brown at 24% with 10px blur. Use `.id-rows` and `.id-row` for decisions, with a short description and the exact outcome aligned right. Reserve a centered, 500px wide version for a short result.

**Copy.** Name the object. Use a verb for each action. Put consequences beside the choice, such as "Archive batch" and "12 files". Give an empty position one clear instruction. Use one live region for feedback. Avoid slogans, long helper paragraphs and unexplained abbreviations.

## Motion

Use `cubic-bezier(.2, .8, .2, 1)` except where noted. Animate a physical change once. Leave stable content still.

| Change | Timing and travel |
| --- | --- |
| Navigation / control | Color 200 to 250ms, underline 400ms, selected paper thumb 450ms |
| New object | `.id-new` on the host, `--i` zero-based among new items only. Start 26px above, rotate -2deg, settle in 650ms, stagger by 80ms. Remove the class after entry. |
| Pointer | `tilt.js` measures a stationary `[data-id-tilt]` host. Move only its first `.id-card`. Default perspective 800px, lean up to 10deg. A plate uses 900px and 11deg, a meter 900px and 9deg. Follow in 140ms ease-out, settle in 400ms. |
| Lift | Raise an enabled plate 6px and scale to 1.02. Press to -2px and .99. A radial highlight follows the mouse with faint shade opposite it. Clear on leave, cancellation or loss of focus. |
| Sheet / anchored menu | Fade the backdrop in 300ms. Raise the sheet 56px in 550ms. An optional menu pivots from its trigger, starting at .6 scale and -7deg, over 500ms. |

Do not tilt fields, long lists, navigation or a large chart. Touch and reduced motion skip tilt and sheen. Make every action available without hover and leave a visible focus ring. Under reduced motion skip entrance delays, including any JavaScript timers. An optional title page may use a large DaVinci wordmark, a 30-character caption and a 2px vermilion rule. Never delay routine work for a splash.

## Reuse and review

Map a framework's theme to the supplied CSS variables once. Build shared components for the few roles the product uses. Keep counts, states and text in the app's data model. Never copy the specimen's sample data or logic into production. For native targets, use the same type files, a tiled noise image, opposing edge highlights and multiple warm contact shadows. Keep local units proportional to the type and object size.

Before handing off:

- Verify all four faces with actual text, including Die Grotesk C at 500 and Martian Mono at 250 with 87.5% width. Confirm local font URLs resolve offline and no synthetic styles appear.
- Check 1440 by 900, 1024 by 768, 390 by 844 and a narrow or zoomed view. Inspect long labels, large numbers, empty content, disabled actions and an open sheet.
- Compare the same object raised, blind and empty. Its footprint and caption should stay put. Look for a white top edge and warm shade below. Remove extra cards if everything appears to float.
- Use the keyboard, a touch-sized view and reduced motion. Verify selection, focus, dismissal, scroll access and a readable non-color cue for every important state.
