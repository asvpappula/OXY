import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

type Variant = 'primary' | 'outline' | 'ghost'

interface ButtonLinkProps {
  /** Internal route — rendered as a router Link. */
  to?: string
  /** External URL — rendered as <a> with rel/target set. */
  href?: string
  variant?: Variant
  children: ReactNode
  className?: string
  ariaLabel?: string
}

const baseClasses =
  'inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-[var(--radius-frame)] px-6 py-3 font-brand text-[0.8rem] font-semibold uppercase tracking-[0.2em] transition-colors duration-200'

const variants: Record<Variant, string> = {
  primary: 'bg-crimson text-bone hover:bg-crimson-deep',
  outline: 'border border-bone/30 text-bone hover:border-bone hover:bg-bone/[0.06]',
  ghost:
    'px-2 text-ash hover:text-crimson underline decoration-transparent hover:decoration-current underline-offset-4',
}

/** Editorial button: League Spartan caps, square corners, ≥44px target. */
export function ButtonLink({
  to,
  href,
  variant = 'primary',
  children,
  className = '',
  ariaLabel,
}: ButtonLinkProps) {
  const classes = `${baseClasses} ${variants[variant]} ${className}`

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        aria-label={ariaLabel}
      >
        {children}
      </a>
    )
  }

  return (
    <Link to={to ?? '/'} className={classes} aria-label={ariaLabel}>
      {children}
    </Link>
  )
}
