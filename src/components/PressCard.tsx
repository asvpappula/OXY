import type { PressItem } from '../data/press'
import { formatDate } from '../lib/format'
import { PlaceholderImage } from './PlaceholderImage'
import { ArrowUpRight } from './icons'

/** Press card. Featured variant is wider; placeholder slots are clearly labeled. */
export function PressCard({ item, featured = false }: { item: PressItem; featured?: boolean }) {
  const inner = (
    <>
      <div className="mat mb-4">
        {item.image ? (
          <img
            src={item.image}
            alt={item.imageLabel}
            loading="lazy"
            className={`w-full object-cover ${featured ? 'aspect-[16/9]' : 'aspect-[3/2]'}`}
          />
        ) : (
          <PlaceholderImage
            label={item.imageLabel}
            aspect={featured ? '16/9' : '3/2'}
            tone="birch"
            quiet
          />
        )}
      </div>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <span className="placard !text-bone">{item.outlet}</span>
        {item.date && <span className="placard">· {formatDate(item.date)}</span>}
        {item.placeholder && <span className="placard !text-birch">· Awaiting confirmation</span>}
      </div>
      <h3 className={`font-display mt-2 font-medium text-bone ${featured ? 'text-3xl' : 'text-xl'}`}>
        {item.title}
      </h3>
      <p className="mt-2 text-[0.95rem] leading-relaxed text-ash">{item.snippet}</p>
      {item.url && (
        <span className="mt-4 inline-flex items-center gap-1 font-brand text-[0.72rem] font-semibold tracking-[0.18em] text-crimson uppercase">
          Read the piece <ArrowUpRight size={14} />
        </span>
      )}
    </>
  )

  const cls = `block h-full border border-line bg-graphite p-5 transition-colors duration-200 ${
    item.url ? 'hover:border-line-strong' : ''
  }`

  if (item.url && !item.placeholder) {
    return (
      <a href={item.url} target="_blank" rel="noopener noreferrer" className={cls}>
        {inner}
      </a>
    )
  }
  return <article className={cls}>{inner}</article>
}
