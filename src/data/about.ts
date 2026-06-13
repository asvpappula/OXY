// =============================================================================
// ABOUT PAGE CONTENT
// -----------------------------------------------------------------------------
// The Paris → San Francisco → Santa Cruz arc and visagiste philosophy. Specific
// biographical claims (Lew Gallo debut, sister salon, 2001 founding) are from
// research listings, NOT the official site — they carry VERIFY markers and are
// phrased softly. Celebrity/model history is omitted until credibly sourced.
// =============================================================================

export const about = {
  intro: {
    eyebrow: 'About OXY',
    title: 'One approach to hair, brought a long way west.',
    standfirst:
      'OXY Hair Salon & Gallery is built on the visagiste tradition: the European idea that hair is designed to the face, not ordered off a menu. Here is where it comes from, and what it means in the chair.',
  },

  // Timeline as catalogue entries. Visible copy is kept soft; specifics carry
  // VERIFY comments and are confirmed with the salon before launch.
  timeline: [
    {
      year: 'Paris',
      title: 'A visagiste’s training',
      // VERIFY: Paris training per directory research, not the official site.
      body:
        'A grounding in the visagiste discipline: the stylist as portraitist, designing hair to the architecture of the face.',
    },
    {
      year: 'Bay Area',
      title: 'West to California',
      // VERIFY: early-’90s arrival and San Francisco debut are from research listings.
      body:
        'That training travels to the Bay Area, building a reputation for cuts that suit the person rather than the trend.',
    },
    {
      year: 'Est. 2001',
      title: 'OXY opens in Santa Cruz',
      // VERIFY: founding year (2001) is from directory listings.
      body:
        'OXY Hair Salon & Gallery takes root on Cathcart Street, a block off Pacific Avenue and a short walk from the ocean. Salon on one side of the room, gallery on the other.',
    },
    {
      year: 'Today',
      title: 'Salon & gallery',
      body:
        'A working studio for cuts, dimensional color, and the vivid creative work OXY is known for, and a First Friday gallery for Santa Cruz artists, music, and the occasional fashion night.',
    },
  ],

  philosophy: {
    eyebrow: 'The philosophy',
    title: 'Visagiste: design to the face.',
    body: [
      'A visagiste reads four things before lifting the scissors: the shape of the face, the bone structure under it, the texture of the hair, and how much of it there is. The cut and the color follow from that read, not from a reference photo.',
      'It’s slower at the start. There’s a real consultation, real questions about your life and how much time you actually spend on your hair. But it’s why the result tends to look like it was always meant to be yours.',
    ],
  },

  gallery: {
    eyebrow: 'The gallery ethos',
    title: 'A salon that gives the walls away.',
    body:
      'The “& Gallery” isn’t decoration. OXY hangs local artists, opens its doors for First Friday, and turns the floor over to DJs and designers through the season. A salon is already a place people gather and talk, and OXY leans all the way into it.',
  },

  // VERIFY: a Peninsula "sister salon" appears in research but not on the
  // official site. Omitted from visible copy until confirmed — surface it here
  // only when the salon verifies it.
  sisterSalon: '',
}
