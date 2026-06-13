import { Seo } from '../components/Seo'
import { ButtonLink } from '../components/ButtonLink'
import { ContactForm } from '../components/ContactForm'
import { FindUs } from '../components/FindUs'
import { Calendar, Mail, Phone } from '../components/icons'
import { contact } from '../data/contact'
import { site } from '../data/site'

export function Contact() {
  return (
    <>
      <Seo
        title="Contact & Book"
        description="Book online, call, or visit OXY Hair Salon & Gallery at 227 Cathcart Street in Downtown Santa Cruz. Send an enquiry for consultations, creative color, extensions, events, or press."
      />

      {/* Header */}
      <section className="bg-noir">
        <div className="container-edit py-16 sm:py-20 lg:py-24">
          <p className="eyebrow mb-6">{contact.intro.eyebrow}</p>
          <h1 className="poster max-w-4xl text-[clamp(2.6rem,7vw,5rem)] text-bone">
            {contact.intro.title}
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-ash">
            {contact.intro.standfirst}
          </p>
        </div>
      </section>

      {/* Booking panel — the primary action, first */}
      <section className="bg-charcoal">
        <div className="container-edit grid gap-6 py-14 sm:py-16 lg:grid-cols-3">
          <article className="flex flex-col border border-crimson/40 bg-graphite p-7">
            <Calendar className="text-crimson" />
            <h2 className="font-display mt-4 text-2xl font-medium text-bone">Book online</h2>
            <p className="mt-2 flex-1 text-[0.95rem] leading-relaxed text-ash">
              The fastest way in. Pick a service and a time on the salon’s booking system.
            </p>
            <div className="mt-5">
              <ButtonLink href={site.booking.url}>Book now</ButtonLink>
            </div>
          </article>

          <article className="flex flex-col border border-line bg-graphite p-7">
            <Phone className="text-crimson" />
            <h2 className="font-display mt-4 text-2xl font-medium text-bone">Call the salon</h2>
            <p className="mt-2 flex-1 text-[0.95rem] leading-relaxed text-ash">
              Questions, consultations, or same-week availability, give us a ring.
            </p>
            <div className="mt-5 space-y-1">
              <a href={site.contact.phoneHref} className="link-edit block text-lg">
                {site.contact.phoneDisplay}
              </a>
              <a
                href={site.contact.phoneTollFreeHref}
                className="block text-[0.9rem] text-ash hover:text-bone"
              >
                Toll-free {site.contact.phoneTollFreeDisplay}
              </a>
            </div>
          </article>

          <article className="flex flex-col border border-line bg-graphite p-7">
            <Mail className="text-crimson" />
            <h2 className="font-display mt-4 text-2xl font-medium text-bone">Email</h2>
            <p className="mt-2 flex-1 text-[0.95rem] leading-relaxed text-ash">
              For press, events, or anything that needs a paper trail.
            </p>
            <div className="mt-5">
              <a href={`mailto:${site.contact.email}`} className="link-edit break-all text-[0.98rem]">
                {site.contact.email}
              </a>
              {!site.contact.emailVerified && (
                <p className="mt-1 text-[0.78rem] text-ash-dim">Email to be confirmed with the salon.</p>
              )}
            </div>
          </article>
        </div>

        {/* Cancellation policy — verbatim from the official site */}
        <div className="container-edit pb-14 sm:pb-16">
          <p className="border-l-2 border-crimson/60 bg-noir/40 px-5 py-4 text-[0.9rem] leading-relaxed text-ash">
            <span className="font-brand text-[0.7rem] font-semibold tracking-[0.16em] text-ash uppercase">
              Please note:{' '}
            </span>
            {site.booking.cancellationPolicy}
          </p>
        </div>
      </section>

      {/* Enquiry form + find us */}
      <section className="bg-noir">
        <div className="container-edit grid gap-12 py-16 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <h2 className="font-display text-3xl font-medium text-bone">Send an enquiry</h2>
            <p className="mt-2 mb-8 max-w-md text-[0.95rem] text-ash">
              Not sure what to book? Tell us what you’re after and we’ll point you the right way.
            </p>
            <ContactForm />
          </div>

          <div>
            <h2 className="font-display text-3xl font-medium text-bone">Find us</h2>
            <p className="mt-2 mb-8 text-[0.95rem] text-ash">{site.location.walkNote}</p>
            <FindUs />
          </div>
        </div>
      </section>
    </>
  )
}
