import { Seo } from '../components/Seo'
import { Section } from '../components/Section'
import { ButtonLink } from '../components/ButtonLink'
import { BookCta } from '../components/BookCta'
import { LookbookCard } from '../components/LookbookCard'
import { EventCard } from '../components/EventCard'
import { site } from '../data/site'
import { lookbook } from '../data/lookbook'
import { events, eventsCallout, eventsIntro } from '../data/events'

export function Gallery() {
  return (
    <>
      <Seo
        title="Gallery & Events"
        description="OXY's lookbook of cut and creative color work, plus First Friday art shows, DJ nights, and fashion showcases in Downtown Santa Cruz. A salon by day, a gallery after dark."
      />

      {/* Header */}
      <section className="bg-noir">
        <div className="container-edit py-16 sm:py-20 lg:py-24">
          <p className="eyebrow mb-6">Gallery &amp; Events</p>
          <h1 className="poster max-w-4xl text-[clamp(2.6rem,7vw,5rem)] text-bone">
            A salon by day. A gallery after dark.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-ash">{eventsIntro}</p>
        </div>
      </section>

      {/* Lookbook */}
      <Section
        eyebrow="The lookbook"
        title="Cut & color, framed."
        number="01"
        tone="charcoal"
        standfirst="Every image is a labeled placeholder until the salon’s own photography is added. No scraped or client photos appear in this concept."
      >
        <div className="grid grid-cols-2 gap-5 sm:gap-6 lg:grid-cols-4">
          {lookbook.map((entry) => (
            <LookbookCard key={entry.id} entry={entry} />
          ))}
        </div>
      </Section>

      {/* Events */}
      <Section eyebrow="On the calendar" title="First Fridays, DJ nights, and shows." number="02">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {events.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>

        {/* Host callout */}
        <div className="mt-12 border border-line bg-graphite p-7 sm:p-9">
          <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <h3 className="font-display text-2xl font-medium text-bone">Show your work at OXY.</h3>
              <p className="mt-2 max-w-2xl text-[0.97rem] leading-relaxed text-ash">
                {eventsCallout}
              </p>
            </div>
            <ButtonLink to="/contact">Get in touch</ButtonLink>
          </div>
        </div>

        <p className="mt-6 text-[0.85rem] text-ash-dim">
          Event details and artist names are illustrative placeholders until the salon confirms its
          calendar.
        </p>
      </Section>

      <BookCta title="Book a chair. Catch a show." note={site.hoursNote} />
    </>
  )
}
