---
name: Your Name — Portfolio
description: Duotone Transmission. A cinematic one-page portfolio for a web designer who speaks network.
colors:
  ink: "#070707"
  ink-2: "#111111"
  deep: "#140b03"
  bone: "#f1ede6"
  amber: "#ff8a1f"
  amber-hot: "#ffb15e"
typography:
  display:
    fontFamily: "Archivo Variable, Geist Variable, sans-serif"
    fontSize: "clamp(2.4rem, 15.4vw, 16.5rem)"
    fontWeight: 900
    lineHeight: 0.84
    letterSpacing: "-0.035em"
  body:
    fontFamily: "Geist Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Geist Mono Variable, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    letterSpacing: "0.14em"
  spec:
    fontFamily: "Geist Mono Variable, ui-monospace, monospace"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  none: "0px"
spacing:
  gutter-mobile: "20px"
  gutter-desktop: "48px"
  section: "112px"
components:
  button-primary:
    backgroundColor: "{colors.amber}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "14px 20px"
  button-primary-hover:
    backgroundColor: "{colors.bone}"
  button-secondary:
    backgroundColor: "{colors.bone}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "14px 20px"
  button-secondary-hover:
    backgroundColor: "{colors.amber}"
  glossary-term:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.bone}"
    rounded: "{rounded.none}"
    padding: "12px 14px"
  glossary-term-active:
    backgroundColor: "{colors.amber}"
    textColor: "{colors.ink}"
---

# Design System: Your Name — Portfolio

## Overview

**Creative North Star: "Duotone Transmission"**

A tech-utopian print spread pushed through a network cable. Two inks only: near-black and a glowing signal amber, with bone-white type riding on top. Every act of the page is a frame of a transmission: a slab headline tilted on one shared -8° axis, an amber flood that wipes the screen along that axis, and spec-sheet call-outs annotating the work like a network diagram.

Motion is the medium. Scroll drives the story (pinned acts, scrubbed reveals, horizontal travel through the work), and reduced-motion visitors get a complete static page with the same hierarchy.

**Key Characteristics:**
- Two inks, no third colour. Amber is the signal; everything else is ink or bone.
- One axis: every tilted element sits at -8°.
- Extended black display slabs against small mono labels; nothing in between competes.
- Square corners everywhere. Glow, not shadow.
- Network topology (seeded node graphs) as the only illustration language.

## Colors

### Primary
- **Signal Amber** (`#ff8a1f`): the one accent. Primary actions, the hot words, the flood bands, focus rings on dark, leader lines. Glows (`--glow`), never casts a shadow.
- **Amber Hot** (`#ffb15e`): highlight inside glows and hover warmth only.

### Neutral
- **Ink** (`#070707`): the page ground and the type colour on amber.
- **Ink 2** (`#111111`): raised surfaces (terminal window, cards).
- **Deep** (`#140b03`): the warm-black ground of duotone project plates.
- **Bone** (`#f1ede6`): body and display type on ink. Muted text is bone at 55–80% opacity, never below 55%.

**The Two Inks Rule.** A screen is either ink with amber accents or amber with ink type. Never introduce a third hue, a gradient between them, or gradient text.

**The Tunable Signal Rule.** Amber is the default signal, not a fixed one: the Signal wheel (left edge) lets the visitor retune `--amber` to one of nine accents (`src/lib/accent.ts`), saved per browser. Everything coloured must read from `var(--amber)` (or `color-mix` on it), never a literal hex, and every accent on the list must keep ink text at 6:1 or better on it. There is still only ever one accent on screen.

**The Focus Flip Rule.** Focus rings are amber on ink and ink on amber (`[data-ink="amber"]`, amber header); the black footer strip inside the amber close reverts to amber.

## Typography

**Display Font:** Archivo Variable at width 125%, weight 900, uppercase (`.slab`)
**Body Font:** Geist Variable
**Label Font:** Geist Mono Variable, uppercase, 0.14em tracking (`.label`)

### Hierarchy
- **Slab** (900, `clamp()` up to 16.5rem, lh 0.84, -0.035em): hero name, act titles, project titles, capability rows, the closing call.
- **Body** (400, 1rem, lh 1.6): summaries and descriptions, max 60ch.
- **Label** (mono, 0.75rem, 0.14em, uppercase): meta, nav, call-outs, buttons.
- **Spec** (mono, 0.8125rem, sentence case): values in fact sheets, project rows and tag lines.

**The Two Voices Rule.** Slab shouts, mono annotates. No mid-weight headings, no kicker or eyebrow labels above slabs.

## Layout

One long page in eight acts: Hero → Manifesto (pinned word reveal) → Work band (amber flood) → Work (pinned horizontal travel) → About (portrait tilts onto the axis, fact sheet) → Capabilities → Process (pinned stepper) → Contact (amber flood). Gutters are 20px mobile and 48px desktop. Pinned layouts exist only under the `cinema:` variant (`min-width: 768px` and no reduced-motion preference); everywhere else the same content stacks vertically.

**The One Angle Rule.** One off-grid element per act, always at -8°.

## Elevation & Depth

Flat. Depth comes from glow (`--glow`, `.glow-edge`) and from the amber flood sliding over the ink, never from drop shadows or blur layers.

## Shapes

Radius is 0 everywhere. Lines are 1px hairlines in amber or bone/15. Points are 9px squares (leader-line terminals, step markers).

## Components

### Buttons
- **Primary:** amber fill with ink mono label and a soft amber glow; hovers to bone. Presses scale to 0.97–0.98.
- **Secondary:** bone fill with ink label; hovers to amber.
- **Ghost:** bone/70 label, hover inverts to bone fill with ink text.

### Glossary Term (signature)
A bordered definition card: scrambled term, dictionary-style definition (“n. …”), and an arrow CTA. The `active` variant is the amber Handshake card. It replaces the nav's role in the hero.

### Project File
A duotone plate (deep ground, halftone, network art) with amber call-outs on leader lines. Opens a right-side sheet holding file number, title, summary, Role / Stack / Infra / Year rows, and a "Visit live site" action.

### Navigation
A fixed header with the name and three glossary words (Latency, Protocol, Handshake). It hides on scroll down and switches to ink-on-amber over amber bands.

On phones (below 768px) the glossary words give way to the Staggered Menu: accent and ink layers sweep in, then a full-screen ink panel with numbered slab links, a Signal colour button (tap to cycle accents; the name morphs with Text Morph) and socials. The desktop Signal wheel is hidden on phones.

## Do's and Don'ts

### Do:
- **Do** keep amber as the only colour and let it glow.
- **Do** tilt exactly one element per act, at -8°.
- **Do** give every pinned act a static stacked fallback under reduced motion.
- **Do** label placeholder content as placeholder.

### Don't:
- **Don't** add kicker or eyebrow labels above headings.
- **Don't** round corners or add drop shadows.
- **Don't** use gradient text or a third accent hue.
- **Don't** invent client names, metrics, or testimonials.


### Imagery
Project screenshots and the portrait sit in the duotone plate, tinted in the accent (greyscale under a `mix-blend-color` wash of `--amber`); hover reveals the original colours. Wide screenshots use the browser frame, phone screenshots a handset frame, photos fill the plate. Homelab shows a live Beszel monitor (`HomelabMonitor`, fed by `functions/api/homelab.ts`) instead of a screenshot.
