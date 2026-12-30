import type { PropsWithChildren } from 'react'

export default function Stamp({ children, className = '' }: PropsWithChildren<{ className?: string }>) {
  return <span className={`ps-stamp ${className}`}>{children}</span>
}
