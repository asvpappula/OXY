import { Link } from 'react-router-dom'
import { Seo } from '../components/Seo'
import { Section } from '../components/Section'
import { ButtonLink } from '../components/ButtonLink'
import { BookCta } from '../components/BookCta'
import { FindUs } from '../components/FindUs'
import { LookbookCard } from '../components/LookbookCard'
import { EventCard } from '../components/EventCard'
import { PlaceholderImage } from '../components/PlaceholderImage'
import type { ComponentType } from 'react'
import { ArrowRight, Droplet, Eye, Layers, Scissors, Sparkles, Star } from '../components/icons'
import type { IconProps } from '../components/icons'
import { home } from '../data/home'
import { site } from '../data/site'
import { lookbookFeatured } from '../data/lookbook'
import { serviceCategories } from '../data/services'
import { events } from '../data/events'
import { featuredPress } from '../data/press'

// Map service categories to line icons (kept in the view, not the data).
const categoryIcon: Record<string, ComponentType<IconProps>> = {
  cuts: Scissors,
  color: Droplet,
  creative: Sparkles,
  extensions: Layers,
  treatments: Star,
  consultation: Eye,
}

// Torn-paper edge between the dark panel and the hero image (desktop only).
const tornEdge =
  'lg:[clip-path:polygon(10%_0,100%_0,100%_100%,0_100%,7%_82%,13%_64%,4%_48%,11%_30%,5%_14%)]'

export function Home() {
  return (
    <>
      <Seo fullTitle={site.seo.defaultTitle} description={site.seo.defaultDescription} />

      {/* ---- Hero ---------------------------------------------------------- */}
      <section className="relative overflow-hidden bg-noir">
        <div className="container-edit grid items-center gap-10 py-14 sm:py-16 lg:grid-cols-[1.02fr_0.98fr] lg:gap-8 lg:py-24">
          <div className="relative order-2 lg:order-1">
            <p className="eyebrow mb-6">{home.hero.eyebrow}</p>
            <h1 className="poster text-[clamp(2.9rem,8vw,5.75rem)] text-bone">
              Hair is <span className="text-crimson">art.</span>
              <br />
              We are the <span className="text-crimson">gallery.</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-ash sm:text-xl">
              {home.hero.standfirst}
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <ButtonLink href={site.booking.url}>Book an appointment</ButtonLink>
              <ButtonLink to="/services" variant="outline">
                View services
              </ButtonLink>
            </div>
          </div>

          {/* Hero image — framed placeholder with a torn left edge on desktop */}
          <div className="relative order-1 lg:order-2">
            <div className={`overflow-hidden ${tornEdge}`}>
              <PlaceholderImage
                label="OXY studio, gallery interior, hero photography"
                aspect="4/5"
                tone="lilac"
                quiet
                className="lg:aspect-[4/5]"
              />
            </div>
            <div className="absolute -bottom-4 left-4 bg-crimson px-5 py-3 sm:left-8">
              <p className="font-brand text-[0.58rem] font-semibold tracking-[0.22em] text-bone/80 uppercase">
                On the wall now
              </p>
              <p className="font-display text-lg text-bone italic">First Friday show</p>
            </div>
          </div>
        </div>
      </section>

      {/* ---- Made to express (signature work strip) ----------------------- */}
      <Section
        eyebrow="Made to express"
        title="Recent work from the chair."
        number="01"
        tone="charcoal"
        standfirst="A rotating look at cuts and color leaving the studio. Photography is placeholder until the salon’s own work is added."
      >
        <div className="grid grid-cols-2 gap-5 sm:gap-6 lg:grid-cols-4">
          {lookbookFeatured.map((entry) => (
            <LookbookCard key={entry.id} entry={entry} />
          ))}
        </div>
        <div className="mt-10">
          <Link
            to="/gallery"
            className="inline-flex items-center gap-2 font-brand text-[0.78rem] font-semibold tracking-[0.18em] text-crimson-soft uppercase hover:text-bone"
          >
            See the full lookbook <ArrowRight size={16} />
          </Link>
        </div>
      </Section>

      {/* ---- Visagiste philosophy ----------------------------------------- */}
      <Section number="02">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <p className="eyebrow mb-5">{home.philosophy.eyebrow}</p>
            <h2 className="font-display text-[clamp(2rem,4vw,3rem)] font-medium text-bone">
              {home.philosophy.title}
            </h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-ash">
              {home.philosophy.body.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
            <div className="mt-8">
              <ButtonLink to="/about" variant="ghost">
                The visagiste story →
              </ButtonLink>
            </div>
          </div>

          <ul className="grid gap-px self-start border border-line bg-line sm:grid-cols-2">
            {home.philosophy.reads.map((read, i) => (
              <li key={read.label} className="bg-graphite p-7">
                <span aria-hidden className="exhibit-no text-3xl">
                  {`0${i + 1}`}
                </span>
                <h3 className="font-display mt-2 text-2xl font-medium text-bone">{read.label}</h3>
                <p className="mt-1.5 text-[0.95rem] text-ash">{read.note}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* ---- Services overview -------------------------------------------- */}
      <Section
        eyebrow={home.servicesOverview.eyebrow}
        title={home.servicesOverview.title}
        standfirst={home.servicesOverview.standfirst}
        number="03"
        tone="charcoal"
      >
        <ul className="border-t border-line">
          {serviceCategories.map((cat) => {
            const Icon = categoryIcon[cat.id] ?? Star
            return (
              <li key={cat.id}>
                <Link
                  to={`/services#${cat.id}`}
                  className="group flex items-center gap-4 border-b border-line py-5 transition-colors hover:bg-graphite sm:gap-8 sm:py-6"
                >
                  <Icon size={22} className="shrink-0 text-crimson" />
                  <span className="font-display text-2xl font-medium text-bone sm:text-3xl">
                    {cat.title}
                  </span>
                  <span className="ml-auto hidden max-w-md text-right text-[0.95rem] text-ash md:block">
                    {cat.blurb}
                  </span>
                  <ArrowRight
                    size={18}
                    className="shrink-0 text-crimson transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </li>
            )
          })}
        </ul>
        <div className="mt-10">
          <ButtonLink to="/services">See full menu</ButtonLink>
        </div>
      </Section>

      {/* ---- Gallery & Events feature (the differentiator) ---------------- */}
      <section className="bg-noir">
        <div className="container-edit grid gap-12 py-16 sm:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <p className="eyebrow mb-5">{home.gallery.eyebrow}</p>
            <h2 className="poster text-[clamp(2.2rem,5vw,3.75rem)] text-bone">
              {home.gallery.title}
            </h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-ash">
              {home.gallery.body.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
            <div className="mt-9">
              <ButtonLink to="/gallery">Gallery &amp; events</ButtonLink>
            </div>
          </div>

          <div className="grid gap-5 self-center sm:grid-cols-2 lg:grid-cols-1">
            {events.slice(0, 2).map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </div>
      </section>

      {/* ---- Find us ------------------------------------------------------- */}
      <Section
        title="227 Cathcart Street, Downtown."
        standfirst={site.location.walkNote}
        number="04"
        tone="charcoal"
      >
        <FindUs />
      </Section>

      {/* ---- About + Press preview ---------------------------------------- */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col">
            <p className="placard mb-5">{home.about.eyebrow}</p>
            <h2 className="font-display text-3xl font-medium text-bone sm:text-4xl">
              {home.about.title}
            </h2>
            <p className="mt-5 flex-1 text-lg leading-relaxed text-ash">{home.about.body}</p>
            <div className="mt-7">
              <ButtonLink to="/about" variant="outline">
                Read about OXY
              </ButtonLink>
            </div>
          </div>

          <div className="flex flex-col">
            <p className="placard mb-5">In the press</p>
            <div className="flex flex-1 flex-col border border-line bg-graphite p-6">
              <span className="placard !text-bone">{featuredPress.outlet}</span>
              <h3 className="font-display mt-2 text-2xl font-medium text-bone">
                {featuredPress.title}
              </h3>
              <p className="mt-2 flex-1 text-[0.95rem] leading-relaxed text-ash">
                {featuredPress.snippet}
              </p>
              <div className="mt-5">
                <Link
                  to="/press"
                  className="inline-flex items-center gap-2 font-brand text-[0.74rem] font-semibold tracking-[0.18em] text-crimson-soft uppercase hover:text-bone"
                >
                  All press <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <BookCta />
    </>
  )
}
