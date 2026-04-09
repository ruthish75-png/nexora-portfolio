# Design Brief — NEXORA

**Purpose**: Premium freelance portfolio website converting SMB owners into paying clients. Cinematic luxury aesthetic (Apple/Tesla energy) with affordable positioning.

**Tone**: Refined maximalism — bold gold on pure black, glassmorphism + soft neumorphism, cinematic micro-interactions. Every surface has intention.

**Differentiation**: Gold glow effects on text & buttons, liquid animated gradients, 3D tilt on cards, smooth scroll-triggered animations, WhatsApp CTA as primary conversion lever.

## Palette

| Token | OKLCH | Hex | Role |
| --- | --- | --- | --- |
| `--background` | `0.05 0 0` | #000000 | Pure black page background |
| `--card` | `0.12 0 0` | #1a1a1a | Dark grey surfaces, elevated zones |
| `--primary` | `0.68 0.22 47` | #FFD700 | Saturated gold, primary CTA, accents |
| `--secondary` | `0.52 0.18 47` | #C9A227 | Dark gold, hover states, depth |
| `--foreground` | `0.97 0 0` | #F7F7F7 | White text, primary text |
| `--muted` | `0.3 0 0` | #4d4d4d | Muted text, secondary labels |
| `--border` | `0.22 0 0` | #383838 | Borders, dividers |
| `--accent` | `0.68 0.22 47` | #FFD700 | Gold accents, highlights |

## Typography

| Tier | Font | Size | Weight | Tracking | Use |
| --- | --- | --- | --- | --- | --- |
| Hero | Space Grotesk | 5xl–7xl | 700 | tight | "NEXORA", main headline |
| H1 | Space Grotesk | 3xl–5xl | 700 | tight | Section headings |
| H2 | Space Grotesk | 2xl–3xl | 600 | normal | Subheadings |
| Body | Plus Jakarta Sans | base–lg | 400 | normal | Paragraphs, descriptions |
| Label | Plus Jakarta Sans | sm | 600 | widest | Uppercase badges, CTAs |
| Code | JetBrains Mono | sm | 400 | normal | Technical content |

## Structural Zones

| Zone | Background | Border | Effect | Role |
| --- | --- | --- | --- | --- |
| Header/Nav | `0.1 0 0` + blur | `0.22 0 0` | Glassmorphism, sticky | Navigation, logo |
| Hero | `0.05 0 0` + gradient | None | Liquid animated gradient, particles | Brand intro, main CTA |
| Section BG | `0.05 0 0` | None | Alternating: solid or subtle texture | Content container |
| Card | `0.12 0 0` | `0.22 0 0` 1px | Soft neumorphism, hover lift | Service items, portfolio |
| Button Primary | Gold gradient | Gold glow | Glow shadow, hover scale | Main actions, WhatsApp |
| Button Secondary | `0.22 0 0` + border | Gold 1px | Minimal, hover invert | Secondary actions |
| Footer | `0.1 0 0` | `0.22 0 0` top | Glassmorphism | Contact, links, credits |

## Component Patterns

**Buttons**: Primary (gold gradient + glow, text scale on hover), Secondary (dark with gold border, invert on hover), Ghost (text-only, hover gold).

**Cards**: Minimal radius (8px), soft shadow, hover: lift + scale (1.02), gold accent border on focus.

**Inputs**: `0.18 0 0` bg, gold border on focus, placeholder muted text, smooth transition.

**Navbar**: Sticky, glass effect (`blur(12px)` + `0.1 0 0 / 0.1`), minimal padding, logo left, nav items right, accent line under active.

**Portfolio Grid**: 3-col grid (md: 2, sm: 1), cards hover zoom + overlay, live demo button overlays on image.

## Motion & Animation

| Animation | Duration | Easing | Trigger | Effect |
| --- | --- | --- | --- | --- |
| Scroll fade-in | 0.6s | ease-out | Intersection | Element slides up, opacity 0→1 |
| Gold glow pulse | 2s | ease-in-out | Page load | Button shadow pulses (1→0.7→1) |
| Card tilt | 300ms | ease-out | Hover | 3D perspective shift (max 5°) |
| Float | 3s | ease-in-out | Continuous | Y-axis movement ±10px |
| Shimmer | 3s | linear | Hover | Background slide left→right |

## Spacing & Rhythm

- **Gutters**: 1rem (sm), 2rem (md), 3rem (lg), 4rem (xl)
- **Section padding**: `py-16 md:py-20 lg:py-24`
- **Card padding**: `p-6 md:p-8`
- **Gap (grid/flex)**: 1.5rem–2rem
- **Type hierarchy**: Headings +0.5rem margin-bottom, body +0.25rem, labels +0.75rem tracking

## Constraints

1. **No rainbow palettes**: Gold + black + white. No secondary colors mixing.
2. **No bounce animations**: All motion is smooth, premium (ease-out, ease-in-out).
3. **No generic shadows**: Use glow effects (gold) + elevated (dark shadow + gold tint).
4. **Icons**: 24px–32px, gold on hover, consistent stroke weight (2px).
5. **Images**: Hero background (animated liquid gradient), portfolio grid (clean, no over-saturation).

## Signature Detail

**Gold glow text + animated particles on hero**: Primary headline glows with `text-shadow` + particles float across background. Combines cinematic luxury (Apple) + premium tech (Tesla) + conversion focus (WhatsApp CTA prominent).

