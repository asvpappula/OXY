import { Outlet } from 'react-router-dom'
import { ScrollToTop } from '../ScrollToTop'
import { JsonLd } from '../JsonLd'
import { Header } from './Header'
import { Footer } from './Footer'

export function Layout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#main"
        className="sr-only z-[60] rounded-[var(--radius-frame)] bg-crimson px-4 py-3 font-brand text-sm text-bone focus:not-sr-only focus:absolute focus:top-3 focus:left-3"
      >
        Skip to main content
      </a>
      <ScrollToTop />
      <JsonLd />
      <Header />
      <main id="main" className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
