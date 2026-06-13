// =============================================================================
// TEAM
// -----------------------------------------------------------------------------
// Jean-Marie Picard's profile is built from the brief's research and carries
// VERIFY flags on biographical specifics (Lew Gallo debut, sister salon,
// founding year) — these come from directory listings, not the official site,
// and must be confirmed before launch. Any celebrity/model history is
// deliberately omitted until credibly sourced.
//
// NOTE: the "Jenny / Jeff / Pete" names on the official site's services page
// are unedited GoDaddy template placeholders, NOT confirmed staff — they are
// intentionally excluded here. Add real stylists once provided by the salon.
// =============================================================================

export interface TeamMember {
  name: string
  role: string
  /** Short bio paragraph(s). */
  bio: string[]
  /** Placeholder portrait label until an approved photo is provided. */
  portraitLabel: string
  founder?: boolean
}

export const team: TeamMember[] = [
  {
    name: 'Jean-Marie Picard',
    role: 'Founder · Visagiste',
    founder: true,
    portraitLabel: 'Portrait of Jean-Marie Picard',
    bio: [
      // VERIFY before launch (from directory research, not the official site):
      // Paris origins, a San Francisco / Union Square debut, the early-'90s Bay
      // Area arrival, and a Peninsula sister salon. Visible copy below is kept
      // soft so no unconfirmed specific is stated as fact.
      'Shaped by the European idea of the visagiste, the stylist who designs hair to the face, Jean-Marie brought that discipline west and to Santa Cruz with the opening of OXY.',
      'The philosophy is simple to say and hard to do: read the face, the bone structure, the texture, and the density first; cut and color second. The result should look inevitable, like it could only have been yours.',
    ],
  },
]

// TODO: add the salon's real working stylists (name, role, bio, portrait)
// once confirmed. Empty for now rather than publishing placeholder people.
export const stylists: TeamMember[] = []
