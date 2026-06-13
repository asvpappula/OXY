import { Seo } from '../components/Seo'
import { Section } from '../components/Section'
import { ButtonLink } from '../components/ButtonLink'
import { BookCta } from '../components/BookCta'
import { PlaceholderImage } from '../components/PlaceholderImage'
import { about } from '../data/about'
import { team } from '../data/team'
import { home } from '../data/home'

export function About() {
  const founder = team.find((m) => m.founder) ?? team[0]

  return (
    <>
      <Seo
        title="About"
        description="The visagiste tradition, brought from Paris to the California coast. The story of OXY Hair Salon & Gallery and its founder, Jean-Marie Picard, in Downtown Santa Cruz."
      />

      {/* Header */}
      <section className="bg-noir">
        <div className="container-edit py-16 sm:py-20 lg:py-24">
          <p className="eyebrow mb-6">{about.intro.eyebrow}</p>
          <h1 className="poster max-w-4xl text-[clamp(2.6rem,7vw,5rem)] text-bone">
            {about.intro.title}
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-ash">
            {about.intro.standfirst}
          </p>
        </div>
      </section>

      {/* Founder feature */}
      <section className="bg-charcoal">
        <div className="container-edit grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="mat">
            <PlaceholderImage label={founder.portraitLabel} aspect="4/5" tone="ash" quiet />
          </div>
          <div>
            <p className="eyebrow mb-4">{founder.role}</p>
            <h2 className="font-display text-[clamp(2rem,4vw,3rem)] font-medium text-bone">
              {founder.name}
            </h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-ash">
              {founder.bio.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <Section eyebrow="The story" title="Paris to the coast, in four moves." number="01">
        <ol className="border-t border-line">
          {about.timeline.map((entry, i) => (
            <li
              key={entry.title}
              className="grid gap-3 border-b border-line py-7 sm:grid-cols-[0.3fr_0.7fr] sm:gap-10"
            >
              <div className="flex items-baseline gap-4">
                <span aria-hidden className="exhibit-no text-2xl">
                  {`0${i + 1}`}
                </span>
                <span className="font-brand text-[0.85rem] font-semibold tracking-[0.16em] text-crimson-soft uppercase">
                  {entry.year}
                </span>
              </div>
              <div>
                <h3 className="font-display text-2xl font-medium text-bone">{entry.title}</h3>
                <p className="mt-2 max-w-xl text-[0.97rem] leading-relaxed text-ash">
                  {entry.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      {/* Philosophy */}
      <Section tone="charcoal" number="02">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <p className="eyebrow mb-5">{about.philosophy.eyebrow}</p>
            <h2 className="font-display text-[clamp(2rem,4vw,3rem)] font-medium text-bone">
              {about.philosophy.title}
            </h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-ash">
              {about.philosophy.body.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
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

      {/* Gallery ethos */}
      <Section number="03">
        <div className="max-w-3xl">
          <p className="eyebrow mb-5">{about.gallery.eyebrow}</p>
          <h2 className="poster text-[clamp(2.2rem,5vw,3.75rem)] text-bone">
            {about.gallery.title}
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-ash">{about.gallery.body}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink to="/gallery">See gallery &amp; events</ButtonLink>
            <ButtonLink to="/services" variant="outline">
              Explore services
            </ButtonLink>
          </div>
        </div>
      </Section>

      <BookCta title="Come sit in the gallery." />
    </>
  )
}
