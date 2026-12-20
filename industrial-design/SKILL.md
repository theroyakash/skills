---
name: industrial-design
description: Use when the user asks for industrial design, the Scoundrel v2 look, embossed paper, or this tactile print style for an app, website, tool, dashboard or document. Build or restyle the interface with warm grained paper, raised ink, recessed controls, TRJN DaVinci display type, Die Grotesk C text and narrow Martian Mono readouts. Includes local fonts, CSS, pointer motion and a working specimen.
---

# Industrial design

Make the page look like a sheet of warm paper under a light at the upper left. Print headings and information directly on it. Give depth to the pieces people handle. Cut empty positions and tracks into the paper. When an object has been used, let the impression remain after its ink disappears.

This is the visual language of `scoundrel-v2/index.html`. Everything needed to reproduce it lives here. The original project is not a dependency.

## Start here

1. Read [Design.md](Design.md) and [industrial.css](industrial.css). Use the CSS values as written. Inspect [specimen.html](specimen.html) for the markup, scale and state changes. Its print desk is an example, not the layout every project should have.
2. Identify the user's main task, the object they act on, the value they watch and the next action. Decide which parts stay flat. Keep existing routes, behavior, content and accessibility when restyling.
3. For web projects, copy `industrial.css` and the complete `fonts/` directory together into the target's shared styles or static assets. Copy [tilt.js](tilt.js) only for movable objects. Never serve files from the skill path or depend on a font CDN.
4. Load the CSS once. Put `class="industrial"` on the body or the root of the styled area. Keep dialogs inside that root. Use `id-` classes for the supplied components. Wire state to real data and native controls.
5. Build one representative screen at phone and desktop sizes before extending it. Reuse the same tokens, components and state rules across screens. Follow the review checklist in `Design.md`.

```html
<link rel="stylesheet" href="/industrial/industrial.css">
<script defer src="/industrial/tilt.js"></script>
<body class="industrial">
  <div class="id-shell">
    <header class="id-top"><span class="id-brand">Dispatch</span></header>
    <main class="id-main">
      <section class="id-stage">
        <div class="id-head">
          <h1 class="id-title">Batch <span class="id-no">12</span></h1>
          <dl class="id-status"><div><dt>Ready</dt><dd>8 of 12</dd></div></dl>
        </div>
      </section>
    </main>
  </div>
</body>
```

Adapt the URL prefix to the build. For native UI, use the four TTFs in `fonts/` and translate the measurements, shadow layers and motion in `Design.md`. Use the same visual roles even when the framework changes.

## What must survive

- One continuous `#f0ede6` paper field. Use the supplied grain, thin warm rules, white top edges and warm lower shadows. Keep most of the page flat.
- TRJN DaVinci for short titles, Die Grotesk C for reading and controls, Martian Mono for data. Big numbers are light and narrow. Never fake bold or italic.
- One obvious ink-black primary action. Vermilion marks a specific state. Let type, spacing and depth do the rest.
- A visible difference between a raised object, an empty recess and a blind impression. Keep readable labels outside the relief. Move the object, never its hit target or caption.
- Use the new product's own letters, symbols, units and vocabulary. Leave out game imagery, decorative stamps, faux machinery, chrome textures, generic white dashboard tiles and ambient animation.

For a quick reference, open `specimen.html`. Change a letter's finish, switch typefaces, pull a proof and open Type notes. No build or network connection is required.
