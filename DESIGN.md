---
name: Codeverse Labs
description: Independent technology company website with an editorial voice and a kinetic 3D signature.
colors:
  canvas: "#faf7fb"
  paper: "#ffffff"
  ink: "#160d15"
  ink-muted: "#5f4a5e"
  plum: "#351c2e"
  plum-bright: "#703a5e"
  lilac: "#d8b4e2"
  line: "#dcd0da"
typography:
  display:
    fontFamily: "Fraunces Variable, Georgia, serif"
    fontWeight: 300
    lineHeight: 1
    letterSpacing: "-0.035em"
  body:
    fontFamily: "Plus Jakarta Sans Variable, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "JetBrains Mono Variable, monospace"
    fontSize: "11px"
    fontWeight: 500
    letterSpacing: "0.14em"
rounded:
  sm: "4px"
  md: "8px"
  lg: "16px"
  pill: "999px"
spacing:
  xs: "8px"
  sm: "16px"
  md: "32px"
  lg: "64px"
  xl: "112px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.canvas}"
    rounded: "{rounded.pill}"
    padding: "0 24px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.plum}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    height: "44px"
---

# Design System: Codeverse Labs

## Overview

**Creative North Star: "The Idea Lattice"**

The visual signature is a modular lattice of ceramic nodes joined by thin metal rods: ideas connecting into systems. It is rendered in CSS 3D rather than WebGL, so it stays lightweight, works everywhere, and can be replaced by a static frame when motion is reduced.

The surrounding page is editorial and quiet: porcelain white, plum-tinted ink, a single plum accent drawn from the logo, and soft lilac reserved for the sculpture's material. Typography does the heavy lifting. Sections are separated by hairlines and generous space rather than cards.

**Key Characteristics:**
- Porcelain-white canvas, plum-tinted ink, plum accent.
- Large serif display type, restrained sans body, mono only for measurements and sequence.
- Asymmetric twelve-column layouts with deliberate empty space.
- Flat surfaces with hairline borders; elevation only for the floating sculpture and hover lift.
- One authored motion moment: the slowly swaying lattice with pointer parallax.

## Colors

A porcelain field with one deep plum accent and a lilac highlight.

### Primary
- **Codeverse Plum** (#351c2e): brand anchor, headline emphasis, active states, and the sculpture's core node. The brighter plum (#703a5e) is used for links and hover.

### Tertiary
- **Soft Lilac** (#d8b4e2): the lighter face of the logo plum, used for the sculpture's glass and small highlights. Never used as a large background.

### Neutral
- **Porcelain Canvas** (#faf7fb): the page ground.
- **Paper** (#ffffff): alternating sections and elevated surfaces.
- **Ink** (#160d15): primary text and the primary button.
- **Muted Ink** (#5f4a5e): secondary text that still meets AA contrast.
- **Hairline** (#dcd0da): borders and dividers.

**The One Accent Rule.** Plum carries identity; lilac appears only where a material or small mark needs light. Do not introduce a third chromatic accent.

## Typography

**Display Font:** Fraunces Variable (with Georgia fallback).
**Body Font:** Plus Jakarta Sans Variable (with system-ui fallback).
**Label-Mono Font:** JetBrains Mono Variable, used for numbers, data, and technical measurements only.

### Hierarchy
- **Display** (300, `clamp(2.7rem, 6.6vw, 5.6rem)`, line-height 0.98, tracking -0.035em): hero headline only.
- **Headline** (300, `clamp(2rem, 4vw, 3.35rem)`, line-height 1.06): section titles.
- **Title** (300–400, 20–32px, line-height 1.2): work titles, principle names, process steps.
- **Body** (400, 16px, line-height 1.65, max 65ch): explanations.
- **Label** (500, 11px, tracking 0.14em, uppercase): capabilities, indices, and metadata. Never below 11px.

**The Two-Voice Rule.** Serif for statements, sans for explanation. Mono never dresses up ordinary prose.

## Layout

- Container: max 1320px, padding 20px (mobile), 32px (tablet), 48px (desktop).
- Twelve-column grid with intentionally empty columns; the perspective statement starts at column 4.
- Section rhythm: 80px on mobile, 112px on desktop.
- Hero: 7 columns of type, 5 columns of sculpture on desktop; stacked with type first on mobile.
- Work list and build areas use full-width hairline rows rather than card grids.
- Breakpoints: `sm` 640, `md` 768, `lg` 1024, `xl` 1280.

## Elevation & Depth

The page is flat. Depth comes from the 3D lattice, layered gradients, and a soft ambient floor shadow. Cards use a hairline border, not a shadow. Hover lift is a subtle 3px translate with a diffused shadow.

**Shadow Vocabulary**
- Ambient sculpture shadow: large, low-opacity, warm plum.
- Hover lift: `0 28px 60px -32px rgb(20 17 13 / 0.28)`.
- No hard offset shadows, no colored glow halos.

## Shapes

- Surfaces and images: 4–16px radius, often square with a hairline.
- Controls and chips: full pill.
- The sculpture uses spheres, thin rods, and elliptical orbits; the only purely circular forms on the page.
- Borders are 1px and warm; dividers are horizontal only.

## Components

**Buttons** carry a confident pill shape. Primary is ink with canvas text; secondary is a transparent hairline outline that fills on hover. All buttons keep the same padding in every state and show a visible focus ring.

**Badges** are small pill outlines with 11px labels. They describe real categories or technology names, never decoration.

**Navigation** is a sticky, transparent bar that gains a paper background and hairline after scrolling. Links use an animated hairline underline; the CTA is the only filled control.

**Work rows** are full-width hairline-separated links with an index, a small cover, a category badge, a serif title, and a summary. Hover scales the cover and inverts the arrow control.

**Process steps** are a four-column editorial strip on desktop and a stacked list on mobile, separated by hairlines. Numbers are retained because the order is the content.

**Signature Sculpture** is a client component: ten nodes, ten connectors, two orbit rings, and two glass shards in a `preserve-3d` space. It sways for 18 seconds per cycle, each node drifts on its own offset, and pointer movement adjusts `--tilt-x`/`--tilt-y`. It is aria-hidden, pointer-parallax only on non-touch devices, and fully static under reduced motion.

**Footer** is minimal: logo, one-sentence statement, navigation, contact details, and copyright. No social links are shown because none are verified.

## Do's and Don'ts

### Do:
- **Do** lead with a large serif statement and support it with one short paragraph.
- **Do** use 11px as the absolute floor for functional text.
- **Do** keep contrast at 4.5:1 for body text and 3:1 for large display text.
- **Do** preserve the asymmetric grid and generous section spacing.
- **Do** use the real project data from Supabase; show an elegant empty state when none is available.

### Don't:
- **Don't** add eyebrows or kickers above section headings; the hero label is the only sanctioned one.
- **Don't** use gradient text, decorative grids, or glassmorphism as default decoration.
- **Don't** introduce warm copper, orange, or green as an accent; the identity is plum and white.
- **Don't** set mono type on ordinary prose.
- **Don't** use italics as the default accent; use plum color or weight instead.
- **Don't** invent clients, testimonials, metrics, or social accounts.
- **Don't** animate everything; one authored motion moment is enough.
