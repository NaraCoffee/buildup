import Polaroid from '../deco/Polaroid'
import Tape from '../deco/Tape'
import Stamp from '../deco/Stamp'
import Handwriting from '../common/Handwriting'
import Sticker from '../deco/Sticker'

export default function AppPreview() {
  return (
    <Polaroid className="preview">
      <Tape color="yellow" />
      <div className="landscape" role="img" aria-label="노을이 비치는 바다와 산">
        <Stamp>JUN 21</Stamp>
      </div>
      <figcaption><Handwriting>바다가 분홍빛으로 물든 저녁</Handwriting></figcaption>
      <Sticker name="heart" />
    </Polaroid>
  )
}
