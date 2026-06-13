# OXY Hair Salon &amp; Gallery — Website Redesign Concept

A redesign concept for **OXY Hair Salon &amp; Gallery**, a French *visagiste* hair studio
and contemporary art gallery at 227 Cathcart Street in Downtown Santa Cruz, CA.

> **Unofficial concept.** Built from public information for design exploration. Not
> affiliated with, endorsed by, or operated by OXY Hair Salon &amp; Gallery. All
> photography is a labeled placeholder; business details marked `VERIFY` / `TODO` in
> `src/data/` must be confirmed with the salon before any real use.

## Direction

A dark contemporary-gallery identity — *"Hair is art. We are the gallery."* — where vivid
color and artwork read against black the way they do under gallery lights.

- **Palette:** noir `#050505`, off-white `#F3F1ED`, crimson `#C92B3B` accent, electric
  lilac `#C9A8E8` vivid pop (a nod to the brand's real plum theme color `#6A5566`).
- **Type:** Anton (poster display), Bodoni Moda (serif refinement), Hanken Grotesk (body),
  League Spartan (the real OXY wordmark font).
- See [`docs/design-system.md`](docs/design-system.md) for the full system and
  [`research/official-site-findings.md`](research/official-site-findings.md) for sourcing.

## Stack

Vite 6 · React 19 · React Router 7 · Tailwind CSS v4 · TypeScript (strict).

## Getting started

```bash
npm install
npm run dev        # http://localhost:5188
npm run build      # type-check + production build to dist/
npm run preview    # preview the production build
```

## Structure

All business content is data-driven (no copy hardcoded in components):

```
src/
  data/        site, services, lookbook, events, press, team, social, home, about, contact
  components/  layout (Header/Footer), cards, form, SEO + JSON-LD, icons, primitives
  pages/       Home · Services · About · Gallery & Events · Press · Contact · 404
  index.css    design tokens (@theme) + base layer + gallery motif primitives
```

## Pending client confirmation

Phone, hours, public email, social handles, real prices, real press, the booking provider
(currently the salon's own `oxyhairusa.com/m/bookings`), and approved photography. Each is
flagged in `src/data/` and surfaced softly in the UI until confirmed.
