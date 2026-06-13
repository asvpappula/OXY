import { site } from '../data/site'
import { ButtonLink } from './ButtonLink'

interface BookCtaProps {
  /** Override the band headline per page. */
  title?: string
  note?: string
}

/**
 * The closing CTA band — crimson wall, poster headline, single primary action.
 * Booking is the #1 conversion: this band ends every page.
 */
export function BookCta({ title = 'Sit down. Be seen. Express yourself.', note }: BookCtaProps) {
  return (
    <section aria-labelledby="book-cta-heading" className="bg-crimson text-bone">
      <div className="container-edit py-16 text-center sm:py-24">
        <p className="eyebrow mb-4 !text-bone/70">{site.taglineAlt}</p>
        <h2
          id="book-cta-heading"
          className="poster mx-auto max-w-3xl text-[clamp(2.2rem,5.5vw,4rem)] text-bone"
        >
          {title}
        </h2>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <ButtonLink
            href={site.booking.url}
            className="!bg-bone !text-crimson hover:!bg-noir hover:!text-bone"
          >
            Book an appointment
          </ButtonLink>
          <a
            href={site.contact.phoneHref}
            className="inline-flex min-h-11 items-center px-2 text-[0.95rem] text-bone/85 underline decoration-bone/40 underline-offset-4 hover:text-bone hover:decoration-bone"
          >
            or call {site.contact.phoneDisplay}
          </a>
        </div>
        <p className="mt-6 text-[0.85rem] text-bone/65">{note ?? site.hoursNote}</p>
      </div>
    </section>
  )
}
