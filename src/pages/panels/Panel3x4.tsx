import '../../css/panel-3x4.css'
import Stage from '../../components/Stage'
import { usePanel } from '../../hooks/GET/usePanel'
import PanelHeader from '../../shared/PanelHeader'
import MediaPlayer from '../../shared/MediaPlayer'
import RouteLine from '../../shared/RouteLine'
import InfoCards from '../../shared/InfoCards'
import Ticker from '../../shared/Ticker'

// 3:4 portrait, 1200 × 1600: full-width 4:3 ad, route list and info card side by side under it
export default function Panel3x4() {
  const panel = usePanel('3x4')
  const { train } = panel

  return (
    <Stage ratio="3x4">
      <PanelHeader panel={panel} />
      <MediaPlayer ads={panel.ads} />
      <RouteLine stops={train?.stops ?? []} max={5} direction="column" />
      <InfoCards cards={train?.cards ?? []} offline={panel.offline} />
      <Ticker lines={train?.ticker ?? []} />
    </Stage>
  )
}
