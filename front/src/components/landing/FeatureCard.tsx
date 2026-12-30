import type { Feature } from '../../types/landing'
import Handwriting from '../common/Handwriting'
import Tape from '../deco/Tape'

export default function FeatureCard({ icon: Icon, title, desc, memo, tape }: Feature) {
  return (
    <article>
      <Tape color={tape} />
      <Icon aria-hidden size={36} />
      <h3>{title}</h3>
      <p>{desc}</p>
      <Handwriting>{memo}</Handwriting>
    </article>
  )
}
