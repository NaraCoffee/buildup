import type { LucideIcon } from 'lucide-react'
import type { Pastel } from './ui'

export interface NavItem {
  label: string
  href: string
}

export interface Feature {
  icon: LucideIcon
  title: string
  desc: string
  memo: string
  tape: Pastel
}

export interface Step {
  no: string
  icon: LucideIcon
  title: string
  desc: string
}

export interface PreviewStat {
  label: string
  value: string
  memo?: string
}

export interface PreviewDay {
  day: number
  color?: Pastel
}

export interface FooterLinkGroup {
  title: string
  links: { label: string; to: string }[]
}
