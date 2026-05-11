# Journey AI — Brand

A boutique CRM and lifecycle consultancy by Salomé Gozalishvili. Domain: playerjourneyai.com.

## Visual language

Adapted from Clay's design system (see [DESIGN.md](DESIGN.md)) — warm cream canvas, generous radii (24px+), restrained colour with one strong brand accent. Confident not playful. Boutique not corporate. Print-like type rhythm.

**Where this site diverges from Clay's source aesthetic:**

- **No** claymation 3D illustrations or hot-pink/teal/lavender feature cards. Journey AI is a single-author consultancy, not a B2B SaaS — the bright multi-colour Clay surfaces would feel off-brand.
- **One** brand accent only: orange `#E8642A`. Used for primary CTAs, focus rings, and small accent moments. Not used as a full card surface.
- **Dark hero** sections (brief requirement) — the brief says hero is dark; the rest of the site is on warm cream.

## Colour

| Token                    | Light                                                       | Dark (hero)                                                     | Source                                            |
| ------------------------ | ----------------------------------------------------------- | --------------------------------------------------------------- | ------------------------------------------------- |
| `--background`           | `oklch(0.99 0.018 90)` — warm near-white                    | `oklch(0.18 0.014 200)` — deep warm charcoal                    | Clay canvas `#fffaf0` / surface-dark `#0a1a1a`    |
| `--foreground`           | `oklch(0.16 0 0)` — near-black ink                          | `oklch(0.985 0.005 80)` — warm near-white                       | Clay ink                                          |
| `--primary`              | `oklch(0.665 0.184 39.5)` — **`#E8642A` Journey AI orange** | `oklch(0.72 0.18 42)` — brighter orange for AA contrast on dark | Journey AI brand                                  |
| `--secondary` / `--card` | warm cream surface ladder                                   | dark elevated surfaces                                          | Clay surface-soft / surface-card / surface-strong |
| `--muted-foreground`     | `oklch(0.55 0 0)`                                           | `oklch(0.7 0.01 80)`                                            | Clay muted                                        |
| `--border`               | `oklch(0.91 0 0)`                                           | `1px solid white at 10% alpha`                                  | Clay hairline                                     |

Full token set lives in [app/globals.css](app/globals.css) under `:root` (light) and `.dark` (hero-scoped).

**Don't** introduce a second brand colour. If you reach for one, you don't need a colour — you need typography hierarchy or spacing.

## Typography

Two layers of CSS variables here, kept distinct on purpose so they don't self-reference:

| Layer                         | Variable                                                   | Source                                                      |
| ----------------------------- | ---------------------------------------------------------- | ----------------------------------------------------------- |
| `next/font` (set on `<html>`) | `--font-inter`, `--font-fraunces`, `--font-jetbrains-mono` | `app/layout.tsx`                                            |
| Tailwind/shadcn theme tokens  | `--font-sans`, `--font-display`, `--font-mono`             | `app/globals.css` `@theme inline` (maps to the layer above) |

In components, use Tailwind utilities — `font-sans` / `font-display` / `font-mono`. Never reference the `next/font` raw variables directly.

- **Display:** Fraunces (h1, h2). Variable axis `opsz` for optical sizing.
- **Body:** Inter. Default for `body`, applied via `html { @apply font-sans }`.
- **Mono:** JetBrains Mono. Reserved for code / metric callouts — not used in marketing copy.

Hierarchy:

| Use            | Class                                                                                    |
| -------------- | ---------------------------------------------------------------------------------------- |
| Page h1        | `font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight` |
| Section h2     | `font-display text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight`             |
| Sub-heading h3 | `text-xl md:text-2xl font-semibold` (Inter, not Fraunces)                                |
| Body           | default Inter, `text-base md:text-lg` for long-form                                      |
| Eyebrow / tag  | `text-xs font-medium tracking-widest uppercase text-muted-foreground`                    |

## Radius

`--radius: 1.5rem` (24px) — Clay's `xl`. Cards, buttons, modals all inherit. The shadcn radius scale derives from this:

- `radius-sm` = 0.6rem (9.6px)
- `radius-md` = 0.825rem (13.2px)
- `radius-lg` = 1.05rem (16.8px)
- `radius-xl` = 1.5rem (24px) — default for cards
- `radius-2xl` = 1.95rem (31.2px)

## Tone

Direct, expert, confident. First person ("I"). British English throughout — `personalise`, `organisation`, `programme`. No corporate "we". No fluff. No filler. Speaks to senior CRM and growth leaders.

Salomé's actual voice patterns (from the brief):

- Diagnostic, never sympathetic: "Your CRM is running. Retention is not moving. You do not know why."
- Names the gap, names the fix: "The gap is almost never execution. The gap is strategy."
- Honest about fit: "I am not the right fit if…"

When generating new copy (alt text, error states, microcopy) match this voice.

## Don't

- Generic agency stock imagery
- Soft pastel gradients
- Curved sans display fonts (Poppins, Nunito, Quicksand, etc.)
- "We" voice — this is a one-person consultancy
- More than one brand colour
- Hard offset shadows (early plan called for `6px 6px 0`; Clay actually uses flat surfaces — don't introduce shadow box style without reading [DESIGN.md](DESIGN.md))
- Decorative emoji in marketing copy

## Do

- One real photo of Salomé from GDC 2026 on About (when supplied)
- Generous whitespace, `py-24` per section
- Plain text > illustration
- Mobile-first: every page must work at 375px first; desktop is a refinement
