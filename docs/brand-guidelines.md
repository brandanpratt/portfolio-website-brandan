# Brand Guidelines v2.0

Source of truth for the look and voice of Brandan Pratt's portfolio. The tokens live in `app/globals.css`; this file explains them. If the two disagree, update both.

## Quick reference

- **Style:** dark, quiet, single page. A sticky intro column on the left and scrolling content on the right (layout inspired by brittanychiang.com).
- **Font:** Inter for everything. Geist Mono only for code and the 404 label.
- **Accent:** Bahamian gold `#FCD34D`, used for links on hover, tech pills, list markers and the chat. Nothing else is coloured.
- **Motion:** small and functional: nav lines grow, arrows nudge, cards lift, a faint gold cursor spotlight on large screens. All of it is off under `prefers-reduced-motion`.

## 1. Colour

| Token | Value | Use |
|---|---|---|
| `canvas` | #0B1424 | Page background |
| `canvas-2` | #111C30 | Panels, forms, chat drawer, image placeholders |
| `surface` | slate-800 at 50% | Card hover backdrop |
| `rule` | #1E293B | Hairlines, borders, user chat bubbles |
| `fg` | #E2E8F0 | Headings, names, emphasised words in prose |
| `fg-muted` | #94A3B8 | Body text |
| `fg-subtle` | #64748B | Dates, metadata, inactive nav |
| `accent` | #FCD34D | Hover state, pills, markers, "Ask my AI" link |
| `accent-strong` | #FDE68A | Accent hover, inline code |
| `on-accent` | #0B1424 | Text on a gold fill |

Tokens are layered: primitives (`--p-navy-950` …) feed semantic tokens (`--color-canvas` …). Components use semantic tokens only. The one exception is `app/lib/og.tsx`, which can't read CSS variables and repeats the hex values.

## 2. Typography

| Element | Size | Weight |
|---|---|---|
| Name / page H1 | 48px (36px mobile) | 700, tight tracking |
| Role line | 20px | 500 |
| Card title | 16px | 500 |
| Body | 16px, line-height 1.625 | 400 |
| Card body | 14px | 400 |
| Section label (`eyebrow`) | 12px, caps, +0.1em | 700 |
| Dates | 12px, caps | 600 |

## 3. Layout and components

- **Home:** `max-w-screen-xl`. On `lg` the intro column is 48% wide and sticky; content is 52%. Sections are About, Experience, Projects, Writing, each with an id the side nav tracks.
- **Mobile:** single column, each section gets a sticky blurred label bar.
- **Card** (`app/components/home/Card.tsx`): 8-column grid, aside (date or thumbnail) in 2, body in 6. On hover the card gets a `surface` backdrop, the title turns gold, the arrow nudges, and sibling cards fade to 50%.
- **Pill:** `pill` utility, gold text on 10% gold, fully rounded. Use only for technologies and topics.
- **Inner pages** use `SubpageShell`: gold back link, H1, intro, content.
- **Arrows:** ↗ for links that leave the site, → for links within it.

## 4. Voice and tone

Brandan writes as himself, in the first person, to hiring managers and small-business clients.

| Trait | We are | We are not |
|---|---|---|
| Direct | Say what was built, for whom, with what | Vague abstract nouns in place of the actual work |
| Specific | Real numbers from the data files | Invented metrics or testimonials |
| Calm | Plain claims, one per sentence | Hype, exclamation marks, superlatives about quality |
| Helpful | Explain tradeoffs and next steps | Jargon without context |

| Context | Tone | Example |
|---|---|---|
| Intro tagline | Plain statement | "I build reliable web applications, APIs and national digital services." |
| Links | Short, title case under lists | "View Full Résumé", "View Full Project Archive" |
| Errors | Say what happened and the way out | "The assistant is unavailable right now. You can still book a call." |

Rules: one label per action across the site. No em dash chains, no three-item lists used for rhythm, no unverifiable numbers. Check copy with SlopMonster (`python3 ~/.claude/skills/slopmonster/tools/deslop.py`).

## 5. Imagery and icons

- **Project images:** real screenshots, anchored top-left. Thumbnails have a faint 2px border that brightens on hover; full images sit in a 1px `rule` ring with 6px corners. A project with no screenshot shows its category on `canvas-2`.
- **Icons:** brand marks for socials (filled), arrows from one set (`app/components/ui/Icons.tsx`).
- **Not used:** pulsing "live" dots, 3D scenes, blurred blobs, emoji, stock photos, coloured technology logos.
