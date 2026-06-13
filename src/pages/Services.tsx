import type { ComponentType } from 'react'
import { Seo } from '../components/Seo'
import { ButtonLink } from '../components/ButtonLink'
import { BookCta } from '../components/BookCta'
import { Droplet, Eye, Layers, Scissors, Sparkles, Star } from '../components/icons'
import type { IconProps } from '../components/icons'
import { site } from '../data/site'
import { serviceCategories, servicesIntro } from '../data/services'

const categoryIcon: Record<string, ComponentType<IconProps>> = {
  cuts: Scissors,
  color: Droplet,
  creative: Sparkles,
  extensions: Layers,
  treatments: Star,
  consultation: Eye,
}

export function Services() {
  return (
    <>
      <Seo
        title="Services"
        description="Precision cuts, balayage and dimensional color, OXY's signature vivid creative color, extensions, treatments, and visagiste consultations in Downtown Santa Cruz. Prices confirmed at consultation."
      />

      {/* Page header */}
      <section className="bg-noir">
        <div className="container-edit py-16 sm:py-20 lg:py-24">
          <p className="eyebrow mb-6">The menu</p>
          <h1 className="poster max-w-4xl text-[clamp(2.6rem,7vw,5rem)] text-bone">
            Composed to the person in the chair.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-ash">{servicesIntro}</p>

          {/* Jump nav */}
          <nav aria-label="Service categories" className="mt-9 flex flex-wrap gap-x-6 gap-y-2">
            {serviceCategories.map((cat) => (
              <a
                key={cat.id}
                href={`#${cat.id}`}
                className="font-brand text-[0.74rem] font-semibold tracking-[0.16em] text-ash uppercase underline decoration-line decoration-1 underline-offset-4 hover:text-crimson hover:decoration-crimson"
              >
                {cat.title}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* Category sections */}
      {serviceCategories.map((cat, i) => {
        const Icon = categoryIcon[cat.id] ?? Star
        return (
          <section
            key={cat.id}
            id={cat.id}
            className={`scroll-mt-24 ${i % 2 === 1 ? 'bg-charcoal' : 'bg-noir'}`}
          >
            <div className="container-edit grid gap-10 py-14 sm:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
              <header className="lg:sticky lg:top-24 lg:self-start">
                <div className="flex items-center gap-3">
                  <Icon size={26} className="text-crimson" />
                  <span aria-hidden className="exhibit-no text-4xl">
                    {cat.number}
                  </span>
                </div>
                <h2 className="font-display mt-3 text-3xl font-medium text-bone sm:text-4xl">
                  {cat.title}
                </h2>
                <p className="mt-4 max-w-sm text-[0.97rem] leading-relaxed text-ash">{cat.blurb}</p>
              </header>

              <ul className="border-t border-line">
                {cat.items.map((item) => (
                  <li
                    key={item.name}
                    className="flex items-baseline justify-between gap-6 border-b border-line py-5"
                  >
                    <div className="min-w-0">
                      <h3 className="flex flex-wrap items-center gap-2 font-display text-xl font-medium text-bone">
                        {item.name}
                        {item.signature && (
                          <span className="inline-flex items-center gap-1 align-middle">
                            <span aria-hidden className="block h-1.5 w-1.5 bg-lilac" />
                            <span className="placard !text-lilac">Signature</span>
                          </span>
                        )}
                      </h3>
                      {item.description && (
                        <p className="mt-1 text-[0.95rem] text-ash">{item.description}</p>
                      )}
                    </div>
                    <span className="shrink-0 font-brand text-[0.78rem] font-semibold tracking-[0.12em] whitespace-nowrap text-crimson-soft uppercase tabular-nums">
                      {item.price}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )
      })}

      {/* Pricing note */}
      <section className="bg-noir">
        <div className="container-edit py-12">
          <div className="border border-line bg-graphite p-6 sm:p-8">
            <p className="text-[0.97rem] leading-relaxed text-ash">
              <span className="font-semibold text-bone">On pricing:</span> creative and corrective
              color is always quoted after a consultation, because the work depends entirely on your
              hair’s history and goal. Have a number in mind? Bring it to the consult and we’ll be
              straight with you about what’s possible.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href={site.booking.url}>Book a consultation</ButtonLink>
              <ButtonLink href={site.contact.phoneHref} variant="outline">
                Call {site.contact.phoneDisplay}
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <BookCta title="Start with a consultation." />
    </>
  )
}
