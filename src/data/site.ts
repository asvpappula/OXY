// =============================================================================
// SITE-WIDE CONTENT & CONFIGURATION — single source of truth.
// -----------------------------------------------------------------------------
// Edit values here; components never hardcode business content.
//
// Provenance: values marked [OFFICIAL] were read from oxyhairusa.com on
// 2026-06-12 (see research/official-site-findings.md). Anything marked
// VERIFY/TODO must be confirmed with the salon before launch.
//
// This build is an UNOFFICIAL REDESIGN CONCEPT from public information —
// do not deploy to a live domain or imply affiliation.
// =============================================================================

export interface NavItem {
  label: string
  to: string
}

export interface HoursRow {
  day: string
  hours: string
}

export interface SiteConfig {
  name: string
  shortName: string
  nameSuffix: string
  tagline: string
  taglineAlt: string
  /** VERIFY: 2001 comes from directory listings, not the official site. */
  established: number
  shortDescription: string
  longDescription: string
  /** TODO: placeholder concept URL — set real domain only with client approval. */
  url: string
  conceptDisclaimer: string
  contact: {
    phoneDisplay: string
    phoneHref: string
    /** [OFFICIAL] toll-free number also listed on oxyhairusa.com. */
    phoneTollFreeDisplay: string
    phoneTollFreeHref: string
    /**
     * VERIFY: official site literally shows "Info@Oyhairusa.com" (likely a
     * typo for info@oxyhairusa.com). Confirm with the salon before use.
     */
    email: string
    emailVerified: boolean
  }
  booking: {
    /** [OFFICIAL] native booking flow on the salon's own site. */
    url: string
    /** TODO: confirm whether a Fresha listing should replace this. */
    note: string
    /** [OFFICIAL] cancellation policy, verbatim from oxyhairusa.com. */
    cancellationPolicy: string
  }
  location: {
    street: string
    city: string
    region: string
    postalCode: string
    country: string
    neighborhood: string
    walkNote: string
    /** Approximate downtown coordinates — refine before launch. */
    geo: { lat: number; lng: number }
    directionsUrl: string
    mapEmbedUrl: string
  }
  /** False until the salon confirms one canonical schedule. */
  hoursConfirmed: boolean
  hours: HoursRow[]
  hoursNote: string
  nav: NavItem[]
  seo: {
    titleTemplate: string
    defaultTitle: string
    defaultDescription: string
    ogImage: string
    keywords: string[]
  }
}

const street = '227 Cathcart Street'
const city = 'Santa Cruz'
const region = 'CA'
const postalCode = '95060'
const fullAddress = `${street}, ${city}, ${region} ${postalCode}`

export const site: SiteConfig = {
  name: 'OXY Hair Salon & Gallery',
  shortName: 'OXY',
  nameSuffix: 'Hair Salon & Gallery',
  // [OFFICIAL] og:description on oxyhairusa.com.
  tagline: 'Creating your best look',
  // [OFFICIAL] headline on oxyhairusa.com.
  taglineAlt: 'Let us help you shine',
  established: 2001,
  shortDescription:
    'A French visagiste hair studio and working art gallery on Cathcart Street: precision cuts, dimensional color, and vivid creative work, designed to the face in front of the mirror.',
  longDescription:
    'OXY Hair Salon & Gallery is a visagiste hair studio in Downtown Santa Cruz. Cuts, color, and shaping are composed for each client (face, bone structure, texture, density) in a room that doubles as a working gallery for local art, First Friday shows, and music.',
  url: 'https://oxy-redesign-concept.example', // TODO: real domain pending client approval
  conceptDisclaimer:
    'Unofficial redesign concept built from public information. Not affiliated with or endorsed by OXY Hair Salon & Gallery.',

  contact: {
    phoneDisplay: '(831) 316-7791', // [OFFICIAL]
    phoneHref: 'tel:+18313167791',
    phoneTollFreeDisplay: '(866) 436-2106', // [OFFICIAL]
    phoneTollFreeHref: 'tel:+18664362106',
    email: 'info@oxyhairusa.com', // VERIFY — see interface note
    emailVerified: false,
  },

  booking: {
    url: 'https://oxyhairusa.com/m/bookings', // [OFFICIAL]
    note: 'Online booking runs on the salon’s existing system. TODO: confirm whether a Fresha listing should be linked instead.',
    cancellationPolicy:
      'Cancellations accepted up to 24 hours before the scheduled service. Within 24 hours of the service, cancellations will be charged 50% of the scheduled cost.',
  },

  location: {
    street,
    city,
    region,
    postalCode,
    country: 'US',
    neighborhood: 'Downtown Santa Cruz',
    walkNote: 'A block off Pacific Avenue, a short walk from the ocean.',
    geo: { lat: 36.9722, lng: -122.0247 }, // approximate — refine before launch
    directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
      `OXY Hair Salon & Gallery, ${fullAddress}`,
    )}`,
    mapEmbedUrl: `https://www.google.com/maps?q=${encodeURIComponent(
      `OXY Hair Salon & Gallery, ${fullAddress}`,
    )}&output=embed`,
  },

  // VERIFY: sources conflict — official site shows "09:00 – 20:00" on the
  // homepage and "Mon–Sat 11am–8pm / Sun closed" on its contact page; Yelp
  // shows Fri 9–8 / Sat 9–6 only. Showing the official contact-page schedule
  // with a soft confirm note until the salon settles it.
  hoursConfirmed: false,
  hours: [
    { day: 'Mon - Sat', hours: '11:00 AM - 8:00 PM' },
    { day: 'Sun', hours: 'Closed' },
  ],
  hoursNote: 'Hours vary by stylist and season, so call or book online to confirm.',

  nav: [
    { label: 'Home', to: '/' },
    { label: 'Services', to: '/services' },
    { label: 'About', to: '/about' },
    { label: 'Gallery & Events', to: '/gallery' },
    { label: 'Press', to: '/press' },
    { label: 'Contact', to: '/contact' },
  ],

  seo: {
    titleTemplate: '%s · OXY Hair Salon & Gallery, Santa Cruz',
    defaultTitle: 'OXY Hair Salon & Gallery · Visagiste Hair Studio in Downtown Santa Cruz',
    defaultDescription:
      'French visagiste hair studio and art gallery on Cathcart Street in Downtown Santa Cruz. Precision cuts, balayage, vivid creative color, extensions, and First Friday art shows.',
    ogImage: '/og-image.png', // TODO: generate once final hero art exists
    keywords: [
      'hair salon Santa Cruz',
      'balayage Santa Cruz',
      'vivid hair color Santa Cruz',
      'creative hair color',
      'hair extensions Santa Cruz',
      'French stylist visagiste',
      'downtown Santa Cruz salon',
      'First Friday Santa Cruz',
    ],
  },
}

/** Convenience: one formatted address string. */
export const formattedAddress = fullAddress
