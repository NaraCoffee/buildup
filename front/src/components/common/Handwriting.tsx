import type { PropsWithChildren } from 'react'

export default function Handwriting({ children, className = '' }: PropsWithChildren<{ className?: string }>) {
  return <span className={`ps-handwriting ${className}`}>{children}</span>
}
