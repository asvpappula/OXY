import { useEffect } from 'react'
import { site } from '../data/site'
import { confirmedSocials } from '../data/social'

const SCRIPT_ID = 'oxy-jsonld'

/**
 * HairSalon structured data, built from site data. Fields known to be
 * unconfirmed carry VERIFY notes in src/data/site.ts (hours, established,
 * email); they ship here because search engines prefer presence + later
 * correction over absence, but MUST be confirmed before a real launch.
 */
export function JsonLd() {
  useEffect(() => {
    const dayMap: Record<string, string[]> = {
      'Mon - Sat': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      Sun: ['Sunday'],
    }

    const data = {
      '@context': 'https://schema.org',
      '@type': 'HairSalon',
      '@id': site.url,
      name: site.name,
      alternateName: site.shortName,
      description: site.seo.defaultDescription,
      slogan: site.tagline,
      url: site.url,
      telephone: '+1-831-316-7791',
      foundingDate: String(site.established), // VERIFY
      priceRange: '$$', // TODO: confirm with the salon — never shown as a price in the UI
      address: {
        '@type': 'PostalAddress',
        streetAddress: site.location.street,
        addressLocality: site.location.city,
        addressRegion: site.location.region,
        postalCode: site.location.postalCode,
        addressCountry: site.location.country,
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: site.location.geo.lat,
        longitude: site.location.geo.lng,
      },
      openingHoursSpecification: site.hours
        .filter((row) => row.hours.toLowerCase() !== 'closed')
        .map((row) => {
          const [opens, closes] = row.hours.split(' - ').map((s) => s.trim())
          return {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: dayMap[row.day] ?? row.day,
            opens,
            closes,
          }
        }),
      areaServed: ['Santa Cruz', 'Capitola', 'Soquel', 'Aptos', 'Scotts Valley'],
      sameAs: confirmedSocials.map((s) => s.href),
    }

    let el = document.getElementById(SCRIPT_ID) as HTMLScriptElement | null
    if (!el) {
      el = document.createElement('script')
      el.id = SCRIPT_ID
      el.type = 'application/ld+json'
      document.head.appendChild(el)
    }
    el.textContent = JSON.stringify(data)
  }, [])

  return null
}
