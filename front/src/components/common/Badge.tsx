import type { PropsWithChildren } from 'react'

export default function Badge({ children, className = '' }: PropsWithChildren<{ className?: string }>) {
  return <span className={`ps-badge ${className}`}>{children}</span>
}
