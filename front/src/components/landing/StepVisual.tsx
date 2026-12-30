import Polaroid from '../deco/Polaroid'
import Sticker from '../deco/Sticker'
import Handwriting from '../common/Handwriting'

export default function StepVisual() {
  return (
    <div className="ps-stack" aria-hidden="true">
      <Polaroid><Sticker name="camera" /></Polaroid>
      <Polaroid><Sticker name="sun" /></Polaroid>
      <Polaroid><Sticker name="star" /><Handwriting>오늘도 한 장!</Handwriting></Polaroid>
    </div>
  )
}
