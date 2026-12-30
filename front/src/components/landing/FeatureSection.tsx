import Label from '../deco/Label'
import FeatureCard from './FeatureCard'
import { features } from '../../data/landing'

export default function FeatureSection() {
  return (
    <section id="features" className="container ps-section">
      <Label>FEATURES</Label>
      <h2>하루를 기억하는 네 가지 방법</h2>
      <div className="ps-grid">{features.map(item => <FeatureCard key={item.title} {...item} />)}</div>
    </section>
  )
}
