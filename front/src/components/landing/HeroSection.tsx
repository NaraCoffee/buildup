import Badge from '../common/Badge'
import Highlight from '../common/Highlight'
import Button from '../common/Button'
import AppPreview from './AppPreview'

export default function HeroSection() {
  return (
    <section className="ps-hero">
      <div className="container ps-split">
        <div>
          <Badge>나만의 사진 일기</Badge>
          <h1>오늘의 한 장이<br /><Highlight>나의 이야기</Highlight>로.</h1>
          <p>사진에 기분과 짧은 글을 더해 하루를 남겨 보세요.</p>
          <Button to="/signup">무료로 시작하기 →</Button>
        </div>
        <AppPreview />
      </div>
    </section>
  )
}
