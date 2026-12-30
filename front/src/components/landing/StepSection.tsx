import StepVisual from './StepVisual'
import Label from '../deco/Label'
import StepCard from './StepCard'
import { steps } from '../../data/landing'

export default function StepSection() {
  return (
    <section id="how" className="container ps-section ps-split">
      <StepVisual />
      <div>
        <Label>HOW TO</Label>
        <h2>첫 기록을 남겨 보세요</h2>
        <ol>{steps.map(item => <StepCard key={item.no} {...item} />)}</ol>
      </div>
    </section>
  )
}
