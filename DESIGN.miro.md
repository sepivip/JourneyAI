---
version: alpha
name: Miro
description: A bright, collaborative-canvas system inspired by Miro.com — adapted for Journey AI. Anchors on pure white with deep-navy ink, sticky-note-style feature surfaces in soft yellow / blue / pink / green, and geometric sans display type. Brand voltage comes from the infinite-canvas metaphor, hand-drawn-feel accents (sticky notes, arrows, marker scribbles), and confident block typography. The default canvas reads as crisp and unornamented; the energy lives in the colored surfaces and the marker-style accents. **Note for this theme:** Journey AI's primary CTA stays the brand orange (#E8642A) across all themes — yellow lives here as a sticky-note surface, not as the primary button color. This is the deviation from real-Miro: this is the Journey AI site rendered in a Miro-flavored skin.

colors:
  primary: "#050038"
  primary-active: "#1a1450"
  primary-disabled: "#e4e4eb"
  ink: "#050038"
  body: "#3d3a4f"
  body-strong: "#1c1933"
  muted: "#5b5872"
  muted-soft: "#8b8a99"
  hairline: "#e4e4eb"
  hairline-soft: "#f1f0f4"
  canvas: "#ffffff"
  surface-soft: "#f6f5fb"
  surface-card: "#fffae0"
  surface-strong: "#fff3a8"
  surface-dark: "#050038"
  surface-dark-elevated: "#1c1933"
  on-primary: "#ffffff"
  on-dark: "#ffffff"
  on-dark-soft: "#9d9bb0"
  brand-yellow: "#ffd02f"
  brand-yellow-soft: "#fff3a8"
  brand-blue: "#4262ff"
  brand-pink: "#ff5ca8"
  brand-green: "#52c8a3"
  brand-purple: "#a86bff"
  brand-coral: "#ff7a5c"
  success: "#22c55e"
  warning: "#f59e0b"
  error: "#ef4444"

typography:
  display-xl:
    fontFamily: "Macan, DM Sans, Inter, sans-serif"
    fontSize: 64px
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: -1.5px
  display-lg:
    fontFamily: "Macan, DM Sans, Inter, sans-serif"
    fontSize: 48px
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: -1.2px
  display-md:
    fontFamily: "Macan, DM Sans, Inter, sans-serif"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: -0.8px
  display-sm:
    fontFamily: "Macan, DM Sans, Inter, sans-serif"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: -0.4px
  title-lg:
    fontFamily: "DM Sans, Inter, sans-serif"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: -0.2px
  title-md:
    fontFamily: "DM Sans, Inter, sans-serif"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: 0
  title-sm:
    fontFamily: "DM Sans, Inter, sans-serif"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: 0
  body-md:
    fontFamily: "DM Sans, Inter, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0
  body-sm:
    fontFamily: "DM Sans, Inter, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0
  caption:
    fontFamily: "DM Sans, Inter, sans-serif"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 0
  caption-uppercase:
    fontFamily: "DM Sans, Inter, sans-serif"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: 1.2px
  button:
    fontFamily: "DM Sans, Inter, sans-serif"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1
    letterSpacing: 0
  nav-link:
    fontFamily: "DM Sans, Inter, sans-serif"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 0

rounded:
  xs: 4px
  sm: 6px
  md: 8px
  lg: 12px
  xl: 16px
  pill: 9999px
  full: 9999px

spacing:
  xxs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  xxl: 48px
  section: 96px
---

## Overview

Miro.com's visual atmosphere is the **infinite-canvas metaphor** translated to a marketing site. The base is a **pure-white canvas** holding deep-navy ink type, and the brand voltage lives in **sticky-note-style feature surfaces** in soft yellow, blue, pink, and green. The system reads as crisp and unornamented at the section level, with energy concentrated in the saturated surfaces, hand-drawn-feel accents (marker scribbles, arrow doodles), and confident block headlines.

Type voice runs **Macan** (Miro's licensed display face) with a geometric-sans fallback (DM Sans or Inter at weight 700). Display sizes use negative letter-spacing and confident weight — never delicate. Body type drops back to DM Sans / Inter at weight 400.

Component voltage comes from **sticky-note feature cards** — saturated single-color surfaces that read like physical Post-its on the infinite canvas. Cards have moderate radius (`{rounded.lg}` — 12px), the canvas stays unornamented (no shadows), and the colored surfaces do all the work.

**Key Characteristics:**

- Pure white canvas (`{colors.canvas}` — #ffffff). No tint. The cleanliness IS the canvas metaphor.
- Primary CTAs remain **Journey AI orange** (`#E8642A`) across all themes — this is the JourneyAI site rendered in a Miro-flavored skin. Yellow lives here as a sticky-note surface, not as the primary button.
- 4-color sticky-note palette: `{colors.brand-yellow}`, `{colors.brand-blue}`, `{colors.brand-pink}`, `{colors.brand-green}`. Each surface gets a confident block headline.
- Bold geometric headlines in `{typography.display-xl}` (64px / 700). Negative letter-spacing throughout.
- Border radius is medium-soft: `{rounded.md}` (8px) for buttons + inputs, `{rounded.lg}` (12px) for cards, `{rounded.xl}` (16px) for feature surfaces.
- No shadows anywhere. The system uses flat color and hairlines for separation.
- Section rhythm `{spacing.section}` (96px) between major bands.

## Colors

### Brand & Accent

- **Primary** (`{colors.primary}` — #050038): All primary text + dark CTA variants. Deep desaturated navy.
- **Brand Yellow** (`{colors.brand-yellow}` — #ffd02f): Sticky-note feature surface and the source of the system's surface-card / surface-strong tints. **Not used as the primary CTA** in Journey AI's adaptation — `--primary` stays Journey AI orange (`#E8642A`) for cross-theme brand consistency.
- **Brand Blue** (`{colors.brand-blue}` — #4262ff): Secondary feature card surface. Saturated cobalt.
- **Brand Pink** (`{colors.brand-pink}` — #ff5ca8): Feature card surface for community / brand pages.
- **Brand Green** (`{colors.brand-green}` — #52c8a3): Feature card surface for product/operations pages.
- **Brand Purple** (`{colors.brand-purple}` — #a86bff): Accent for AI/agent-related surfaces.
- **Brand Coral** (`{colors.brand-coral}` — #ff7a5c): Accent for highlights.

### Surface

- **Canvas** (`{colors.canvas}` — #ffffff): The default page floor. Pure white.
- **Surface Soft** (`{colors.surface-soft}` — #f6f5fb): Footer and CTA band. Cool tinted lavender-white.
- **Surface Card** (`{colors.surface-card}` — #fffae0): Soft yellow tint for secondary cards.
- **Surface Strong** (`{colors.surface-strong}` — #fff3a8): Stronger yellow for emphasis bands.
- **Surface Dark** (`{colors.surface-dark}` — #050038): Deep navy for rare dark sections.
- **Hairline** (`{colors.hairline}` — #e4e4eb): 1px borders.

### Text

- **Ink** (`{colors.ink}` — #050038): Headlines and primary text.
- **Body** (`{colors.body}` — #3d3a4f): Default running-text.
- **Muted** (`{colors.muted}` — #5b5872): Sub-headings, breadcrumbs.

## Typography

### Font Family

Macan (Miro's licensed face) for display, DM Sans or Inter for body. Fallback stack: `"Macan", "DM Sans", Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`.

### Principles

Display weight is 700 (confident, never delicate). Negative letter-spacing on display sizes. Body weight 400 with normal tracking. The display-vs-body weight split is the system contract — never mix them.

## Layout

- **Base unit:** 4px.
- **Section padding:** `{spacing.section}` (96px).
- **Max content width:** ~1280px.

## Elevation & Depth

| Level         | Treatment                                  | Use                            |
| ------------- | ------------------------------------------ | ------------------------------ |
| Flat          | No shadow, no border                       | Body sections, hero, top nav   |
| Hairline      | 1px `{colors.hairline}` border             | Inputs, secondary content cards |
| Sticky-note   | Saturated brand fill — no shadow           | Feature cards                  |

No shadows. The system depends on saturated color against pure white for depth.

## Components

### Buttons

**`button-primary`** — Journey AI orange (`#E8642A`) with dark ink text, padding 14px × 24px, height 48px, rounded `{rounded.md}` (8px). The brand orange is preserved across all Journey AI themes so visitors recognise the CTA regardless of which theme they're viewing.

**`button-secondary`** — Background `{colors.canvas}` (white), text `{colors.ink}`, 1.5px ink border.

**`button-on-dark`** — Used on the deep-navy CTA band. Background Journey AI orange, text dark ink.

### Cards

**`feature-card-yellow`** / **`feature-card-blue`** / **`feature-card-pink`** / **`feature-card-green`** — Saturated sticky-note feature surfaces. Background varies; rounded `{rounded.xl}` (16px); padding `{spacing.xl}` (32px). Text color flips: ink on yellow/green (light surfaces), white on blue/pink (saturated surfaces).

### Inputs

**`text-input`** — Background `{colors.canvas}`, text `{colors.ink}`, rounded `{rounded.md}` (8px), padding 12px × 16px, height 44px. 1.5px hairline border, focuses to ink.

### Footer

**`footer`** — Soft lavender-white background `{colors.surface-soft}`, text `{colors.body}`, padding 80px. 4-column link list.

## Do's and Don'ts

### Do

- Anchor every page on pure white canvas (`{colors.canvas}` — #ffffff). No tint.
- Keep the primary CTA as Journey AI orange — brand recognition is consistent across themes.
- Use confident bold display weight (700) with negative letter-spacing.
- Cycle sticky-note feature surfaces: yellow → blue → pink → green.
- Keep the canvas unornamented — the energy is in the colored surfaces, not the background.

### Don't

- Don't tint the canvas. Pure white is the contract.
- Don't add shadows.
- Don't drop the display weight below 700.
- Don't replace the Journey AI orange CTA with any other color, including the Miro yellow surface tone.

## Responsive Behavior

| Name    | Width       | Key Changes                                                    |
| ------- | ----------- | -------------------------------------------------------------- |
| Mobile  | < 768px     | Hamburger nav; hero h1 64→34px; feature grids 1-up             |
| Tablet  | 768–1024px  | Feature cards 2-up                                              |
| Desktop | 1024–1440px | Full top-nav; 3-up feature cards                                |
| Wide    | > 1440px    | Max content 1280px, more breathing room                         |

## Known Gaps

- Macan is licensed to Miro and not available as a public web font; DM Sans (Google Fonts) at weight 700 is the closest substitute.
- Marker-scribble and arrow-doodle accent illustrations are commissioned assets, not system tokens.
- The actual Miro product (infinite-canvas board, sticky notes, frames) shares tokens with the marketing site but adds product-specific components that are out of scope here.
- This `DESIGN.miro.md` was authored manually (the `npx getdesign@latest add miro` install was blocked by the local agent classifier); refine when the canonical token set is available.
