// Labeled placeholder art slot — NO scraped photography anywhere in this
// concept. Each slot renders an abstract "hair-line" composition on a dark
// ground and a small placard so it is unmistakably a placeholder until the
// client provides approved imagery. Swap by giving the parent an <img>.

type Aspect = '3/4' | '4/5' | '1/1' | '3/2' | '16/9' | '21/9'
type Tone = 'crimson' | 'lilac' | 'birch' | 'ash'

interface PlaceholderImageProps {
  /** Short description of what will eventually live here (also the aria-label). */
  label: string
  aspect?: Aspect
  tone?: Tone
  /** Hide the "awaiting photography" placard (for tight crops). */
  quiet?: boolean
  className?: string
}

const aspectClass: Record<Aspect, string> = {
  '3/4': 'aspect-[3/4]',
  '4/5': 'aspect-[4/5]',
  '1/1': 'aspect-square',
  '3/2': 'aspect-[3/2]',
  '16/9': 'aspect-video',
  '21/9': 'aspect-[21/9]',
}

const toneClass: Record<Tone, string> = {
  crimson: 'text-crimson',
  lilac: 'text-lilac',
  birch: 'text-birch',
  ash: 'text-ash',
}

/** Abstract flowing strokes on a charcoal ground — a nod to hair, drawn not photographed. */
export function PlaceholderImage({
  label,
  aspect = '3/4',
  tone = 'lilac',
  quiet = false,
  className = '',
}: PlaceholderImageProps) {
  return (
    <div
      role="img"
      aria-label={`Placeholder: ${label}`}
      className={`relative overflow-hidden bg-charcoal ${aspectClass[aspect]} ${toneClass[tone]} ${className}`}
    >
      {/* subtle vignette so strokes glow like art under gallery light */}
      <span
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(120% 90% at 70% 20%, rgba(255,255,255,0.05), transparent 60%)',
        }}
      />
      <svg
        aria-hidden="true"
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 400 500"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        stroke="currentColor"
      >
        <path d="M-40 80 C 120 40, 200 180, 150 300 S 240 560, 420 470" strokeWidth="1.2" opacity="0.6" />
        <path d="M-20 140 C 140 100, 230 230, 180 350 S 270 600, 450 510" strokeWidth="1" opacity="0.4" />
        <path d="M-60 30 C 100 -10, 170 130, 120 250 S 210 510, 390 420" strokeWidth="1" opacity="0.35" />
        <path d="M40 -40 C 220 60, 90 240, 230 330 S 350 460, 300 560" strokeWidth="1.2" opacity="0.5" />
        <circle cx="318" cy="96" r="3.5" fill="currentColor" stroke="none" opacity="0.9" />
      </svg>
      {!quiet && (
        <span className="placard absolute inset-x-0 bottom-3 text-center !text-ash-dim">
          Awaiting photography
        </span>
      )}
    </div>
  )
}
