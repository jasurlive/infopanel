import '../../css/panel-4x3.css'
import Stage from '../../components/Stage'
import { usePanel } from '../../hooks/GET/usePanel'
import PanelHeader from '../../shared/PanelHeader'
import MediaPlayer from '../../shared/MediaPlayer'
import NextStop from '../../shared/NextStop'
import RouteLine from '../../shared/RouteLine'
import InfoCards from '../../shared/InfoCards'
import Ticker from '../../shared/Ticker'

// 4:3 landscape, 1600 × 1200: 4:3 ad on the left, next stop + info on the right, route line under
export default function Panel4x3() {
  const panel = usePanel('4x3')
  const { train } = panel

  return (
    <Stage ratio="4x3">
      <PanelHeader panel={panel} />
      <MediaPlayer ads={panel.ads} />
      <NextStop train={train} />
      <InfoCards cards={train?.cards ?? []} offline={panel.offline} />
      <RouteLine stops={train?.stops ?? []} max={7} direction="row" />
      <Ticker lines={train?.ticker ?? []} />
    </Stage>
  )
}
