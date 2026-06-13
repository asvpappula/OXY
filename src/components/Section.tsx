import type { ReactNode } from 'react'

type Tone = 'noir' | 'charcoal'

interface SectionProps {
  id?: string
  /** Tracked-caps kicker above the heading (crimson). */
  eyebrow?: string
  title?: string
  /** Render the title as the page h1 (one per page). */
  asH1?: boolean
  /** Short concrete-gray intro line under the heading. */
  standfirst?: string
  /** Decorative catalogue numeral, e.g. "01". */
  number?: string
  tone?: Tone
  /** Center the header block (used for CTA bands). */
  centered?: boolean
  /** Use the heavy poster face for the heading instead of the serif. */
  poster?: boolean
  className?: string
  children?: ReactNode
}

const tones: Record<Tone, string> = {
  noir: 'bg-noir',
  charcoal: 'bg-charcoal',
}

/**
 * Catalogue section: optional numeral + crimson eyebrow + heading + standfirst,
 * left-aligned editorial by default.
 */
export function Section({
  id,
  eyebrow,
  title,
  asH1 = false,
  standfirst,
  number,
  tone = 'noir',
  centered = false,
  poster = false,
  className = '',
  children,
}: SectionProps) {
  const Heading = asH1 ? 'h1' : 'h2'

  return (
    <section id={id} className={`${tones[tone]} py-16 sm:py-24 ${className}`}>
      <div className="container-edit">
        {(eyebrow || title) && (
          <header
            className={`relative mb-10 max-w-3xl sm:mb-14 ${centered ? 'mx-auto text-center' : ''}`}
          >
            {number && (
              <span
                aria-hidden="true"
                className="exhibit-no pointer-events-none absolute -top-6 right-0 hidden text-7xl select-none sm:block"
              >
                {number}
              </span>
            )}
            {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
            {title &&
              (poster ? (
                <Heading className="poster text-bone text-[clamp(2.4rem,6vw,4.5rem)]">
                  {title}
                </Heading>
              ) : (
                <Heading className="font-display text-[clamp(2rem,4.5vw,3.25rem)] font-medium tracking-[-0.015em] text-bone">
                  {title}
                </Heading>
              ))}
            {standfirst && (
              <p className="mt-5 text-lg leading-relaxed text-ash">{standfirst}</p>
            )}
          </header>
        )}
        {children}
      </div>
    </section>
  )
}
