import type { PropsWithChildren } from 'react'

export default function Polaroid({ children, className = '' }: PropsWithChildren<{ className?: string }>) {
  return <figure className={`ps-polaroid ${className}`}>{children}</figure>
}
