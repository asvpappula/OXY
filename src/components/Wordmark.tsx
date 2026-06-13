import { Link } from 'react-router-dom'
import { site } from '../data/site'

interface WordmarkProps {
  /** Show the constructed circular emblem to the left of the wordmark. */
  withEmblem?: boolean
  /** Render as a home link (header) or static block (footer). */
  asLink?: boolean
  className?: string
}

/**
 * The OXY brand mark. The official site has no image logo — its brand is the
 * text wordmark in League Spartan, so the type IS the logo. The emblem is a
 * constructed redesign mark (our own), not a scraped asset.
 */
function Emblem() {
  return (
    <span
      aria-hidden="true"
      className="relative grid h-11 w-11 shrink-0 place-items-center rounded-full border border-crimson"
    >
      <span className="font-poster text-[0.95rem] leading-none text-bone">OXY</span>
      <svg
        viewBox="0 0 24 24"
        className="absolute -bottom-px h-3 w-3 text-crimson"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <circle cx="6" cy="6" r="2" />
        <circle cx="6" cy="18" r="2" />
        <path d="M8 7.5 18 17M8 16.5 18 7" strokeLinecap="round" />
      </svg>
    </span>
  )
}

export function Wordmark({ withEmblem = false, asLink = true, className = '' }: WordmarkProps) {
  const inner = (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      {withEmblem && <Emblem />}
      <span className="inline-flex flex-col leading-none">
        <span className="font-brand text-[1.4rem] font-bold tracking-[0.3em] text-bone">OXY</span>
        <span className="mt-1.5 font-brand text-[0.54rem] font-semibold tracking-[0.28em] text-ash uppercase">
          {site.nameSuffix}
        </span>
      </span>
    </span>
  )

  if (!asLink) return inner

  return (
    <Link to="/" aria-label={`${site.name}, home`} className="inline-block py-1">
      {inner}
    </Link>
  )
}
