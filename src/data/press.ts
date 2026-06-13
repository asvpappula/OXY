// =============================================================================
// PRESS
// -----------------------------------------------------------------------------
// IMPORTANT: no fabricated press. The cards below are EMPTY/PLACEHOLDER slots
// with `placeholder: true` so the Press page renders its layout without
// claiming coverage that hasn't been verified. Replace with real mentions
// (Good Times Santa Cruz, Santa Cruz Sentinel, Lookout, First Friday
// features, etc.) as they are confirmed, and set `placeholder: false`.
// =============================================================================

export interface PressItem {
  id: string
  title: string
  outlet: string
  /** ISO date or empty string when unknown. */
  date: string
  snippet: string
  /** External link to the piece — empty when none/unconfirmed. */
  url: string
  /** Approved image path, or null for the placeholder slot. */
  image?: string | null
  imageLabel: string
  featured?: boolean
  /** True = this is an empty slot awaiting a real mention. */
  placeholder: boolean
}

export const pressIntro =
  'Coverage, features, and First Friday write-ups. This page is built and ready, and real mentions drop straight into these slots as they’re confirmed.'

// Real items go first (placeholder: false). Until then these illustrate the
// layout and are clearly labeled as awaiting confirmation.
export const press: PressItem[] = [
  {
    id: 'pr-01',
    title: 'Featured coverage, awaiting confirmation',
    outlet: 'Local press',
    date: '',
    snippet:
      'A featured profile or review will live here. We’ll add verified coverage of OXY’s creative color work and gallery nights as it’s sourced.',
    url: '',
    image: null,
    imageLabel: 'Featured press placeholder',
    featured: true,
    placeholder: true,
  },
  {
    id: 'pr-02',
    title: 'First Friday write-up',
    outlet: 'Arts calendar',
    date: '',
    snippet: 'Coverage of an OXY First Friday show: artists, music, the room.',
    url: '',
    image: null,
    imageLabel: 'First Friday press placeholder',
    placeholder: true,
  },
  {
    id: 'pr-03',
    title: 'Vivid color spotlight',
    outlet: 'Beauty / lifestyle',
    date: '',
    snippet: 'A look at OXY’s signature turquoise-and-platinum creative work.',
    url: '',
    image: null,
    imageLabel: 'Vivid color press placeholder',
    placeholder: true,
  },
  {
    id: 'pr-04',
    title: 'Downtown Santa Cruz feature',
    outlet: 'Downtown directory',
    date: '',
    snippet: 'OXY in the Downtown Santa Cruz business and culture guide.',
    url: '',
    image: null,
    imageLabel: 'Downtown feature placeholder',
    placeholder: true,
  },
  {
    id: 'pr-05',
    title: 'Visagiste profile',
    outlet: 'Profile',
    date: '',
    snippet: 'The Parisian visagiste approach, brought to the California coast.',
    url: '',
    image: null,
    imageLabel: 'Founder profile placeholder',
    placeholder: true,
  },
  {
    id: 'pr-06',
    title: 'Community / event listing',
    outlet: 'Events',
    date: '',
    snippet: 'An OXY DJ night or fashion showcase on a local calendar.',
    url: '',
    image: null,
    imageLabel: 'Event listing placeholder',
    placeholder: true,
  },
]

export const featuredPress = press.find((p) => p.featured) ?? press[0]
export const restPress = press.filter((p) => p.id !== featuredPress.id)

/** Whether any confirmed (non-placeholder) coverage exists yet. */
export const hasRealPress = press.some((p) => !p.placeholder)
