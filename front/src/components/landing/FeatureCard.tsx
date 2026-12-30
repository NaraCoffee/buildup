import type { Feature } from '../../types/landing'

export default function FeatureCard({ icon: Icon, color, title, description }: Feature) {
  return (
    <article><Icon aria-hidden size={36} color={`var(--pastel-${color})`} />
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  )
}
