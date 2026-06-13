import { Seo } from '../components/Seo'
import { ButtonLink } from '../components/ButtonLink'

export function NotFound() {
  return (
    <>
      <Seo title="Page not found" description="This page is not on display." />
      <section className="bg-noir">
        <div className="container-edit flex flex-col items-start py-24 sm:py-36">
          <p className="eyebrow mb-4">Nº 404</p>
          <h1 className="poster max-w-2xl text-[clamp(2.5rem,7vw,5rem)] text-bone">
            This work is no longer on display.
          </h1>
          <p className="mt-5 max-w-md text-lg text-ash">
            The page you’re looking for has been taken down, moved, or never hung here in the first
            place.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink to="/">Back to the gallery</ButtonLink>
            <ButtonLink to="/contact" variant="outline">
              Contact us
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  )
}
