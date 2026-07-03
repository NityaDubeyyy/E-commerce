# RisePiks — Design Documentation

This document captures the visual language of the RisePiks marketing site (Next.js 16 / React 19 / CSS Modules + Tailwind v4). It's derived directly from the codebase — `src/app/globals.css`, `src/app/*/page.module.css`, and `src/components/**`.

Companion file: [`design-system.html`](./design-system.html) is a static, browsable style guide that renders every token and component described below.

---

## 1. Theme Overview

RisePiks is a dark-mode-first AI product-photography SaaS site. The dominant palette is a **near-black forest green** (not pure black), punched through with a **neon/lime accent** for CTAs, highlights, and interactive states. A handful of sections invert to **white** or a **warm cream** to create rhythm and contrast as the user scrolls.

There isn't a single flat background — nearly every section uses a *slightly different* shade of dark green, so panels read as distinct "rooms" while staying in the same family. Cards sit one shade darker/lighter than their parent section to create depth without borders doing all the work.

**In one sentence:** confident, editorial dark-green SaaS design with a lime-neon accent, pill-shaped controls, big soft-eased motion, and bento-style card grids.

---

## 2. Color System

### 2.1 Core theme tokens (`globals.css` `@theme`)
| Token | Value | Usage |
|---|---|---|
| `--color-primary-lime` | `#D1EF70` | Button/component library accent (shadcn-style `Button`, `Input` focus ring) |
| `--color-primary-purple` | `#6266F0` | Reserved secondary accent (defined, lightly used) |
| `--color-muted-foreground` | `#aebcb6` | Muted body text on dark backgrounds |
| `--background` / `--foreground` | `#ffffff` / `#000000` | Base document colors |

### 2.2 Dark green background family
The site cycles through these near-black greens depending on section "depth":

| Hex | Role |
|---|---|
| `#142e23` | **Primary surface** — hero, footer, CTA band, navbar hover, blog/mockup page shell |
| `#030d08` | **Deepest surface** — WhyChooseUs, HowItWorks, FAQ (feature-heavy sections) |
| `#0d281f` | Testimonials section |
| `#1a3626` | Pricing section / CTA inner container |
| `#07150e` / `#05150f` / `#051611` | Card backgrounds one step lighter than deepest surface |
| `#0a2217` | Inset "visual" panels inside HowItWorks cards |
| `#020b08` | Form control backgrounds (Input/Select) |
| `#0d221a` | Blog post cards |
| `#152f26` | Testimonial sidebar person cards |

### 2.3 Accent / lime family
There are **three limes**, used semi-interchangeably by section — worth normalizing if consolidating the system:

| Hex | Name used in code | Where |
|---|---|---|
| `#D1EF70` | `primary-lime` | shadcn `Button`, `Input`/`Select` focus rings, badge gradient |
| `#d9f308` | "Exact Lime" | Hero primary CTA, footer logo/links/CTA, navbar buy-now hover |
| `#c6ff00` | Neon lime | WhyChooseUs / HowItWorks / FAQ / pricing badge / blog — the dominant accent in feature sections |

Secondary accent: **`#00ffd5`** (cyan/teal) — used specifically on the Pricing page for card borders, checkmarks, and the "Popular" badge gradient (`#00ffd5 → #d1ef70`).

### 2.4 Light / inverted sections
| Hex | Role |
|---|---|
| `#ffffff` | Logo marquee, WorkShowcase, WorksSection, mockup page — "breather" white sections between dark blocks |
| `#eff6e0` | Warm cream — testimonial quote card + active sidebar state (the one place a light *card* sits inside a dark section) |

### 2.5 Text colors
- **On dark:** `#ffffff` primary, with a family of muted sage/grey-greens for secondary text: `#aebcb6`, `#8fa198`, `#8fa39b`, `#a4bba8`, `#8da392` (all interchangeable "muted body on dark green" — pick one per new component: `#8fa198` is the most common).
- **On light:** `#111111` / `#121212` / `#000000` primary, `#616161` / `#666666` secondary, `#0d281f` / `#020b08` for dark-on-cream contexts.
- **Gradient text:** two gradients appear for special emphasis — `linear-gradient(135deg, #ff4e50, #f9d423)` (`.flagship-text-gradient`, warm) and `linear-gradient(135deg, #4f46e5, #a855f7, #ec4899)` (`.gradient-text`, indigo→pink, used on the `/mockup` page).

---

## 3. Typography

- **Single typeface:** Instrument Sans (Google Font), loaded via `next/font/google` and mapped to the CSS variable `--font-geist-sans`. A global rule in `globals.css` forces it onto *every* element (`*, body, h1...li { font-family: var(--font-geist-sans) !important; }`), so no other font can leak in even if a module references one.
- **Weight normalization:** a second global override caps heading/button/badge/price weights at **600**, even though individual CSS modules often *declare* 700–900. Treat 600 as the true max rendered weight for anything matching `title`, `Title`, `price`, `badge`, `heading`, `btn`, `Button`, `strong`, `b`, or any `h1–h6`.
- **Italic accent font:** `titleItalic` classes reference `--font-playfair-display` (a serif), which is **not actually loaded** anywhere in `layout.tsx` — it silently falls back to `Georgia, serif`. If Playfair Display is desired, it needs to be added as a `next/font/google` import.
- **Fluid scale:** nearly all large headlines use `clamp()` instead of fixed breakpoints, e.g. hero title `clamp(3.5rem, 5vw, 5rem)`, section headlines `clamp(2.3rem–2.5rem, 4.5–6vw, 3.8–4.5rem)`.
- **Letter-spacing:** large headlines are consistently tight/negative: `-0.02em` to `-0.05em`. Small uppercase labels go the opposite direction: `+0.08em` to `+0.15em` tracking.
- **Eyebrow/label pattern:** every dark feature section (WhyChooseUs, HowItWorks, FAQ) uses the same label formula — small uppercase lime text, bold, wide tracking, preceded (and sometimes followed) by a short horizontal accent line (`::before`/`::after`, 2px tall, lime).

### Type scale reference
| Role | Size | Weight (rendered) | Tracking |
|---|---|---|---|
| Hero H1 | `clamp(3.5rem, 5vw, 5rem)` | 600 | -0.02 → -0.05em |
| Section H2 | `clamp(2.3–2.5rem, 4.5–6vw, 3.8–4.5rem)` | 600 | -0.03 to -0.04em |
| Card title | `1.5–2rem` | 600 | -0.02em |
| Body / subheadline | `1–1.25rem` | 400 | normal |
| Small / meta | `0.75–0.85rem` | 600–700 | +0.08–0.15em, uppercase |

---

## 4. Layout & Grid

- **Content width:** most sections cap at `max-width: 1200px`; a few wide showcase/footer sections use `1400px`. All are horizontally centered with side padding (`1.5–2rem`).
- **Section rhythm:** vertical padding is generous and consistent — `6rem–8rem` top/bottom on desktop, collapsing to `4–6rem` under `900px`.
- **Alternating tone:** the homepage strictly alternates dark → light → dark as you scroll (Hero[dark] → LogoMarquee[white] → WorkShowcase[white] → WhyChooseUs[deepest dark] → HowItWorks[deepest dark] → Testimonials[dark] → WorksSection[white] → FAQ[deepest dark] → CTA[dark] → Footer[dark]). This alternation is the primary structural rhythm of the whole page.
- **Grid patterns used repeatedly:**
  - **Bento 3-column card grid** (WhyChooseUs, HowItWorks, Pricing) — `repeat(3, 1fr)` → 2 col at `1024px` → 1 col at `768px`.
  - **Asymmetric split** — FAQ uses `1.1fr 1.5fr` (sticky intro column + accordion); Testimonials uses `260px 1fr 360px` (sidebar / portrait / quote).
  - **Header grid** — WhyChooseUs header is a 2-column `1fr 1fr` grid (headline left, description right, bottom-aligned).
- **Hero image grid:** a bespoke absolutely-positioned "valley" layout (`page.module.css` `.pos1`–`.pos10`) — 5 columns of 200×200px images arranged so outer columns sit high and the center column sits low, creating an arc. Two images per column are staggered vertically; the topmost of the outer pair fades via `mask-image` gradient. This is hidden entirely below `768px`.

---

## 5. Shape Language (border-radius scale)

| Radius | Used for |
|---|---|
| `9999px` / `100px` (pill) | All primary buttons, nav pill, badges, pricing "Popular" badge, footer social icons, tags/pills |
| `32px` | Major content cards (WhyChooseUs/HowItWorks/Pricing cards, shadcn `Card`, hero grid images container corners on some blocks) |
| `20–28px` | Medium cards, quote card, mobile nav sheet, testimonial portrait, FAQ support card |
| `14–16px` | Small cards, buttons-in-cards, kanban/file badges, accordion items |
| `6–12px` | Form inputs, small icon buttons, badges |
| `50%` (circle) | Avatars, logo mark, hamburger toggle, icon-in-button circles, social icons |

Buttons and navigation are almost always **fully pill-shaped**; cards are **32px rounded rectangles**; nothing in the system uses sharp (0px) corners except the section backgrounds themselves.

---

## 6. Motion & Interaction

- **Signature easing:** `cubic-bezier(0.16, 1, 0.3, 1)` (a strong ease-out, sometimes called "expo out") is used almost everywhere something animates — hovers, accordions, dropdown reveals, entrance animations. This is the single most identifying motion trait of the codebase.
- **Hover elevation pattern:** cards consistently do `transform: translateY(-8px)` plus a soft, color-tinted shadow on hover (`box-shadow: 0 20px 40px rgba(0,0,0,0.4), 0 0 0 1px rgba(198,255,0,0.1)` — a dark drop shadow *plus* a 1px lime "glow ring"). Buttons typically do a smaller `translateY(-2px)` or `scale(1.02–1.1)`.
- **Entrance animations (hero):** text and imagery fade/blur/scale in on load:
  - `dynamicTitleEntrance` — title blurs in (`filter: blur(8px)→0`) while scaling up and tightening letter-spacing.
  - `fadeInUp` — subtitle/buttons rise 20–40px while fading in, staggered with `animation-delay` (0.15s, 0.3s).
  - `gridFadeIn` — the hero image grid blurs in as a whole.
- **Marquee scroll:** logo strip and image columns auto-scroll infinitely (`@keyframes scroll` / `marquee` / `marquee-reverse`, 45–80s durations) and respect `prefers-reduced-motion: reduce` by pausing.
- **Micro-interactions:** underline-on-hover (`.smooth-underline`, animates `scaleX` from right-anchored to left-anchored), nav dropdown chevron rotates 180°, image grid items scale to 1.08 and raise z-index on hover, progress bars/checklists animate in via the same easing.

---

## 7. Components

### 7.1 Navigation (`Navbar.tsx`)
A **floating, detached pill navbar**: circular logo button + pill-shaped nav menu + solid black "Buy now" pill, all separate white elements with soft shadows, centered at the top of the viewport (`position: sticky; top: 0`), not a single full-width bar. `pointer-events: none` on the wrapper with `pointer-events: auto` on the individual pills is used so the transparent gaps between them stay click-through. Below `1024px` it collapses to a logo + circular hamburger toggle that opens a full-width rounded sheet. The "Solutions" item has a glass dropdown (`backdrop-filter: blur(12px)`, translucent white) with a two-column mega-menu.

### 7.2 Buttons
Three overlapping button systems coexist in the codebase:
1. **shadcn-style `Button` component** (`components/ui/button.tsx`) — Tailwind utility classes, `bg-[#D1EF70]`, dark green text, `rounded-lg` (not pill), `h-11`, hover `scale-[1.02]`.
2. **Hand-rolled pill CTAs** (hero, footer, CTA band) — `border-radius: 9999px`, lime or transparent/outline background, with a small circular icon badge on the trailing edge containing an arrow (`↗`-style diagonal arrow via inline SVG), icon circle inverts color relative to the button background.
3. **Card-local buttons** (`cardButton`, `ctaButton`, `supportButton` in dark sections) — transparent/outline by default, invert to solid white on hover (`background:#fff; color:#030d08`).

Recommendation if unifying: standardize on the pill + icon-circle pattern for primary CTAs (most visually distinct/on-brand) and reserve the shadcn `rounded-lg` Button for dense in-app/dashboard-style UI.

### 7.3 Cards (`components/ui/card.tsx` + module CSS)
`rounded-[32px]`, dark background (`#051611`), a *very* faint cyan/teal border (`rgba(0,255,213,0.08)`) that strengthens on hover, generous `padding: 2rem+`, hover = lift + glow shadow. Section-specific bento cards (WhyChooseUs, HowItWorks) follow the same shape language but swap the border tint for lime and vary the internal content (checklists, pill stacks, stat displays, kanban previews, pricing tables) — each card in a grid tells a different "mini feature story" rather than repeating one template.

### 7.4 Forms (`Input`, `Select`, `Textarea`, `Label`)
Dark, minimal, consistent: `bg-[#020b08]`, `border-white/10`, `rounded-xl`, focus state = lime border + 1px lime ring (`focus:border-[#D1EF70] focus:ring-1 focus:ring-[#D1EF70]`). The custom `Select` is a hand-built context-based dropdown (no native `<select>`), reusing the same dark surface + lime-highlight-on-active pattern as everything else.

### 7.5 Badges / Pills / Tags
Small `border-radius: 100px` capsules with a translucent white or lime-tinted fill and a matching translucent border; used for feature tags, kanban status badges (todo/in-progress/review, each with its own hue: lime/cyan/amber), the pricing "Popular" ribbon (gradient fill), and category filters on the blog.

### 7.6 Accordion (FAQ)
Rounded 20px containers, inactive state near-transparent; active state gets a slightly lighter surface (`#05150f`) + shadow. Trigger text turns lime on hover/active; the trailing icon circle inverts to solid lime with dark checkmark/chevron when active. Expansion animates `height`/`opacity` with the signature ease-out.

### 7.7 Footer
Dark green, 3-column grid (`1fr 2fr 1fr`) with a centered logo + curved divider above it, lime column headings, muted white links that turn lime on hover, and a centered CTA "island" (quote + two pill buttons) in the middle column.

---

## 8. Section-by-Section Notes (homepage)

| Section | Background | Distinguishing pattern |
|---|---|---|
| Navbar | transparent, floating white pills | sticky, detached, glassy dropdown |
| Hero | `#142e23` | 5-column arc image grid, blur-in title, dual pill CTAs |
| LogoMarquee | `#ffffff` | infinite horizontal logo scroll, edge-masked |
| WorkShowcase | `#ffffff` | horizontal drag-scroll card carousel, round nav arrows |
| WhyChooseUs | `#030d08` | 3+2 col bento grid, mixed card types (lime solid card, emerald card, dark cards), infinity watermark |
| HowItWorks | `#030d08` | numbered 3-col cards with an inset "visual" panel (checklist / kanban / file-download mockups) |
| Testimonials | `#0d281f` | 3-part asymmetric layout, cream quote card is the one light surface inside a dark section |
| WorksSection | `#ffffff` | 3-column masonry with independently scrolling up/down columns |
| FAQSection | `#030d08` | sticky left intro + accordion right, support card, bottom CTA bar |
| CTASection | `#142e23` → `#1a3626` inner | dark card-within-section holding copy + embedded calendar widget |
| Footer | `#142e23` | 3-col grid, lime headings, centered CTA island |

---

## 9. Inconsistencies Worth Knowing About
(useful if asked to consolidate into a stricter design system later)

1. **Three limes** (`#D1EF70`, `#d9f308`, `#c6ff00`) are used for conceptually the same "accent" role — no single source of truth.
2. **Five+ near-identical muted sage text colors** (`#aebcb6`, `#8fa198`, `#8fa39b`, `#a4bba8`, `#8da392`) for the same "muted body on dark" role.
3. `--font-playfair-display` is referenced in `HowItWorks.module.css` but never loaded — italics silently fall back to Georgia.
4. Global CSS forcibly overrides font-family and font-weight on broad selectors (`!important`), which fights against the more specific weights declared in individual module files — anything declaring `font-weight: 800/900` in a module is currently rendering at `600`.
5. Button shape is inconsistent: `rounded-lg` (shadcn) vs fully pill (hand-rolled hero/footer/card buttons) vs `12–16px` (mobile nav, card CTAs).
