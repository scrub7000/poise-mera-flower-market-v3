# Poise Mera — Design System (concept)

## How it was made
Built with the **UI/UX Pro Max** skill (`search.py --design-system` plus `color`, `typography` and `style` domain searches).

| Search | Result | Used? |
|---|---|---|
| Design system, "florist flower shop premium editorial vibrant" | Brutalism style, funnel pattern | **Rejected.** Harsh and anti-decorative, which is wrong for a premium florist. |
| Design system, "luxury florist boutique" | Organic Biophilic style; florist palette (green + floral pink) | Organic shapes used as **accents** (arches, petal frames, sprigs) |
| Style, "editorial magazine organic" | Editorial Grid / Magazine | **Main layout**: asymmetric grid, big serif headings, large imagery |
| Colour, "floral botanical vibrant" | Florist/Plant Shop palette: `#15803D` green + `#EC4899` pink | Starting point; deepened to a richer botanical green and a less candy-like rose |
| Typography, "elegant editorial expressive serif" | Classic Elegant: Playfair Display + Inter | **Used** |

## Brand research limits
Poise Mera's logo, brand colours, photography and social posts **could not be inspected**. Facebook returned only page titles, the Instagram handle could not be confirmed and Tripadvisor blocked access. So:
- The logo is **not** recreated. The name is set in plain text until the official file is supplied (`business.logo` in `js/data.js`).
- The palette below is a **proposal**. Once Poise Mera's logo colours are known, put them in `--rose` / `--forest` in `css/styles.css` and recheck contrast.

## Concept: "A market in bloom"
A deep botanical green and warm cream base, so the bloom colours can be loud without clashing. Each colour story (rose, marigold, lilac, coral, ivory) gets a soft tint for backgrounds and a deep shade for text.

## Tokens (in `css/styles.css` `:root`)
| Token | Hex | Role |
|---|---|---|
| `--cream` | #FBF5EC | Page background |
| `--ivory` | #FFFDF8 | Cards, text on dark |
| `--ink` | #1E2A22 | Body text, footer |
| `--ink-soft` | #4A5A4F | Secondary text (6.8:1 on cream) |
| `--forest` | #1F4D36 | Brand green, About section, menu |
| `--rose` | #B8235A | Primary CTA, accents, focus ring on light |
| `--peony` | #E86A92 | Decorative, large text on green |
| `--marigold` | #F2A93B | Highlights, focus ring on dark |
| `--lilac` / `--coral` | #B9A6E0 / #F07A5A | Collection colours |
| Soft tints | `--blush`, `--marigold-soft`, `--lilac-soft`, `--coral-soft` | Card and panel backgrounds |

**Type:** Playfair Display (500/700, italic for emphasis) for headings; Inter (400/500/600) for body. Base size 16px, line-height 1.6, fluid `clamp()` scale.

**Shape:** arches (`--arch`), circles and petal frames for images; 22–36px radii; pill buttons at least 44–48px tall.

**Motion:** 180ms for small UI changes, 320ms for medium transitions, 700ms for reveals, all with `cubic-bezier(.22,1,.36,1)`. Hero lines stagger in; images rise; the badge rotates slowly. All of it switches off under `prefers-reduced-motion: reduce`.

## Anti-patterns avoided (from the skill)
Emoji as icons (inline SVG is used instead), poor imagery, invisible focus, hover-only interactions and motion without a reduced-motion fallback.
