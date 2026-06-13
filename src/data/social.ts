// =============================================================================
// SOCIAL PROFILES
// -----------------------------------------------------------------------------
// The official site shows NO social links (only an "Instagram" section
// heading with no URL). Entries below are TODO until handles are confirmed
// from research / the client. Components hide platforms with empty hrefs.
// =============================================================================

export interface SocialLink {
  platform: 'instagram' | 'facebook' | 'yelp'
  label: string
  /** Empty string = unconfirmed; the UI skips it. */
  href: string
  /** Display handle, e.g. "@oxyhairsalon". Empty until confirmed. */
  handle: string
}

export const socials: SocialLink[] = [
  {
    platform: 'yelp',
    label: 'Yelp',
    href: 'https://www.yelp.com/biz/oxy-hair-salon-santa-cruz',
    handle: 'OXY Hair Salon on Yelp',
  },
  {
    platform: 'instagram',
    label: 'Instagram',
    href: '', // TODO: confirm handle — not listed on the official site
    handle: '',
  },
  {
    platform: 'facebook',
    label: 'Facebook',
    href: '', // TODO: confirm page URL — not listed on the official site
    handle: '',
  },
]

/** Only the profiles safe to render. */
export const confirmedSocials = socials.filter((s) => s.href !== '')
