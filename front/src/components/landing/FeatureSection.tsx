import Label from '../deco/Label'
import FeatureCard from './FeatureCard'
import { Camera, CalendarDays, Tags } from 'lucide-react'
import type { Feature } from '../../types/landing'

const features: Feature[] = [
  { icon: Camera, color: 'pink', title: '사진 일기', description: '기억하고 싶은 장면과 그때의 마음을 함께 담아요.' },
  { icon: CalendarDays, color: 'blue', title: '달력과 타임라인', description: '날짜별로 찾아보고 시간순으로 다시 읽어요.' },
  { icon: Tags, color: 'mint', title: '나만의 태그', description: '장소와 사람, 좋아하는 것들을 태그로 남겨요.' },
]
export default function FeatureSection() {
  return (
    <section id="features" className="container ps-section">
      <Label>FEATURES</Label>
      <h2>하루를 기억하는 세 가지 방법</h2>
      <div className="ps-grid">{features.map(item => <FeatureCard key={item.title} {...item} />)}</div>
    </section>
  )
}
