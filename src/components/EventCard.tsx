import type { SalonEvent } from '../data/events'
import { formatDate } from '../lib/format'
import { Calendar, Music } from './icons'

/** Exhibition-style event card with a date/cadence placard. */
export function EventCard({ event }: { event: SalonEvent }) {
  const Icon = event.kind === 'DJ Night' ? Music : Calendar
  const when = event.date ? formatDate(event.date) : (event.cadence ?? 'Dates TBA')

  return (
    <article className="flex h-full flex-col border border-line bg-graphite p-6 transition-colors duration-200 hover:border-line-strong">
      <div className="flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 text-crimson">
          <Icon size={18} />
          <span className="placard !text-bone">{event.kind}</span>
        </span>
        {event.tbd && (
          <span className="placard !text-birch" title="Details to be confirmed">
            Schedule TBC
          </span>
        )}
      </div>

      <h3 className="font-display mt-4 text-2xl font-medium text-bone">{event.title}</h3>
      <p className="mt-1 text-[0.95rem] text-lilac">{when}</p>
      <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-ash">{event.description}</p>
      <p className="placard mt-5 border-t border-line pt-4 !text-ash-dim">{event.host}</p>
    </article>
  )
}
