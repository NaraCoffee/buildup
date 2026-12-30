import type { PropsWithChildren } from 'react'

export default function Label({ children, className = '' }: PropsWithChildren<{ className?: string }>) {
  return <span className={`ps-label ${className}`}>{children}</span>
}
