import Label from '../deco/Label'

export default function FaqSection() {
  return (
    <section id="faq" className="container ps-section">
      <Label>FAQ</Label>
      <h2>자주 묻는 질문</h2>
      <details>
        <summary>하루에 사진을 몇 장 남기나요?</summary>
        <p>하루 한 장을 골라 제목과 기분, 태그를 함께 남겨요.</p>
      </details>
      <details>
        <summary>지난 기록은 어디에서 찾나요?</summary>
        <p>달력에서 날짜를 선택하거나 타임라인에서 시간순으로 볼 수 있어요.</p>
      </details>
    </section>
  )
}
