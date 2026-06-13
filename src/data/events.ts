// =============================================================================
// GALLERY EVENTS — the "& Gallery" differentiator
// -----------------------------------------------------------------------------
// First Friday art shows, DJ nights, fashion shows. The PROGRAMME CONCEPT is
// well-supported by research (OXY is a working gallery downtown), but specific
// artists/dates below are ILLUSTRATIVE PLACEHOLDERS — marked tbd — until the
// salon confirms its actual calendar. Do not present these as real bookings.
// =============================================================================

export interface SalonEvent {
  id: string
  /** ISO date or null when recurring/unset. */
  date: string | null
  /** Human cadence when no single date, e.g. "First Friday, monthly". */
  cadence?: string
  title: string
  kind: 'Art Show' | 'DJ Night' | 'Fashion' | 'Community'
  description: string
  /** Artist/DJ/host — "TBA" until confirmed. */
  host: string
  /** True until the salon confirms real details. */
  tbd: boolean
}

export const eventsIntro =
  'OXY is a working gallery as much as a salon. On First Fridays the chairs slide back, local art goes up, a DJ sets up in the corner, and the room fills. It’s the part of OXY you can’t book, only show up for.'

export const events: SalonEvent[] = [
  {
    id: 'ev-first-friday',
    date: null,
    cadence: 'First Friday, monthly',
    title: 'First Friday at OXY',
    kind: 'Art Show',
    description:
      'A rotating show of local artists, open late as part of the Downtown Santa Cruz First Friday art walk. Wine, music, and new work on the walls.',
    host: 'Rotating local artists, TBA',
    tbd: true,
  },
  {
    id: 'ev-dj-night',
    date: null,
    cadence: 'Select Fridays',
    title: 'DJ Nights',
    kind: 'DJ Night',
    description:
      'The salon turns into a small set: vinyl and a low light, the OXY chairs pushed to the edges.',
    host: 'Guest DJs, TBA',
    tbd: true,
  },
  {
    id: 'ev-fashion',
    date: null,
    cadence: 'Seasonal',
    title: 'Hair & Fashion Showcase',
    kind: 'Fashion',
    description:
      'Seasonal collaborations with local designers and models: hair, styling, and runway under one roof.',
    host: 'Local designers, TBA',
    tbd: true,
  },
  {
    id: 'ev-artist-wall',
    date: null,
    cadence: 'Ongoing',
    title: 'The Artist Wall',
    kind: 'Community',
    description:
      'A standing display of work by Santa Cruz makers, refreshed through the season. Ask at the desk who’s up right now.',
    host: 'Community artists',
    tbd: true,
  },
]

/** Want to show or play here? Surfaced as a callout. */
export const eventsCallout =
  'Artists, DJs, and designers: OXY hosts. If you’d like your work on the wall or a night on the calendar, get in touch.'
