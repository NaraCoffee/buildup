import type { Pastel } from '../../types/ui'

export default function Tape({ color, className = '' }: { color: Pastel; className?: string }) {
  return <span aria-hidden className={`ps-tape ${className}`} style={{ background: `var(--pastel-${color})` }} />
}
