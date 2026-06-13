import type { LookbookEntry } from '../data/lookbook'
import { PlaceholderImage } from './PlaceholderImage'

/** A single framed work: mat → image/placeholder → placard caption. */
export function LookbookCard({ entry }: { entry: LookbookEntry }) {
  return (
    <figure className="group">
      <div className="mat transition-shadow duration-200 group-hover:shadow-[var(--shadow-lift)]">
        <div className="relative">
          {entry.image ? (
            <img
              src={entry.image}
              alt={entry.caption}
              loading="lazy"
              className={`w-full object-cover ${
                entry.aspect === '1/1'
                  ? 'aspect-square'
                  : entry.aspect === '4/5'
                    ? 'aspect-[4/5]'
                    : 'aspect-[3/4]'
              }`}
            />
          ) : (
            <PlaceholderImage
              label={entry.placeholderLabel}
              aspect={entry.aspect ?? '3/4'}
              tone={entry.signature ? 'lilac' : 'ash'}
            />
          )}
          {entry.signature && (
            <span
              className="absolute top-3 right-3 inline-flex items-center gap-1.5 bg-noir/85 px-2 py-1"
              title="Creative / vivid color"
            >
              <span aria-hidden className="block h-2 w-2 bg-lilac" />
              <span className="placard !text-lilac">Creative</span>
            </span>
          )}
        </div>
      </div>
      <figcaption className="mt-3">
        <p className="placard text-bone">
          {entry.no} · {entry.technique}
        </p>
        <p className="mt-1 font-display text-[0.98rem] text-ash italic">{entry.caption}</p>
      </figcaption>
    </figure>
  )
}
