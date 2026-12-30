import { previewDays, previewStats } from '../../data/landing'
import Handwriting from '../common/Handwriting'
import Polaroid from '../deco/Polaroid'
import Sticker from '../deco/Sticker'
import Tape from '../deco/Tape'

export default function AppPreview() {
  return (
    <Polaroid className="preview">
      <Tape color="yellow" />
      <figcaption>나의 기록 미리보기</figcaption>
      <dl>
        {previewStats.map(({ label, value, memo }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
            {memo && <dd><Handwriting>{memo}</Handwriting></dd>}
          </div>
        ))}
      </dl>
      <div className="preview-days">
        {previewDays.map(({ day, color }) => (
          <span key={day} style={{ background: color && `var(--pastel-${color})` }}>{day}</span>
        ))}
      </div>
      <Sticker name="heart" />
    </Polaroid>
  )
}
