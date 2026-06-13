// =============================================================================
// HOME PAGE CONTENT
// -----------------------------------------------------------------------------
// Editorial copy for the home page sections. Kept out of components so it can
// be edited without touching layout. Hero/philosophy copy is original writing
// in the brand's voice; taglines reference the official site (see site.ts).
// =============================================================================

export const home = {
  hero: {
    eyebrow: 'Le Visagiste · Downtown Santa Cruz',
    // Editorial headline; italic words get the Bodoni italic treatment in the component.
    headlineLead: 'Hair designed to the',
    headlineEmphasis: 'face that wears it.',
    standfirst:
      'OXY is a French visagiste hair studio and a working art gallery on Cathcart Street: precision cuts, dimensional color, and vivid creative work, in a room that turns into a First Friday show after dark.',
    verticalLabel: 'Est. 2001 · Santa Cruz, CA',
  },

  philosophy: {
    eyebrow: 'The visagiste difference',
    title: 'We read the face before we touch the hair.',
    body: [
      'Visagiste is an old European idea: the stylist designs hair the way a portraitist designs a frame, to the face, the bone structure, the texture, and the density in front of them. Not to a photo on your phone, and not to whatever’s trending.',
      'It’s why a consultation comes first, why two people never leave with the same cut, and why the result tends to look inevitable, like it was always going to be yours.',
    ],
    reads: [
      { label: 'Face', note: 'shape, proportion, the angles that catch light' },
      { label: 'Bone structure', note: 'where weight should fall and lift' },
      { label: 'Texture', note: 'wave, curl, coarseness, worked with rather than against' },
      { label: 'Density', note: 'how much hair there is, and how it moves' },
    ],
  },

  servicesOverview: {
    eyebrow: 'What we do',
    title: 'A short menu, composed for you.',
    standfirst:
      'Cuts and shaping, dimensional color, and the vivid creative work OXY is known for, plus extensions, treatments, and occasion styling.',
  },

  gallery: {
    eyebrow: 'The “& Gallery”',
    title: 'A salon by day. A gallery after dark.',
    body: [
      'The other half of OXY is on the walls. Local artists, First Friday openings, the occasional DJ night and fashion showcase. The chairs slide back and the room becomes something else.',
      'It’s the part you can’t book. You just show up.',
    ],
  },

  about: {
    eyebrow: 'About',
    title: 'Paris, by way of the California coast.',
    body: 'A Parisian visagiste’s training, brought to Santa Cruz and set down a block from the ocean. The story of OXY is the story of one approach to hair: patient, exacting, a little bit artful.',
  },
} as const
