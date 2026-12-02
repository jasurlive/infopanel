import '../../css/panel-16x9.css'
import Stage from '../../components/Stage'
import { usePanel } from '../../hooks/GET/usePanel'
import PanelHeader from '../../shared/PanelHeader'
import MediaPlayer from '../../shared/MediaPlayer'
import RouteLine from '../../shared/RouteLine'
import InfoCards from '../../shared/InfoCards'
import Ticker from '../../shared/Ticker'

// 16:9 landscape, 1920 × 1080: big ad on the left, route + info cards on the right
export default function Panel16x9() {
  const panel = usePanel('16x9')
  const { train } = panel

  return (
    <Stage ratio="16x9">
      <PanelHeader panel={panel} />
      <MediaPlayer ads={panel.ads} />
      <RouteLine stops={train?.stops ?? []} max={6} direction="column" />
      <InfoCards cards={train?.cards ?? []} offline={panel.offline} />
      <Ticker lines={train?.ticker ?? []} />
    </Stage>
  )
}
