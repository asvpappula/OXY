// =============================================================================
// LOOKBOOK — signature cut & color work
// -----------------------------------------------------------------------------
// Data-driven gallery entries. EVERY image is a labeled placeholder — no
// scraped or client photography. Replace `image` with an approved asset path
// when provided; until then components render the PlaceholderImage slot using
// `placeholderLabel`.
// =============================================================================

export interface LookbookEntry {
  id: string
  /** Catalogue number shown on the placard. */
  no: string
  technique: string
  /** One-line caption — the "what we did". */
  caption: string
  stylist: string
  /** True for vivid/creative color — gets the vivid "red dot" marker. */
  signature?: boolean
  /** Approved image path, or null to render the placeholder. */
  image?: string | null
  placeholderLabel: string
  aspect?: '3/4' | '4/5' | '1/1'
}

export const lookbook: LookbookEntry[] = [
  {
    id: 'lb-01',
    no: 'Nº 01',
    technique: 'Balayage',
    caption: 'Lived-in blonde, hand-painted to grow out soft',
    stylist: 'OXY studio',
    image: null,
    placeholderLabel: 'Balayage, lived-in blonde',
    aspect: '3/4',
  },
  {
    id: 'lb-02',
    no: 'Nº 02',
    technique: 'Vivid Color',
    caption: 'Turquoise melt over platinum base',
    stylist: 'OXY studio',
    signature: true,
    image: null,
    placeholderLabel: 'Turquoise vivid color melt',
    aspect: '3/4',
  },
  {
    id: 'lb-03',
    no: 'Nº 03',
    technique: 'Precision Cut',
    caption: 'Architectural bob, cut to the jaw',
    stylist: 'OXY studio',
    image: null,
    placeholderLabel: 'Precision architectural bob',
    aspect: '3/4',
  },
  {
    id: 'lb-04',
    no: 'Nº 04',
    technique: 'Creative Color',
    caption: 'Magenta-to-violet, fashion-forward',
    stylist: 'OXY studio',
    signature: true,
    image: null,
    placeholderLabel: 'Magenta to violet creative color',
    aspect: '3/4',
  },
  {
    id: 'lb-05',
    no: 'Nº 05',
    technique: 'Extensions',
    caption: 'Added length, color-matched and cut to disappear',
    stylist: 'OXY studio',
    image: null,
    placeholderLabel: 'Seamless extensions, added length',
    aspect: '3/4',
  },
  {
    id: 'lb-06',
    no: 'Nº 06',
    technique: 'Platinum',
    caption: 'Root-to-tip platinum, kept bright',
    stylist: 'OXY studio',
    signature: true,
    image: null,
    placeholderLabel: 'Root to tip platinum blonde',
    aspect: '3/4',
  },
  {
    id: 'lb-07',
    no: 'Nº 07',
    technique: 'Curly Cut',
    caption: 'Shaped to the curl pattern, dry-cut',
    stylist: 'OXY studio',
    image: null,
    placeholderLabel: 'Curly hair shaped to pattern',
    aspect: '3/4',
  },
  {
    id: 'lb-08',
    no: 'Nº 08',
    technique: 'Color Correction',
    caption: 'Reclaimed from a box-dye mishap',
    stylist: 'OXY studio',
    signature: true,
    image: null,
    placeholderLabel: 'Color correction transformation',
    aspect: '3/4',
  },
]

/** A short strip for the home page. */
export const lookbookFeatured = lookbook.slice(0, 4)
