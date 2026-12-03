# Brand Guidelines v1.0

Source of truth for the look and voice of Brandan Pratt's portfolio. The tokens live in `app/globals.css`; this file explains them. If the two disagree, update both.

## Quick reference

- **Style:** Swiss editorial. Light page, black type, one blue accent, a 12-column grid, rules instead of boxes.
- **Fonts:** Space Grotesk for headings and numbers, Archivo for everything else. Geist Mono only for code.
- **Accent:** blue `#2563EB`, used for primary buttons, links on hover and the current nav item. Nothing else is coloured.
- **Corners:** 2–4px. No pills.

## 1. Colour

Every text colour below passes WCAG AA (4.5:1) on the page background.

| Token | Hex | Use | Contrast on `canvas` |
|---|---|---|---|
| `canvas` | #FAFAFA | Page background | |
| `canvas-2` | #F4F4F5 | Quiet fills (image placeholders, user chat bubbles) | |
| `surface` | #FFFFFF | Panels, inputs, dialogs | |
| `rule` | #E4E4E7 | Hairlines and borders | |
| `fg` | #09090B | Headings, strong text, section top rules | 19.1:1 |
| `fg-muted` | #3F3F46 | Body text | 10.0:1 |
| `fg-subtle` | #52525B | Labels, captions, metadata | 7.4:1 |
| `accent` | #2563EB | Primary button fill, hover state, active nav underline | 4.9:1 |
| `accent-strong` | #1D4ED8 | Primary button hover | 6.4:1 |
| `on-accent` | #FFFFFF | Text on `accent` | 5.2:1 on accent |

Tokens are layered: primitives (`--p-zinc-50` …) feed semantic tokens (`--color-canvas` …), which feed component values (`--button-radius`, `--button-height`). Components use semantic tokens only, never hex values. The one exception is `app/lib/og.tsx`, which can't read CSS variables and repeats the hex values.

## 2. Typography

| Element | Font | Weight | Size (desktop / mobile) | Line height |
|---|---|---|---|---|
| Hero H1 | Space Grotesk | 500 | 96px / 44px (fluid) | 1.02 |
| Page H1 | Space Grotesk | 500 | 72px / 48px | 1.1 |
| H2 | Space Grotesk | 500 | 48px / 30px | 1.15 |
| H3 | Space Grotesk | 500 | 24px / 20px | 1.3 |
| Body | Archivo | 400 | 18px / 16px | 1.6 |
| Small | Archivo | 400 | 14px | 1.5 |
| Label (`eyebrow`) | Space Grotesk | 500 | 13px, caps, +0.06em | 1.4 |

Headings use tight tracking (−0.02 to −0.035em) and `text-wrap: balance`. No italics for emphasis, no gradient text.

## 3. Logo

The mark is a "BP" monogram drawn as SVG strokes in a solid square (`app/components/ui/Monogram.tsx`).

- **Colours:** `fg` square with `canvas` strokes. No other colourways.
- **Minimum size:** 24px.
- **Clear space:** half the mark's width on every side.
- **Don't:** stretch it, add effects or shadows, set the letters in a font instead of the paths, or put it on a photo.

## 4. Layout

- 12-column grid inside `container-page` (max 80rem, 20px / 40px side padding).
- A section opens with a 1px `fg` rule. The label sits in columns 1–3 and the heading and intro in columns 4–12.
- Group items with thin `rule` lines and space. Use a bordered `panel` only for interactive areas (the assistant prompt, forms).
- Minimum tap target 44px (`--button-height`).

## 5. Voice and tone

Brandan writes as himself, in the first person, to hiring managers and small-business clients.

| Trait | We are | We are not |
|---|---|---|
| Direct | Say what was built, for whom, with what | Vague abstract nouns in place of the actual work |
| Specific | Real numbers from the data files | Invented metrics or testimonials |
| Calm | Plain claims, one per sentence | Hype, exclamation marks, superlatives about quality |
| Helpful | Explain tradeoffs and next steps | Jargon without context |

| Context | Tone | Example |
|---|---|---|
| Hero | Plain statement | "Brandan Pratt builds reliable software for the web." |
| Section intros | One useful sentence | "Recent web applications, internal platforms and data systems." |
| Buttons | Verb first, short | "See my work", "Get in touch" |
| Errors | Say what happened and the way out | "The assistant is unavailable right now. You can still book a call." |

Rules: one label per action across the site (contact is always "Get in touch"). No em dash chains, no three-item lists used for rhythm, no unverifiable numbers. Check copy with SlopMonster (`python3 ~/.claude/skills/slopmonster/tools/deslop.py`).

## 6. Imagery and icons

- **Project images:** real screenshots, anchored top-left, 1px `rule` border, 2px corners. A project with no screenshot shows its stack as plain text on `canvas-2`.
- **Icons:** one line style, 1.5px stroke, square caps. An icon sits beside a text label unless the platform already teaches it (close, menu, send).
- **Not used:** 3D scenes, glows, blurred blobs, background gradients, emoji, stock photos, coloured technology logos.
