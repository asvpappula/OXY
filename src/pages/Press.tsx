import { Seo } from '../components/Seo'
import { BookCta } from '../components/BookCta'
import { PressCard } from '../components/PressCard'
import { featuredPress, hasRealPress, pressIntro, restPress } from '../data/press'

export function Press() {
  return (
    <>
      <Seo
        title="Press"
        description="Coverage and features on OXY Hair Salon & Gallery — creative color work, the visagiste approach, and First Friday gallery nights in Downtown Santa Cruz."
      />

      {/* Header */}
      <section className="bg-noir">
        <div className="container-edit py-16 sm:py-20 lg:py-24">
          <p className="eyebrow mb-6">Press</p>
          <h1 className="poster max-w-4xl text-[clamp(2.6rem,7vw,5rem)] text-bone">
            OXY, in print and on the wall.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-ash">{pressIntro}</p>
          {!hasRealPress && (
            <p className="mt-4 inline-flex items-center gap-2 font-brand text-[0.72rem] font-semibold tracking-[0.16em] text-birch uppercase">
              Slots shown are placeholders awaiting verified coverage
            </p>
          )}
        </div>
      </section>

      {/* Featured + grid */}
      <section className="bg-charcoal">
        <div className="container-edit py-14 sm:py-20">
          <div className="mb-8">
            <PressCard item={featuredPress} featured />
          </div>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {restPress.map((item) => (
              <li key={item.id}>
                <PressCard item={item} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <BookCta title="Press & collaborations welcome." note="For media or event enquiries, reach us through the contact page." />
    </>
  )
}
