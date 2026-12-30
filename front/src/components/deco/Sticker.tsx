import { Heart, Star, Sun, Sparkles, Camera, ArrowRight } from 'lucide-react'
import type { StickerName } from '../../types/ui'

const icons = { heart: Heart, star: Star, sun: Sun, spark: Sparkles, camera: Camera, arrow: ArrowRight }

export default function Sticker({ name, className = '' }: { name: StickerName; className?: string }) {
  const Icon = icons[name]
  return <Icon aria-hidden className={`ps-sticker ${className}`} size={54}
    fill={`var(--sticker-${name}, none)`} stroke="white" />
}
