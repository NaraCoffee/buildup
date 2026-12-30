import type { Step } from '../../types/landing'

export default function StepCard({ no, icon: Icon, title, desc }: Step) {
  return (
    <li>
      <strong>{no}</strong>
      <h3><Icon size={20} aria-hidden /> {title}</h3>
      <p>{desc}</p>
    </li>
  )
}
