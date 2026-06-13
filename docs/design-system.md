# OXY Hair Salon & Gallery — Design System

Redesign concept. **Direction: DARK CONTEMPORARY GALLERY** ("Hair is art. We are the
gallery."), chosen with the client over an earlier light-editorial draft — vivid color
and artwork read harder against black, the way they do under gallery lights.

Grounded in the REAL brand where it counts (see `research/official-site-findings.md`):
the official wordmark is **OXY** in **League Spartan** (no image logo exists), and the
site's real theme color is a plum/mauve `#6a5566`. We honor that DNA through the vivid
**Electric Lilac** accent rather than the page ground. Positioning: Parisian visagiste
atelier × Santa Cruz coastal × contemporary art gallery × bold creative hair color.

## Brand essence

**"Hair is art. We are the gallery."** Every cut is composed for the face it frames,
then shown like a piece on the wall. The visual language is a dark gallery after hours:
noir grounds, off-white type, mat frames, placard captions, crimson for the drama, and
electric lilac as the single vivid pop — used the way a curator uses a red dot.

## 1. Color tokens (sampled from the client's reference palette)

All text pairs verified ≥ 4.5:1 against their ground. Tokens live in `src/index.css`.

| Token | Hex | Role |
|---|---|---|
| `noir` | `#050505` | page background |
| `charcoal` | `#141414` | alternating sections, dark panels |
| `graphite` | `#242424` | cards, inner surfaces |
| `bone` | `#f3f1ed` | primary text (warm off-white) — 18:1 on noir |
| `ash` | `#b8b0a7` | concrete-gray secondary text — ~8:1 on noir |
| `ash-dim` | `#8a847c` | tertiary / meta text |
| `crimson` | `#c92b3b` | PRIMARY accent — buttons, emphasis words, underlines |
| `crimson-deep` | `#8e1f2f` | hover / pressed |
| `crimson-soft` | `#e0574f` | crimson as readable text on dark |
| `lilac` | `#c9a8e8` | THE vivid creative-color pop + focus ring (ties to real plum DNA) |
| `birch` | `#c9a57e` | warm-wood accent — ghost numerals, fine rules |
| `olive` | `#5f6f45` | botanical accent (held in reserve) |
| `line` | `rgba(243,241,237,.12)` | hairline borders |
| `error` | `#f0868f` | form errors, readable on dark |

**Accent discipline:** crimson carries action + drama; lilac is rationed to the
"creative color" marker (signature service dots, technique chips) and the focus ring;
birch/olive are quiet structural warmth. The whole page is one dark theme — the crimson
CTA bands are accent blocks, not a theme flip.

**CTA contrast:** crimson `#c92b3b` + bone text ≈ 4.5:1 (passes AA). Large poster text on
the crimson band passes comfortably.

## 2. Typography

| Slot | Font | Usage |
|---|---|---|
| Poster display | **Anton** | hero + big statements (HAIR IS ART), uppercase, tight leading |
| Serif refinement | **Bodoni Moda** | section headings, italic captions — the "sophisticated" counterpoint |
| Body | **Hanken Grotesk** | paragraphs, UI, forms — 17px base, line-height 1.65 |
| Brand | **League Spartan** (the REAL OXY wordmark font) | wordmark, eyebrows, button labels, placards |

`.poster` = Anton uppercase, `line-height: 0.92`. `.eyebrow` = League Spartan tracked
caps in crimson (rationed — not on every section). `.placard` = League Spartan caps in
ash (the gallery caption voice). One h1 per page, sentence-case for serif headings.

## 3. Gallery motifs (the signature, not a template)

1. **Mat frames** — images sit in graphite mats (`.mat`): square corners, hairline border.
2. **Placard captions** — `Nº 03 · Balayage · OXY studio` under each work (League Spartan + italic detail).
3. **Exhibition numerals** — oversized birch Bodoni `Nº 01` as section markers (decorative, `aria-hidden`).
4. **Torn edge** — the hero image has a jagged `clip-path` left edge on desktop (the "ripped" gallery-poster cut).
5. **Vivid dot** — a small lilac square marks creative/vivid-color items, like a gallery red dot.
6. **Hairlines over shadows** — sections are structured by 1px lines; cards lift on hover via border, not glow.

## 4. Shape, depth, motion

- **Radius:** 2px (`frame`) on buttons/cards/images, 4px (`soft`) on inputs. No rounded-xl.
- **Shadows:** none at rest; deep hover lift only. Work hangs flat on the wall.
- **Gradients:** none (only a faint vignette inside placeholder slots so strokes glow).
- **Motion:** 150–250ms ease-out, opacity/transform only; underline-grow on links, 1–2px
  card lift on hover. `prefers-reduced-motion` collapses everything. No parallax, no
  scroll-jacking, no entrance choreography (MOTION dial ≈ 3, per the brief).

## 5. Layout system

- Container `max-w-[75rem]`, `px-5 sm:px-8 lg:px-12`. Sections `py-16 sm:py-24`.
- Asymmetric editorial splits (7/5, 8/4) over 50/50. Mobile-first; nav collapses < `lg`.
- Section header pattern: optional eyebrow → poster/serif headline → standfirst (ash).

## 6. Page IA (all pages: one h1, Book CTA present)

Home · Services · About · Gallery & Events · Press · Contact & Book (+ 404). The Book
action is sticky in the header and ends every page in a crimson CTA band. Booking points
at the real `oxyhairusa.com/m/bookings`.

## 7. Anti-slop guardrails honored (design-taste pass)

- Zero em-dashes / en-dash separators in visible copy (the #1 AI tell).
- Eyebrows rationed (not on every section); rotated vertical label removed.
- Hand-rolled icon set is one consistent family (1.5px stroke) — kept for the "minimal
  dependencies" brief constraint rather than pulling an icon library.
- No fabricated press, reviews, prices, staff, or events; placeholder imagery is labeled
  "Awaiting photography"; unconfirmed facts carry VERIFY/TODO flags in `src/data/*`.
- One dark theme locked; one crimson accent locked; one 2px radius scale locked.

## 8. Accessibility commitments

Semantic landmarks; skip link; one h1/page; sequential headings; visible 2px lilac
`:focus-visible` ring; 44px touch targets; labels + inline errors + `role="alert"`;
alt-text support on every image slot; contrast per the table above (ash/birch never carry
small body text); `prefers-reduced-motion` respected; keyboard-complete mobile nav.
