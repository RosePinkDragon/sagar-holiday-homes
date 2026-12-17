# Sagar Holiday Home — design direction

Read alongside `CLAUDE.md` and `BRIEF.md`. This file governs every visual decision. Where it and a personal preference disagree, this file wins.

**Direction:** Orchard & bone, revised twice on 17 Dec 2026 to look less templated. Same palette; the structure follows a "place" page: a photo with nothing on it, then the words, then where it is, then what it costs.
**Feeling:** a warm family house in a Konkan orchard — not a boutique resort, not a luxury rental.

---

## The thesis

Most villa sites lead with a pool photo. We lead with the place: the house standing in its own fields, seen from above, with nothing written on it. The ground (about 150m of open space) gets its own full-width photo further down, and the pool is the next beat after that.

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
- The village name on Home and the footer address are the only type set at display size (`clamp(48px, 7vw, 104px)`).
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

Every page opens with one real photo, full width, with nothing on it (`PageHero`): no chips, no scrim, no caption. Below it the h1 sits on the left and one short sentence plus one button on the right (stacked on phones). Photo is 4:3 below 768px, then `min(480px, 56vw)` tall.

Facts go in that sentence, built from `content/property.ts`, and each fact appears once on a page.

Photos sit in five compositions only: full-bleed, a pair of unequal width, an offset trio, tall beside small, and the gallery wall. Never a box round a picture and a second box round the section.

## Home order

1. Photo hero, h1, one sentence, **Send an enquiry**.
2. **Find us** (always screen two): the village set large as the page's one display-type moment, then a panel on `--bone-deep` with the address, phone, directions button and check-in/out, drive times and beach as rows, beside a photo.
3. **Rates**: tall photo beside rate rows (name left, price right, tabular figures), extras below.
4. **The ground**: one full-bleed photo.
5. **Pool and rooms**: offset trio, short text, the one real Google review.
6. Close band in `--canopy`: "Ask for your dates", callback line, inverted button.
7. Footer: the address set large, phone and WhatsApp, nav row.

## Layout

- One column on mobile. Two at `>=768px`, never more.
- Sections at `clamp(3rem, 7vw, 5.5rem)`, divided by a hairline rule. One ground (`--bone`); the visit panel and the close band are the only fills.
- Inner pages use `.split` (noun heading left, text right), `.rows` (label left, value right, rule between) and `.plain-list`. No cards, no stat tiles, no left-bar lists.
- Headings are plain nouns ("The ground", "Getting here"), not claims. No small-caps eyebrow.
- `border-radius: 2px`. Borders over shadows. Content max-width `1180px`.
- The visit panel lays out by container width, not viewport width, so the rows never wrap at 768-1100px.
- Testimonials render only when `testimonials` in `content/property.ts` has real, verbatim entries. No placeholder box.
- Phone bar (Call / WhatsApp / Enquire) is phones only; buttons are 15px with icons dropped under 360px so labels never clip.

## Motion

Small, fast, and only where it tells the visitor something.

**Rules**
- Strong ease-out `--ease-out` (`cubic-bezier(0.23, 1, 0.32, 1)`) everywhere. No `ease-in`. UI under 300ms.
- `transform` and `opacity` only (the develop moment also uses `filter`).
- Nothing hides content when JavaScript is off.
- `prefers-reduced-motion`: everything is instant and static.
- Banned: parallax, animated counters, autoplaying carousels, anything that loops, scroll fade-ups on every block.

**The hover layer (pointer devices)**
- Linked photos zoom to 1.03 inside their frame (400ms in, 600ms out).
- Buttons step on hover and press to `scale(0.97)` on `:active`, 160ms.
- Link underlines thicken; arrows move 3px, 150ms.

**On load**
- The hero photo and the h1 enter once (the sentence 140ms after the h1).

**The one dealt moment**
- Home: the full-bleed ground photo "develops" (from desaturated to full colour over 1.6s) the first time it reaches 35% of the viewport. `DevelopOnView` only arms it if motion is allowed, the browser has `IntersectionObserver` and the photo starts below the fold. Otherwise the photo is simply there.
- Scrolling moves nothing else.

**Also kept:** mobile menu drawer (240ms, `--ease-out`), form focus halo, spinner and tick on send, smooth scroll for in-page jumps.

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
6. Copy with em-dash asides, lists of three, "X. Y." headings, stat strips, or words like *honest, quiet, simply, thoughtfully*. Write sentences with numbers in them.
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
