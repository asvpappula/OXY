// Inline SVG icon set — single family, 1.5px strokes, currentColor.
// Decorative by default (aria-hidden); pass a `title` for meaningful icons.
import type { SVGProps } from 'react'

export interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number
  title?: string
}

function base({ size = 20, title, ...props }: IconProps) {
  return {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': title ? undefined : true,
    role: title ? 'img' : undefined,
    ...props,
  }
}

export function ArrowRight(p: IconProps) {
  return (
    <svg {...base(p)}>
      {p.title ? <title>{p.title}</title> : null}
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

export function ArrowUpRight(p: IconProps) {
  return (
    <svg {...base(p)}>
      {p.title ? <title>{p.title}</title> : null}
      <path d="M7 17 17 7M9 7h8v8" />
    </svg>
  )
}

export function Phone(p: IconProps) {
  return (
    <svg {...base(p)}>
      {p.title ? <title>{p.title}</title> : null}
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
    </svg>
  )
}

export function MapPin(p: IconProps) {
  return (
    <svg {...base(p)}>
      {p.title ? <title>{p.title}</title> : null}
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  )
}

export function Clock(p: IconProps) {
  return (
    <svg {...base(p)}>
      {p.title ? <title>{p.title}</title> : null}
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  )
}

export function Mail(p: IconProps) {
  return (
    <svg {...base(p)}>
      {p.title ? <title>{p.title}</title> : null}
      <rect x="3" y="5" width="18" height="14" rx="1" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  )
}

export function Menu(p: IconProps) {
  return (
    <svg {...base(p)}>
      {p.title ? <title>{p.title}</title> : null}
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  )
}

export function Close(p: IconProps) {
  return (
    <svg {...base(p)}>
      {p.title ? <title>{p.title}</title> : null}
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  )
}

export function Calendar(p: IconProps) {
  return (
    <svg {...base(p)}>
      {p.title ? <title>{p.title}</title> : null}
      <rect x="3" y="5" width="18" height="16" rx="1" />
      <path d="M8 3v4M16 3v4M3 10h18" />
    </svg>
  )
}

export function Music(p: IconProps) {
  return (
    <svg {...base(p)}>
      {p.title ? <title>{p.title}</title> : null}
      <path d="M9 18V6l10-2v12" />
      <circle cx="6.5" cy="18" r="2.5" />
      <circle cx="16.5" cy="16" r="2.5" />
    </svg>
  )
}

export function Check(p: IconProps) {
  return (
    <svg {...base(p)}>
      {p.title ? <title>{p.title}</title> : null}
      <path d="m5 13 4 4L19 7" />
    </svg>
  )
}

export function AlertCircle(p: IconProps) {
  return (
    <svg {...base(p)}>
      {p.title ? <title>{p.title}</title> : null}
      <circle cx="12" cy="12" r="9" />
      <path d="M12 8v5M12 16.5v.5" />
    </svg>
  )
}

export function ChevronDown(p: IconProps) {
  return (
    <svg {...base(p)}>
      {p.title ? <title>{p.title}</title> : null}
      <path d="m6 9 6 6 6-6" />
    </svg>
  )
}

export function Scissors(p: IconProps) {
  return (
    <svg {...base(p)}>
      {p.title ? <title>{p.title}</title> : null}
      <circle cx="6" cy="6" r="2.5" />
      <circle cx="6" cy="18" r="2.5" />
      <path d="M8.2 7.6 20 19M8.2 16.4 20 5" />
    </svg>
  )
}

export function Droplet(p: IconProps) {
  return (
    <svg {...base(p)}>
      {p.title ? <title>{p.title}</title> : null}
      <path d="M12 3s6 5.5 6 10a6 6 0 0 1-12 0c0-4.5 6-10 6-10Z" />
    </svg>
  )
}

export function Sparkles(p: IconProps) {
  return (
    <svg {...base(p)}>
      {p.title ? <title>{p.title}</title> : null}
      <path d="M12 4l1.6 4.4L18 10l-4.4 1.6L12 16l-1.6-4.4L6 10l4.4-1.6L12 4Z" />
      <path d="M18 15l.7 1.8L20.5 17.5l-1.8.7L18 20l-.7-1.8L15.5 17.5l1.8-.7L18 15Z" />
    </svg>
  )
}

export function Layers(p: IconProps) {
  return (
    <svg {...base(p)}>
      {p.title ? <title>{p.title}</title> : null}
      <path d="m12 3 9 5-9 5-9-5 9-5Z" />
      <path d="m3 13 9 5 9-5" />
    </svg>
  )
}

export function Star(p: IconProps) {
  return (
    <svg {...base(p)}>
      {p.title ? <title>{p.title}</title> : null}
      <path d="m12 3 2.6 5.6L21 9.4l-4.5 4.3L17.6 21 12 17.8 6.4 21l1.1-7.3L3 9.4l6.4-.8L12 3Z" />
    </svg>
  )
}

export function Eye(p: IconProps) {
  return (
    <svg {...base(p)}>
      {p.title ? <title>{p.title}</title> : null}
      <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  )
}

export function Instagram(p: IconProps) {
  return (
    <svg {...base(p)}>
      {p.title ? <title>{p.title}</title> : null}
      <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.2 6.8v.01" strokeWidth="2.4" />
    </svg>
  )
}

export function Facebook(p: IconProps) {
  return (
    <svg {...base(p)}>
      {p.title ? <title>{p.title}</title> : null}
      <path d="M14.5 8.5h2.5V5h-2.5A3.5 3.5 0 0 0 11 8.5V11H8.5v3.5H11V21h3.5v-6.5H17l.5-3.5h-3V8.5Z" />
    </svg>
  )
}

export function Yelp(p: IconProps) {
  return (
    <svg {...base(p)}>
      {p.title ? <title>{p.title}</title> : null}
      <path d="M12 3v8M12 11l-6.5 4M12 11l6.5 4M9.5 16.5 8 21M14.5 16.5 16 21" />
    </svg>
  )
}
