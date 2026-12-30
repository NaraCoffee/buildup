import type { LucideIcon } from 'lucide-react'

import type { Pastel } from './ui'

export interface NavItem {
  label: string
  href: string
}

export interface Feature {
  color: Pastel
  icon: LucideIcon
  title: string
  description: string
}

export interface Step {
  number: string
  title: string
  description: string
}
