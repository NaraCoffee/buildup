import type { PropsWithChildren } from 'react'

export default function Highlight({ children, className = '' }: PropsWithChildren<{ className?: string }>) {
  return <mark className={`ps-highlight ${className}`}>{children}</mark>
}
