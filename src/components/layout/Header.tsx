import { useEffect, useId, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { site } from '../../data/site'
import { Wordmark } from '../Wordmark'
import { Close, Menu } from '../icons'

const desktopLink = ({ isActive }: { isActive: boolean }) =>
  `px-3 py-2 font-brand text-[0.78rem] font-semibold uppercase tracking-[0.16em] transition-colors duration-200 underline-offset-[10px] ${
    isActive
      ? 'text-bone underline decoration-crimson decoration-2'
      : 'text-ash hover:text-bone'
  }`

const mobileLink = ({ isActive }: { isActive: boolean }) =>
  `flex min-h-12 items-center border-b border-line px-1 font-brand text-sm uppercase tracking-[0.14em] ${
    isActive ? 'text-crimson' : 'text-bone'
  }`

export function Header() {
  const [open, setOpen] = useState(false)
  const menuId = useId()
  const { pathname } = useLocation()

  // Close the mobile panel on navigation and on Escape.
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-noir/90 backdrop-blur-md">
      <div className="container-edit flex items-center justify-between gap-4 py-3">
        <Wordmark withEmblem />

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {site.nav.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === '/'} className={desktopLink}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={site.booking.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 cursor-pointer items-center rounded-[var(--radius-frame)] bg-crimson px-5 py-2.5 font-brand text-[0.76rem] font-semibold tracking-[0.2em] text-bone uppercase transition-colors duration-200 hover:bg-crimson-deep"
          >
            Book
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[var(--radius-frame)] border border-line text-bone hover:border-line-strong lg:hidden"
          >
            {open ? <Close /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile panel — simple disclosure below the bar. */}
      <div id={menuId} hidden={!open} className="border-t border-line bg-noir lg:hidden">
        <nav aria-label="Primary mobile" className="container-edit flex flex-col py-3">
          {site.nav.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === '/'} className={mobileLink}>
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}
