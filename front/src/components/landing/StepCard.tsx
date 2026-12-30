import type { Step } from '../../types/landing'

export default function StepCard({ number, title, description }: Step) {
  return (
    <li><strong>{number}</strong>
      <h3>{title}</h3>
      <p>{description}</p>
    </li>
  )
}
