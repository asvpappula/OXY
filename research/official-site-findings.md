# Official site findings — oxyhairusa.com (fetched 2026-06-12)

Source of truth for brand assets per the project brief. Raw homepage HTML
saved at `research/oxyhairusa-home.html`.

## Platform
GoDaddy Website Builder ("Websites + Marketing"). Three pages: Home,
Services, Contact Us, plus GoDaddy account/booking routes under `/m/*`.
Several sections appear to be lightly-edited template content (see Caveats).

## Logo / brand mark
- **There is NO image logo.** The header brand is a text wordmark: `<h3 data-ux="LogoHeading">OXY</h3>`
  (GoDaddy "LogoAlpha" typography slot). The only logo-ish file is GoDaddy's
  default PWA icon (`isteam/ip/static/pwa-app/logo-default.png`) — not a brand asset.
- og:image / twitter:image = GoDaddy STOCK photo (`img1.wsimg.com/isteam/stock/98106`), alt "OXY".
- All photography on the site is GoDaddy stock (`isteam/stock/...`); no custom uploads found
  (`blobby/go/` holds only fonts/scripts).
- → For the redesign, the faithful "real asset" is the OXY wordmark re-set in the real
  brand font (League Spartan, OFL-licensed, available on Google Fonts).

## Colors (sampled from served HTML/CSS)
| Role on official site | Value |
|---|---|
| `<meta name="theme-color">` — THE brand color | `#6a5566` (rgb 106,85,102) muted plum/mauve |
| Dark text/ink tone | `#392d37` (rgb 57,45,55) deep plum-ink |
| Secondary mauve | `#8c7a89` (rgb 140,122,137) dusty mauve |
| Light background | `#f7f7f7` |
| Surfaces | `#ffffff`, near-blacks, grays (`#5e5e5e`, `#dadada`) |

The brief's "deep ocean teal" hypothesis is NOT supported — the real anchor is the plum/mauve family.

## Typography
- Display/brand font: **League Spartan** (served from GoDaddy: `blobby/go/font/LeagueSpartan/league-spartan.css`)
- Body fallbacks: Helvetica/Arial sans.

## Copy (verbatim)
- og:description / tagline: **"Creating Your best Look"** (their capitalization)
- Headlines seen: "Let us help you shine!", "Look Your Best", "Your True Colors", "Growing Relationships"
- Newsletter blurb: signup for "specials, sales, events, and fashion tips"
- Cancellation policy: "Cancellations accepted up to 24 hours before the scheduled service.
  Within 24 hours of the service, cancellations will be charged 50% of the scheduled cost."
- Services page mentions "Fresh cut and style" and free clean-up cuts between appointments.

## Contact / booking
- Address: "227 Cathcart Street, Santa Cruz, California 95060, United States" ✅ matches brief
- Phone: **831-316-7791** and toll-free **866-436-2106** (the 650-776-4007 number does NOT appear on the official site)
- Email shown on site: `Info@Oyhairusa.com` — almost certainly a typo for `Info@Oxyhairusa.com`. **VERIFY before publishing.**
- Booking: native GoDaddy flow at **https://oxyhairusa.com/m/bookings** (plus /m/account, /m/create-account)
- Hours are INTERNALLY INCONSISTENT on the official site → **VERIFY**:
  - Homepage widget: "09:00 – 20:00"
  - Contact page: "Monday – Saturday: 11am – 8pm, Sunday: Closed" AND "Open today 09:00 – 17:00"

## Absent from the official site
- No social media links (an "Instagram" section heading exists, but no profile URL)
- No JSON-LD / structured data
- No mention of Jean-Marie Picard, "visagiste", the gallery/First Fridays, or a sister salon
- No prices

## Caveats — template placeholder content (do NOT reuse as fact)
The Services page "team" — **Jenny, Jeff, Pete** with generic quotes — matches GoDaddy's
stock salon-template sample bios. Treat as placeholder, NOT real staff. Only
externally-verified people (e.g., owner Jean-Marie Picard, pending research) go in team data.
