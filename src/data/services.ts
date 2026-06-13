// =============================================================================
// SERVICE MENU
// -----------------------------------------------------------------------------
// Categories and service names are drawn from the official site, Yelp, and the
// brief's research. NO PRICES ARE INVENTED. Where a price is unknown the slot
// reads "Consultation" or "Ask for availability"; set real numbers only once
// confirmed with the salon (then flip `price` to e.g. "from $95").
//
// `signature: true` marks OXY's differentiating creative/vivid color work.
// =============================================================================

export interface ServiceItem {
  name: string
  description?: string
  /** Display string only — "Consultation", "Ask for availability", or "from $TODO". */
  price: string
  signature?: boolean
}

export interface ServiceCategory {
  id: string
  /** Catalogue numeral, e.g. "01". */
  number: string
  title: string
  blurb: string
  items: ServiceItem[]
}

export const servicesIntro =
  'Every service begins with a read: the face in the mirror, the bone structure beneath it, the texture and density of the hair. The visagiste approach means nothing here is off a menu in the usual sense; it’s composed for you. Prices are confirmed at consultation.'

// TODO: confirm every price with the salon before launch. All values are
// intentionally non-numeric placeholders so nothing fictional is published.
export const serviceCategories: ServiceCategory[] = [
  {
    id: 'cuts',
    number: '01',
    title: 'Cuts & Shaping',
    blurb:
      'A precision cut designed to your face and how you actually wear your hair, not a template. Includes consultation, wash, and finish.',
    items: [
      { name: 'Women’s Cut & Style', description: 'Shape, cut, and blow-dry finish.', price: 'Consultation' },
      { name: 'Men’s Cut', description: 'Scissor or clipper, styled to finish.', price: 'Consultation' },
      { name: 'Curly & Textured Cut', description: 'Cut to the curl pattern, dry or wet method.', price: 'Consultation' },
      { name: 'Precision Bob / Pixie', description: 'Sharp, architectural short shapes.', price: 'Consultation' },
      { name: 'Children’s Cut', description: 'For our younger guests.', price: 'Consultation' },
      { name: 'Fringe / Clean-up Trim', description: 'Between-visit tidy.', price: 'Ask for availability' },
    ],
  },
  {
    id: 'color',
    number: '02',
    title: 'Color',
    blurb:
      'Dimensional, lived-in color: balayage, ombré, and highlights placed by hand to grow out beautifully.',
    items: [
      { name: 'Balayage', description: 'Hand-painted, sun-grown dimension.', price: 'Consultation' },
      { name: 'Ombré / Sombré', description: 'Graduated root-to-tip melt.', price: 'Consultation' },
      { name: 'Foil Highlights / Lowlights', description: 'Partial or full.', price: 'Consultation' },
      { name: 'All-Over / Single-Process Color', description: 'Full coverage or refresh.', price: 'Consultation' },
      { name: 'Gloss & Toner', description: 'Shine, tone correction, or a color refresh.', price: 'Ask for availability' },
      { name: 'Grey Blending', description: 'Soft, low-maintenance coverage.', price: 'Consultation' },
    ],
  },
  {
    id: 'creative',
    number: '03',
    title: 'Creative & Vivid Color',
    blurb:
      'OXY’s signature. Turquoise, mint, platinum, magenta, violet: fashion color, color correction, and full transformations. Always by consultation.',
    items: [
      { name: 'Vivid / Fashion Color', description: 'Turquoise, mint, magenta, violet, and beyond.', price: 'Consultation', signature: true },
      { name: 'Platinum / Bright Blonde', description: 'Lift to platinum, root to ends.', price: 'Consultation', signature: true },
      { name: 'Color Correction', description: 'Reworking previous color. Booked after a consult.', price: 'Consultation', signature: true },
      { name: 'Full Creative Transformation', description: 'A from-scratch reinvention.', price: 'Consultation', signature: true },
    ],
  },
  {
    id: 'extensions',
    number: '04',
    title: 'Hair Extensions',
    blurb:
      'Added length and density, color-matched and cut in so the join disappears.',
    items: [
      { name: 'Extension Consultation', description: 'Method, color match, and quote.', price: 'Consultation' },
      { name: 'Application & Blend', description: 'Fitted and cut to blend seamlessly.', price: 'Ask for availability' },
      { name: 'Move-Up / Maintenance', description: 'Periodic repositioning.', price: 'Ask for availability' },
    ],
  },
  {
    id: 'treatments',
    number: '05',
    title: 'Treatments & Occasions',
    blurb:
      'Conditioning treatments, blow-outs, and special-occasion styling for weddings and events.',
    items: [
      { name: 'Blow-Out & Style', description: 'Wash and finished style.', price: 'Ask for availability' },
      { name: 'Bond / Conditioning Treatment', description: 'Strength and shine, added to any service.', price: 'Ask for availability' },
      { name: 'Special-Occasion Styling', description: 'Updos and event hair.', price: 'Consultation' },
      { name: 'Bridal (Trial + Day-of)', description: 'Booked in advance.', price: 'Consultation' },
    ],
  },
  {
    id: 'consultation',
    number: '06',
    title: 'Visagiste Consultation',
    blurb:
      'New here, planning a big change, or correcting past work? Start with a sit-down. We read your face, hair, and lifestyle, then plan the work and the cost together.',
    items: [
      { name: 'New-Guest Consultation', description: 'Complimentary, no obligation.', price: 'Complimentary' },
      { name: 'Creative Color Consultation', description: 'For vivid and correction work.', price: 'Complimentary' },
    ],
  },
]
