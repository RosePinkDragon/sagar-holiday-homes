# Sagar Holiday Home — design direction

Read alongside `CLAUDE.md` and `BRIEF.md`. This file governs every visual decision. Where it and a personal preference disagree, this file wins.

**Direction:** Orchard & bone, revised 17 Dec 2026 to look less templated: photo first, plain boxes-free layout, almost no motion.
**Feeling:** a warm family house in a Konkan orchard — not a boutique resort, not a luxury rental.

---

## The thesis

Every villa site in Dapoli leads with a pool photo. We lead with **the ground** — 150 metres of open space, uncropped, horizon running edge to edge. It's the one thing no competitor can show, and it says "bring everyone" before a single word is read.

The pool is the second beat, not the first.

## Materials

The palette comes from the property, not from a hospitality template. Coconut canopy leads. Laterite — the rust-red local building stone you see in every old wall from Dapoli to Ganpatipule — is the accent, not the theme. Bone is sun-bleached plaster.

| Token            | Hex       | Role                                                                                |
| ---------------- | --------- | ----------------------------------------------------------------------------------- |
| `--canopy`       | `#234F3E` | **Primary.** Headings, nav, CTAs, footer ground.                                    |
| `--canopy-deep`  | `#16362A` | Hover, heavy weight, footer.                                                        |
| `--canopy-soft`  | `#5C7F6E` | Dividers, hairlines, rules, placeholder borders. **Not for text.**                  |
| `--canopy-muted` | `#4A6658` | Captions, labels, short metadata. Never a paragraph. Clears 4.5:1.                  |
| `--laterite`     | `#8A3F2B` | **Accent.** Links, underlines, small marks. Never a section background.             |
| `--alphonso`     | `#E8A33D` | Sparing. Mango season, focus rings, highlights. **Not for text.**                   |
| `--pool`         | `#2E7C8F` | Tertiary fills. Pool sections only. Never a general link colour. **Not for text.**  |
| `--pool-deep`    | `#276878` | Text inside pool sections. `--pool` darkened until it clears 4.5:1.                 |
| `--bone`         | `#F0EADF` | Page ground.                                                                        |
| `--bone-deep`    | `#E3DACB` | Alternating sections, raised cards.                                                 |
| `--ink`          | `#2A241C` | **All running copy.** Every paragraph on the site. A warm near-black, never `#000`. |

**Green leads.** If the page reads as a red site with green trim, the balance has inverted and it's wrong. Laterite should appear in small quantities — a link underline, a rule, a mark — and never as a filled block bigger than a button.

**But green is not body copy.** Headings are `--canopy`; every paragraph of running text is `--ink`. Green reads warm in a heading and formal in a paragraph, and a page of green prose is tiring before it is anything else. `--canopy-muted` exists for captions, labels and short metadata — a hex, a unit, a one-line role — never for a paragraph. Where secondary copy needs to recede, make it smaller, not greener.

### What is allowed for text

A colour may carry body text only if it clears **4.5:1 on `--bone-deep`** — the darker of the two grounds, and therefore the harder one. Check this table. Do not eyeball it, and do not reason from "it looks dark enough".

Measured with the WCAG 2.1 relative-luminance formula. Ratios below 4.5 are a fail for body copy even where they pass for large text, because this site sets almost nothing at large sizes outside headings.

| Token            | Hex       | on `--bone` | on `--bone-deep` | Verdict                |
| ---------------- | --------- | ----------- | ---------------- | ---------------------- |
| `--ink`          | `#2A241C` | 12.83       | 11.08            | text OK                |
| `--canopy-deep`  | `#16362A` | 11.00       | 9.50             | text OK                |
| `--canopy`       | `#234F3E` | 7.76        | 6.71             | text OK                |
| `--laterite`     | `#8A3F2B` | 6.21        | 5.36             | text OK                |
| `--canopy-muted` | `#4A6658` | 5.26        | 4.55             | text OK                |
| `--pool-deep`    | `#276878` | 5.26        | 4.54             | text OK                |
| `--pool`         | `#2E7C8F` | 3.99        | 3.45             | **large text only**    |
| `--canopy-soft`  | `#5C7F6E` | 3.72        | 3.21             | **large text only**    |
| `--alphonso`     | `#E8A33D` | 1.80        | 1.56             | **not for text, ever** |

On the dark grounds, the only text colours that pass are `--bone` (7.76 on `--canopy`, 11.00 on `--canopy-deep`) and `--bone-deep` (6.71 / 9.50). `--alphonso` reaches 6.10 on `--canopy-deep` but only 4.31 on `--canopy` — keep it a focus ring, not a word.

`--canopy-soft` and `--pool` are kept at their stated hexes because their real job is hairlines and fills, where contrast minimums do not apply. When you need those hues *as text*, reach for `--canopy-muted` and `--pool-deep`.

## Type

- **Display: Fraunces** (variable). `wght` 500–600, `SOFT` 0, `WONK` 0, optical size left on auto. The wonky, soft cut was dropped in the 17 Dec revision: it is the typeface most often seen on generated "boutique" sites. Headings only, never body copy.
- **Body: Karla.** Humanist grotesque, slightly quirky, highly legible on cheap Android screens.
- Both via `next/font/google`, self-hosted, `display: 'swap'`.
- **If Marathi is added later:** Noto Serif Devanagari for display, Mukta for body. Leave line-height headroom now.

Scale — fluid, `clamp()`, mobile-first:

```
--step--1: clamp(0.83rem, 0.8rem + 0.15vw, 0.9rem)
--step-0:  clamp(1rem, 0.95rem + 0.25vw, 1.125rem)
--step-1:  clamp(1.35rem, 1.2rem + 0.7vw, 1.75rem)
--step-2:  clamp(1.6rem, 1.4rem + 1vw, 2.25rem)
--step-3:  clamp(2rem, 1.6rem + 2vw, 3.25rem)
```

Body copy maxes at ~68 characters. Headings sit tight (`line-height: 1.05`), body loose (`1.6`).

## Photo first

Every page opens with one real photo, full-bleed, then the title on the page ground (`PageHero`). Ratios: **4:3 below 768px, 2:1 from 768px**, capped at 68vh so the title stays on the first screen.

Nothing sits on the photo: no chips, no scrim, no zoom. Facts go in the sentence under the title, built from `content/property.ts`, and each fact appears once on a page. This replaces the earlier "continuous horizon band" and its key-fact plaques, which read as a template.

Inside a page, photos are `.frame` blocks at 3:2 or 16:9, in pairs of unequal width or full width. No grid of identical tiles except the Gallery, which is a gallery.

## Layout

- One column on mobile. Two at `≥768px`, never more.
- Sections at `clamp(3rem, 7vw, 5.5rem)`, divided by a hairline rule, not by alternating background stripes. One ground (`--bone`) throughout.
- Section pattern: a noun heading on the left, the text on the right (`.split`), a photo underneath. Tables of facts are `.rows` (label left, value right, rule between), lists are `.plain-list`. No cards, no stat tiles, no left-bar lists.
- Headings are plain nouns ("The ground", "The pool", "Getting here"), not claims. No small-caps eyebrow over a heading.
- `border-radius: 2px` — almost square.
- Borders over shadows. Content max-width `1180px`.
- Testimonials render only when `testimonials` in `content/property.ts` has real, verbatim entries. No placeholder box.

## Motion

Almost none. If it runs on every page view and tells the visitor nothing, it is out.

**Kept**
- Buttons: colour change, and `scale(0.97)` on `:active` over 160ms.
- Links: colour change, 150ms.
- Mobile menu drawer: slides in over 240ms with `--ease-out` (`cubic-bezier(0.23, 1, 0.32, 1)`); the backdrop fades over 200ms.
- Form field focus halo; spinner and tick on send.
- Smooth scroll for in-page jumps.

**Removed on 17 Dec 2026:** scroll reveals (`ScrollReveal`), page-load settle, hero zoom drift, the pulsing enquiry button, the pool water line, icon tipping on hover, image zoom on hover, staggered drawer links, the header shrinking on scroll.

**Rules**
- `transform` and `opacity` only. Nothing UI-side longer than 300ms. No `ease-in`.
- Nothing hides content when JavaScript is off.
- `prefers-reduced-motion`: everything is instant.
- Banned: parallax, animated counters, autoplaying carousels, anything that loops.

## Icons

`lucide-react`, 1.5px stroke, inheriting the text colour, always `aria-hidden` (the words carry the meaning). Sized 1.15em and set **beside** a label, phone number or link, never inside a tile, circle or coloured badge.

Used to mark kinds of information (a car for drive times, a pin for places, a phone for calling, a clock for hours) and actions (send, directions, external link). **Amenities remain a typographic list with no icons**: the words are the content, and an icon grid is the pattern this site avoids.

## Photography

Photos don't exist yet. Placeholders are `--bone-deep` with a 1px `--canopy-soft` hairline border and a centred caption in `--canopy-muted` naming the shot required (e.g. "HERO — pool with orchard behind, golden hour"). The border is `--canopy-soft`; the caption is `--canopy-muted`, because the caption is text — see [What is allowed for text](#what-is-allowed-for-text). Correct aspect ratios from day one so nothing reflows when real images land.

When they arrive: warm, unfiltered, no HDR, no heavy vignettes. A house that looks lived in, not staged.

## Voice

Plain and specific. Concrete beats adjective — "a 150m ground for cricket" is stronger than "sprawling premium lawns."

Never: _nestled, tranquil oasis, luxurious, unwind, escape the hustle, bespoke, curated, elevate._

Buttons say what happens: "Send enquiry," then a confirmation that says "Enquiry sent." Errors explain the fix, don't apologise.

## Do not build the default AI villa site

Tells to check before calling a page done:

1. A heading over a grid of identical boxes. Use text beside a photo instead.
2. The same fact twice on one page (a stat strip that repeats the opening sentence).
3. Icon chips floating over a photo; icon plus small-caps label tiles.
4. Alternating background stripes, scroll fade-ups, pulsing buttons.
5. Claim headings ("What makes it different") and a lede under every heading.
6. Copy with em-dash asides, lists of three, or words like *honest, quiet, simply, thoughtfully*. Write sentences with numbers in them.
7. An empty "no reviews yet" box.
8. Comparisons with other villas or resorts that we cannot prove.

Also banned: icon grids for amenities, icons in circles or tiles, pill badges, glassmorphism, gradients, animated counters, autoplaying carousels.

## Quality floor

Non-negotiable, and not worth announcing in the UI:

- Works at 360px wide
- Visible keyboard focus — 2px `--alphonso` outline, 2px offset
- Text contrast ≥ 4.5:1, measured against `--bone-deep`. Which colours qualify is settled in [What is allowed for text](#what-is-allowed-for-text) — that table is the single source of truth, so add a colour there before using it for type. `--alphonso`, `--canopy-soft` and `--pool` all fail and are never text.
- Tap targets ≥ 44px
- Semantic landmarks, one `h1` per page
- Renders usably with images blocked

## Build order for the visual layer

1. `app/globals.css` — all tokens as custom properties, plus the type scale
2. `next/font` setup for Fraunces and Karla
3. **`/styleguide`** — a throwaway route showing every swatch, the full type scale, buttons, links, focus states, and the page photo placeholder

Review the styleguide on a phone before building anything else. Two failure modes to check for: has laterite crept back into a leading role, and does the type read as a family house rather than a boutique hotel. Both are cheap to fix here and expensive across eight built pages.

Delete `/styleguide` before launch, or exclude it from the sitemap and add `noindex`.
