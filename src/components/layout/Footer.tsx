import { Link } from 'react-router-dom'
import { formattedAddress, site } from '../../data/site'
import { confirmedSocials } from '../../data/social'
import { Wordmark } from '../Wordmark'
import { ArrowUpRight, Facebook, Instagram, Yelp } from '../icons'

const socialIcon = {
  instagram: Instagram,
  facebook: Facebook,
  yelp: Yelp,
} as const

export function Footer() {
  return (
    <footer className="border-t border-crimson/40 bg-charcoal text-bone">
      <div className="container-edit grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        {/* Brand */}
        <div>
          <Wordmark withEmblem asLink={false} />
          <p className="mt-5 max-w-xs text-[0.95rem] leading-relaxed text-ash">
            {site.shortDescription}
          </p>
          <p className="mt-6 font-brand text-[0.62rem] tracking-[0.16em] text-ash-dim uppercase">
            {site.conceptDisclaimer}
          </p>
        </div>

        {/* Visit */}
        <div>
          <h2 className="placard mb-5">Visit</h2>
          <address className="text-[0.95rem] leading-relaxed text-ash not-italic">
            {formattedAddress}
            <br />
            {site.location.neighborhood}. {site.location.walkNote}
          </address>
          <a
            href={site.location.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex min-h-11 items-center gap-1 text-[0.95rem] text-bone underline decoration-crimson underline-offset-4 hover:decoration-bone"
          >
            Directions <ArrowUpRight size={15} />
          </a>
        </div>

        {/* Hours + contact */}
        <div>
          <h2 className="placard mb-5">Hours &amp; Contact</h2>
          <ul className="space-y-1 text-[0.95rem] text-ash">
            {site.hours.map((row) => (
              <li key={row.day} className="flex justify-between gap-4">
                <span>{row.day}</span>
                <span className="text-bone">{row.hours}</span>
              </li>
            ))}
          </ul>
          {!site.hoursConfirmed && (
            <p className="mt-2 text-[0.8rem] text-ash-dim">{site.hoursNote}</p>
          )}
          <p className="mt-4 text-[0.95rem]">
            <a
              href={site.contact.phoneHref}
              className="inline-flex min-h-11 items-center text-bone underline decoration-crimson underline-offset-4 hover:decoration-bone"
            >
              {site.contact.phoneDisplay}
            </a>
          </p>
        </div>

        {/* Explore */}
        <div>
          <h2 className="placard mb-5">Explore</h2>
          <ul className="space-y-1">
            {site.nav.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="inline-flex min-h-9 items-center text-[0.95rem] text-ash hover:text-bone"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={site.booking.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-9 items-center gap-1 text-[0.95rem] font-semibold text-crimson-soft hover:text-bone"
              >
                Book an appointment <ArrowUpRight size={14} />
              </a>
            </li>
          </ul>

          {confirmedSocials.length > 0 && (
            <ul className="mt-6 flex gap-2" aria-label="Social profiles">
              {confirmedSocials.map((s) => {
                const Icon = socialIcon[s.platform]
                return (
                  <li key={s.platform}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.handle || s.label}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-frame)] border border-line text-ash transition-colors duration-200 hover:border-crimson hover:text-bone"
                    >
                      <Icon size={18} />
                    </a>
                  </li>
                )
              })}
            </ul>
          )}
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container-edit flex flex-col gap-2 py-6 text-[0.8rem] text-ash-dim sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. Est. {site.established} ·{' '}
            {site.location.neighborhood}.
          </p>
          <p className="font-brand tracking-[0.16em] uppercase">Redesign concept</p>
        </div>
      </div>
    </footer>
  )
}
