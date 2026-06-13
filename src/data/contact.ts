// =============================================================================
// CONTACT PAGE CONTENT
// -----------------------------------------------------------------------------
// Inquiry options, consent text, and page copy. The form is FRONTEND-ONLY —
// see the TODO in ContactForm.tsx to wire a real backend (Formspree / Netlify
// Forms / Resend) before launch.
// =============================================================================

export const contact = {
  intro: {
    eyebrow: 'Contact & Book',
    title: 'Come in. Let’s make something.',
    standfirst:
      'The fastest way to a chair is to book online. For consultations, creative color, extensions, events, or press, send a note and we’ll come back to you.',
  },

  inquiryTypes: [
    'Booking',
    'Consultation',
    'Creative / Vivid Color',
    'Extensions',
    'Event / Press',
    'Other',
  ] as const,

  consentText:
    'I agree to be contacted about my enquiry. (We don’t share your details, and this concept form doesn’t send anywhere yet.)',
}

export type InquiryType = (typeof contact.inquiryTypes)[number]
