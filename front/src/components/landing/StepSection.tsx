import StepVisual from './StepVisual'
import Label from '../deco/Label'
import StepCard from './StepCard'
import type { Step } from '../../types/landing'

const steps: Step[] = [
  { number: '01', title: '사진 고르기', description: '오늘을 대표하는 장면을 골라요.' },
  { number: '02', title: '마음 적기', description: '기분을 고르고 한 줄을 적어요.' },
  { number: '03', title: '기록 저장하기', description: '달력에서 쌓여 가는 추억을 확인해요.' },
]
export default function StepSection() {
  return (
    <section id="steps" className="container ps-section ps-split">
      <StepVisual />
      <div>
        <Label>HOW TO</Label>
        <h2>첫 기록을 남겨 보세요</h2>
        <ol>{steps.map(item => <StepCard key={item.number} {...item} />)}</ol>
      </div>
    </section>
  )
}
