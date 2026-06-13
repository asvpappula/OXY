import { formattedAddress, site } from '../data/site'
import { Clock, MapPin, Phone } from './icons'
import { ButtonLink } from './ButtonLink'

/** Address, hours (with VERIFY note), phone, and the map — used on Home and Contact. */
export function FindUs({ withMap = true }: { withMap?: boolean }) {
  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
      <div>
        <ul className="space-y-7">
          <li className="flex gap-4">
            <MapPin className="mt-1 shrink-0 text-crimson" />
            <div>
              <h3 className="placard mb-1.5">Address</h3>
              <p className="text-bone">
                {formattedAddress}
                <br />
                <span className="text-ash">
                  {site.location.neighborhood}. {site.location.walkNote}
                </span>
              </p>
            </div>
          </li>
          <li className="flex gap-4">
            <Clock className="mt-1 shrink-0 text-crimson" />
            <div>
              <h3 className="placard mb-1.5">Hours</h3>
              <ul className="text-bone">
                {site.hours.map((row) => (
                  <li key={row.day} className="flex gap-6">
                    <span className="w-20">{row.day}</span>
                    <span>{row.hours}</span>
                  </li>
                ))}
              </ul>
              {!site.hoursConfirmed && (
                <p className="mt-1.5 text-[0.85rem] text-ash-dim">{site.hoursNote}</p>
              )}
            </div>
          </li>
          <li className="flex gap-4">
            <Phone className="mt-1 shrink-0 text-crimson" />
            <div>
              <h3 className="placard mb-1.5">Phone</h3>
              <p>
                <a href={site.contact.phoneHref} className="link-edit">
                  {site.contact.phoneDisplay}
                </a>
              </p>
            </div>
          </li>
        </ul>
        <div className="mt-9 flex flex-wrap gap-3">
          <ButtonLink href={site.booking.url}>Book</ButtonLink>
          <ButtonLink href={site.location.directionsUrl} variant="outline">
            Get directions
          </ButtonLink>
        </div>
      </div>

      {withMap && (
        <div className="mat">
          <iframe
            title={`Map showing ${site.name} at ${formattedAddress}`}
            src={site.location.mapEmbedUrl}
            className="h-80 w-full border-0 grayscale lg:h-full lg:min-h-96"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      )}
    </div>
  )
}
